import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
const ADMIN_PATH = path.join(DATA_DIR, 'admin.json');

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  specs: string[];
  imageUrl: string;
  updatedAt: string;
}

interface ProjectItem {
  id: string;
  title: string;
  capacity: string;
  location: string;
  segment: 'Residential' | 'Commercial' | 'Industrial';
  description: string;
  imageUrl: string;
  createdAt: string;
}

interface EnquiryItem {
  id: string;
  customerName: string;
  mobileNumber: string;
  city: string;
  propertyType: 'Residential' | 'Commercial';
  requiredCapacity: string;
  systemType: string;
  message: string;
  status: 'New' | 'Contacted' | 'Quoted' | 'Completed';
  createdAt: string;
}

interface StoreData {
  logoUrl: string | null;
  products: ProductItem[];
  projects: ProjectItem[];
  enquiries: EnquiryItem[];
}

interface AdminAuthRecord {
  salt: string;
  hash: string;
  sessionSecret: string;
}

const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: 'solar-modules',
    name: 'Solar Modules',
    subtitle: 'High-Efficiency Mono-PERC & Bifacial PV Panels',
    description:
      'Engineered for high solar irradiance across Haryana and North India, our Tier-1 monocrystalline and bifacial photovoltaic modules deliver dependable daytime energy harvest with corrosion-resistant anodized aluminum frames and tempered low-iron glass.',
    specs: ['Mono-PERC & TOPCon Options', 'High-Transmittance Tempered Glass', 'IP68 Weatherproof Junction Box'],
    imageUrl: '/src/assets/images/product_solar_modules_1797177039879.jpg',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'solar-inverters',
    name: 'Solar Inverters',
    subtitle: 'On-Grid, Off-Grid & Hybrid MPPT Power Conditioning',
    description:
      'Precision single-phase and three-phase solar inverters designed for stable grid synchronization, high MPPT conversion efficiency, and smart monitoring. Available across On-Grid, Off-Grid, and Hybrid battery-ready configurations.',
    specs: ['Dual/Multi-MPPT Tracking', 'Wide Grid Voltage Tolerance', 'Real-Time Yield Monitoring'],
    imageUrl: '/src/assets/images/product_solar_inverter_1797177040412.jpg',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'solar-structures',
    name: 'Solar Structures',
    subtitle: 'Hot-Dip Galvanized & Elevated Rooftop Mounting',
    description:
      'Custom-fabricated hot-dip galvanized iron (HDGI) and aluminum mounting structures engineered for wind resistance and optimal tilt angles. Suitable for RCC flat roofs, elevated pergolas, and industrial tin sheds.',
    specs: ['High Wind-Load Stability', 'Corrosion-Resistant HDGI Coating', 'Non-Penetrative Tin Shed Clamps'],
    imageUrl: '/src/assets/images/product_solar_structures_1797177039088.jpg',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'acdb-dcdb',
    name: 'ACDB and DCDB',
    subtitle: 'IP65 Solar AC & DC Distribution Protection Enclosures',
    description:
      'Pre-wired weatherproof ACDB and DCDB safety boxes equipped with DC fuses, isolators, MCB/MCCB protection, and Type-II Surge Protection Devices (SPDs) to safeguard inverters and household loads against lightning and grid surges.',
    specs: ['Type-II AC/DC Surge Protection', 'IP65 Dust & Moisture Sealed', 'Clean Ferruled Internal Wiring'],
    imageUrl: '/src/assets/images/product_acdb_dcdb_1797177039391.jpg',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'solar-cables-accessories',
    name: 'Solar Cables and Accessories',
    subtitle: 'UV-Resistant DC Cables, MC4 Connectors & Earthing Kits',
    description:
      'Complete balance-of-system electrical accessories including XLPO insulated UV-resistant solar DC cables, IP68 MC4 connectors, copper-bonded chemical earthing kits, and lightning arresters for long-term plant safety.',
    specs: ['1500V DC UV-Stabilized Cables', 'Waterproof MC4 Termination', 'Chemical Earthing & LA Systems'],
    imageUrl: '/src/assets/images/product_cables_accessories_1797177040206.jpg',
    updatedAt: new Date().toISOString(),
  },
];

function readStore(): StoreData {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf8');
      const parsed = JSON.parse(raw) as Partial<StoreData>;
      return {
        logoUrl: typeof parsed.logoUrl === 'string' ? parsed.logoUrl : null,
        products: Array.isArray(parsed.products) && parsed.products.length > 0 ? parsed.products : DEFAULT_PRODUCTS,
        projects: Array.isArray(parsed.projects) ? parsed.projects : [],
        enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      };
    }
  } catch (err) {
    console.error('Failed to read store.json, initializing fresh store:', err);
  }
  const initial: StoreData = {
    logoUrl: null,
    products: DEFAULT_PRODUCTS,
    projects: [],
    enquiries: [],
  };
  writeStore(initial);
  return initial;
}

function writeStore(data: StoreData): void {
  const tempPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tempPath, STORE_PATH);
}

function readAdminRecord(): AdminAuthRecord | null {
  try {
    if (fs.existsSync(ADMIN_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(ADMIN_PATH, 'utf8')) as AdminAuthRecord;
      if (parsed.salt && parsed.hash && parsed.sessionSecret) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Failed to read admin.json:', err);
  }
  return null;
}

function hashPasscode(passcode: string, salt: string): string {
  return crypto.scryptSync(passcode, salt, 64).toString('hex');
}

function verifyPasscode(passcode: string, record: AdminAuthRecord): boolean {
  const candidate = crypto.scryptSync(passcode, record.salt, 64);
  const stored = Buffer.from(record.hash, 'hex');
  if (candidate.length !== stored.length) return false;
  return crypto.timingSafeEqual(candidate, stored);
}

const RUNTIME_SESSION_SECRET = crypto.randomBytes(32).toString('hex');

function getSessionSecret(): string {
  const rec = readAdminRecord();
  return rec?.sessionSecret || RUNTIME_SESSION_SECRET;
}

function createSessionToken(): string {
  const exp = Date.now() + 1000 * 60 * 60 * 12; // 12 hours
  const nonce = crypto.randomBytes(16).toString('hex');
  const payload = `${exp}.${nonce}`;
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [expStr, nonce, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Date.now() || !nonce || !sig) return false;
  const expected = crypto.createHmac('sha256', getSessionSecret()).update(`${expStr}.${nonce}`).digest('hex');
  const sigBuf = Buffer.from(sig, 'hex');
  const expBuf = Buffer.from(expected, 'hex');
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : undefined;
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return;
  }
  next();
}

function saveBase64Image(dataUrl: string, prefix: string): string {
  const match = /^data:(image\/(?:png|jpeg|jpg|webp|svg\+xml));base64,([A-Za-z0-9+/=]+)$/i.exec(dataUrl.trim());
  if (!match) {
    throw new Error('Unsupported image format. Please upload a PNG, JPG, WebP, or SVG image.');
  }
  const mime = match[1].toLowerCase();
  const base64Data = match[2];
  const buffer = Buffer.from(base64Data, 'base64');

  if (buffer.length > 6 * 1024 * 1024) {
    throw new Error('Image file is too large (maximum 6 MB).');
  }

  let ext = 'png';
  if (mime === 'image/jpeg' || mime === 'image/jpg') ext = 'jpg';
  else if (mime === 'image/webp') ext = 'webp';
  else if (mime === 'image/svg+xml') {
    const svgText = buffer.toString('utf8');
    if (/<script|on\w+\s*=/i.test(svgText)) {
      throw new Error('SVG contains disallowed scripting attributes.');
    }
    ext = 'svg';
  }

  const safePrefix = prefix.replace(/[^a-z0-9_-]/gi, '');
  const filename = `${safePrefix}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
  const fullPath = path.join(UPLOADS_DIR, filename);
  fs.writeFileSync(fullPath, buffer);
  return `/uploads/${filename}`;
}

function deleteLocalUploadIfUnused(url: string | null | undefined, store: StoreData): void {
  if (!url || !url.startsWith('/uploads/')) return;
  const filename = path.basename(url);
  const stillUsed =
    store.logoUrl === url ||
    store.products.some((p) => p.imageUrl === url) ||
    store.projects.some((p) => p.imageUrl === url);
  if (!stillUsed) {
    const target = path.join(UPLOADS_DIR, filename);
    if (fs.existsSync(target)) {
      fs.unlinkSync(target);
    }
  }
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

async function startServer(): Promise<void> {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '10mb' }));
  app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d' }));

  // Public health & initial site content
  app.get('/api/site-data', (_req: Request, res: Response) => {
    const store = readStore();
    res.json({
      logoUrl: store.logoUrl,
      products: store.products,
      projects: store.projects,
    });
  });

  // Public customer quotation enquiry submission
  app.post('/api/enquiries', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const customerName = cleanText(body.customerName, 120);
    const mobileNumber = cleanText(body.mobileNumber, 25);
    const city = cleanText(body.city, 120);
    const propertyType = body.propertyType === 'Commercial' ? 'Commercial' : 'Residential';
    const requiredCapacity = cleanText(body.requiredCapacity, 60);
    const systemType = cleanText(body.systemType, 80);
    const message = cleanText(body.message, 1500);

    if (customerName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    const digits = mobileNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
      return;
    }
    if (city.length < 2) {
      res.status(400).json({ error: 'Please enter your city or town.' });
      return;
    }
    if (!requiredCapacity) {
      res.status(400).json({ error: 'Please select or enter required solar capacity.' });
      return;
    }
    if (!systemType) {
      res.status(400).json({ error: 'Please select the type of solar system.' });
      return;
    }

    const store = readStore();
    const entry: EnquiryItem = {
      id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
      customerName,
      mobileNumber,
      city,
      propertyType,
      requiredCapacity,
      systemType,
      message,
      status: 'New',
      createdAt: new Date().toISOString(),
    };

    store.enquiries.unshift(entry);
    writeStore(store);

    res.status(201).json({
      ok: true,
      enquiryId: entry.id,
      createdAt: entry.createdAt,
    });
  });

  // Admin auth status
  app.get('/api/admin/status', (req: Request, res: Response) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    const record = readAdminRecord();
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : undefined;
    const authenticated = verifySessionToken(token);

    res.json({
      needsSetup: !envPasscode && !record,
      authenticated,
    });
  });

  // First-time Admin passcode setup (only when no env ADMIN_PASSCODE and no admin.json)
  app.post('/api/admin/setup', (req: Request, res: Response) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    const existing = readAdminRecord();
    if (envPasscode || existing) {
      res.status(409).json({ error: 'Admin passcode is already configured.' });
      return;
    }

    const passcode = cleanText((req.body as Record<string, unknown>).passcode, 100);
    if (passcode.length < 6) {
      res.status(400).json({ error: 'Passcode must be at least 6 characters.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPasscode(passcode, salt);
    const sessionSecret = crypto.randomBytes(32).toString('hex');
    const record: AdminAuthRecord = { salt, hash, sessionSecret };
    fs.writeFileSync(ADMIN_PATH, JSON.stringify(record, null, 2), 'utf8');

    const token = createSessionToken();
    res.status(201).json({ token });
  });

  // Admin login
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const passcode = cleanText((req.body as Record<string, unknown>).passcode, 100);
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();

    if (envPasscode) {
      const a = Buffer.from(passcode);
      const b = Buffer.from(envPasscode);
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        res.status(401).json({ error: 'Invalid admin passcode.' });
        return;
      }
      res.json({ token: createSessionToken() });
      return;
    }

    const record = readAdminRecord();
    if (!record) {
      res.status(400).json({ error: 'Admin passcode is not set up yet.' });
      return;
    }

    if (!verifyPasscode(passcode, record)) {
      res.status(401).json({ error: 'Invalid admin passcode.' });
      return;
    }

    res.json({ token: createSessionToken() });
  });

  // Admin: list enquiries
  app.get('/api/enquiries', requireAdmin, (_req: Request, res: Response) => {
    const store = readStore();
    res.json({ enquiries: store.enquiries });
  });

  // Admin: update enquiry status
  app.patch('/api/enquiries/:id', requireAdmin, (req: Request, res: Response) => {
    const { id } = req.params;
    const status = (req.body as Record<string, unknown>).status;
    if (status !== 'New' && status !== 'Contacted' && status !== 'Quoted' && status !== 'Completed') {
      res.status(400).json({ error: 'Invalid enquiry status.' });
      return;
    }
    const store = readStore();
    const target = store.enquiries.find((item) => item.id === id);
    if (!target) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }
    target.status = status;
    writeStore(store);
    res.json({ enquiry: target });
  });

  // Admin: delete enquiry
  app.delete('/api/enquiries/:id', requireAdmin, (req: Request, res: Response) => {
    const { id } = req.params;
    const store = readStore();
    const next = store.enquiries.filter((item) => item.id !== id);
    if (next.length === store.enquiries.length) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }
    store.enquiries = next;
    writeStore(store);
    res.json({ ok: true });
  });

  // Admin: upload original SACH SOLAR ENERGY logo
  app.post('/api/brand-logo', requireAdmin, (req: Request, res: Response) => {
    try {
      const imageData = (req.body as Record<string, unknown>).imageData;
      if (typeof imageData !== 'string') {
        res.status(400).json({ error: 'Image file data is required.' });
        return;
      }
      const savedUrl = saveBase64Image(imageData, 'sach-logo');
      const store = readStore();
      const previous = store.logoUrl;
      store.logoUrl = savedUrl;
      writeStore(store);
      deleteLocalUploadIfUnused(previous, store);
      res.json({ logoUrl: savedUrl });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Logo upload failed.' });
    }
  });

  // Admin: reset logo to default
  app.delete('/api/brand-logo', requireAdmin, (_req: Request, res: Response) => {
    const store = readStore();
    const previous = store.logoUrl;
    store.logoUrl = null;
    writeStore(store);
    deleteLocalUploadIfUnused(previous, store);
    res.json({ logoUrl: null });
  });

  // Admin: add real solar installation project with uploaded photo
  app.post('/api/projects', requireAdmin, (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const title = cleanText(body.title, 120);
      const capacity = cleanText(body.capacity, 50);
      const location = cleanText(body.location, 120);
      const description = cleanText(body.description, 1000);
      const segmentRaw = body.segment;
      const segment: 'Residential' | 'Commercial' | 'Industrial' =
        segmentRaw === 'Commercial' || segmentRaw === 'Industrial' ? segmentRaw : 'Residential';
      const imageData = body.imageData;

      if (title.length < 2) {
        res.status(400).json({ error: 'Project title is required.' });
        return;
      }
      if (!capacity) {
        res.status(400).json({ error: 'Project capacity (e.g., 5 kW) is required.' });
        return;
      }
      if (!location) {
        res.status(400).json({ error: 'Project location is required.' });
        return;
      }
      if (typeof imageData !== 'string') {
        res.status(400).json({ error: 'Please select a solar installation photograph to upload.' });
        return;
      }

      const imageUrl = saveBase64Image(imageData, 'project');
      const store = readStore();
      const project: ProjectItem = {
        id: `PRJ-${Date.now().toString(36).toUpperCase()}`,
        title,
        capacity,
        location,
        segment,
        description,
        imageUrl,
        createdAt: new Date().toISOString(),
      };
      store.projects.unshift(project);
      writeStore(store);
      res.status(201).json({ project });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Project upload failed.' });
    }
  });

  // Admin: delete project
  app.delete('/api/projects/:id', requireAdmin, (req: Request, res: Response) => {
    const { id } = req.params;
    const store = readStore();
    const target = store.projects.find((p) => p.id === id);
    if (!target) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    store.projects = store.projects.filter((p) => p.id !== id);
    writeStore(store);
    deleteLocalUploadIfUnused(target.imageUrl, store);
    res.json({ ok: true });
  });

  // Admin: update solar product description, subtitle, specs, or image
  app.patch('/api/products/:id', requireAdmin, (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const body = req.body as Record<string, unknown>;
      const store = readStore();
      const product = store.products.find((p) => p.id === id);
      if (!product) {
        res.status(404).json({ error: 'Product not found.' });
        return;
      }

      const previousImage = product.imageUrl;
      if (typeof body.subtitle === 'string' && body.subtitle.trim()) {
        product.subtitle = cleanText(body.subtitle, 140);
      }
      if (typeof body.description === 'string' && body.description.trim()) {
        product.description = cleanText(body.description, 1500);
      }
      if (Array.isArray(body.specs)) {
        const cleanedSpecs = body.specs
          .map((s) => cleanText(s, 80))
          .filter(Boolean)
          .slice(0, 5);
        if (cleanedSpecs.length > 0) {
          product.specs = cleanedSpecs;
        }
      }
      if (typeof body.imageData === 'string' && body.imageData.startsWith('data:image/')) {
        product.imageUrl = saveBase64Image(body.imageData, `product-${id}`);
      }
      product.updatedAt = new Date().toISOString();
      writeStore(store);
      if (previousImage !== product.imageUrl) {
        deleteLocalUploadIfUnused(previousImage, store);
      }
      res.json({ product });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to update product.' });
    }
  });

  // Frontend serving (Vite dev middleware in dev, static dist/ in production)
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SACH SOLAR ENERGY server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
