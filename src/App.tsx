import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdminConsoleModal, type AdminTab } from './components/AdminConsoleModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { KnowledgeSection } from './components/KnowledgeSection';
import { Navbar } from './components/Navbar';
import { ProductsSection } from './components/ProductsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { QuotationContactSection } from './components/QuotationContactSection';
import { ServicesSection } from './components/ServicesSection';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { WhyChooseSection } from './components/WhyChooseSection';
import type { ProductItem, ProjectItem, QuotationPrefill, SiteDataResponse } from './types';

const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'solar-modules',
    name: 'Solar Modules',
    subtitle: 'High-Efficiency Mono-PERC & Bifacial PV Panels',
    description:
      'Engineered for high solar irradiance across Haryana and North India, our Tier-1 monocrystalline and bifacial photovoltaic modules deliver dependable daytime energy harvest with corrosion-resistant anodized aluminum frames and tempered low-iron glass.',
    specs: ['Mono-PERC & TOPCon Options', 'High-Transmittance Tempered Glass', 'IP68 Weatherproof Junction Box'],
    imageUrl: '/src/assets/images/product_solar_modules_1797177039879.jpg',
    updatedAt: '',
  },
  {
    id: 'solar-inverters',
    name: 'Solar Inverters',
    subtitle: 'On-Grid, Off-Grid & Hybrid MPPT Power Conditioning',
    description:
      'Precision single-phase and three-phase solar inverters designed for stable grid synchronization, high MPPT conversion efficiency, and smart monitoring. Available across On-Grid, Off-Grid, and Hybrid battery-ready configurations.',
    specs: ['Dual/Multi-MPPT Tracking', 'Wide Grid Voltage Tolerance', 'Real-Time Yield Monitoring'],
    imageUrl: '/src/assets/images/product_solar_inverter_1797177040412.jpg',
    updatedAt: '',
  },
  {
    id: 'solar-structures',
    name: 'Solar Structures',
    subtitle: 'Hot-Dip Galvanized & Elevated Rooftop Mounting',
    description:
      'Custom-fabricated hot-dip galvanized iron (HDGI) and aluminum mounting structures engineered for wind resistance and optimal tilt angles. Suitable for RCC flat roofs, elevated pergolas, and industrial tin sheds.',
    specs: ['High Wind-Load Stability', 'Corrosion-Resistant HDGI Coating', 'Non-Penetrative Tin Shed Clamps'],
    imageUrl: '/src/assets/images/product_solar_structures_1797177039088.jpg',
    updatedAt: '',
  },
  {
    id: 'acdb-dcdb',
    name: 'ACDB and DCDB',
    subtitle: 'IP65 Solar AC & DC Distribution Protection Enclosures',
    description:
      'Pre-wired weatherproof ACDB and DCDB safety boxes equipped with DC fuses, isolators, MCB/MCCB protection, and Type-II Surge Protection Devices (SPDs) to safeguard inverters and household loads against lightning and grid surges.',
    specs: ['Type-II AC/DC Surge Protection', 'IP65 Dust & Moisture Sealed', 'Clean Ferruled Internal Wiring'],
    imageUrl: '/src/assets/images/product_acdb_dcdb_1797177039391.jpg',
    updatedAt: '',
  },
  {
    id: 'solar-cables-accessories',
    name: 'Solar Cables and Accessories',
    subtitle: 'UV-Resistant DC Cables, MC4 Connectors & Earthing Kits',
    description:
      'Complete balance-of-system electrical accessories including XLPO insulated UV-resistant solar DC cables, IP68 MC4 connectors, copper-bonded chemical earthing kits, and lightning arresters for long-term plant safety.',
    specs: ['1500V DC UV-Stabilized Cables', 'Waterproof MC4 Termination', 'Chemical Earthing & LA Systems'],
    imageUrl: '/src/assets/images/product_cables_accessories_1797177040206.jpg',
    updatedAt: '',
  },
];

export default function App() {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [quotationPrefill, setQuotationPrefill] = useState<QuotationPrefill | null>(null);

  const [adminOpen, setAdminOpen] = useState(false);
  const [adminTab, setAdminTab] = useState<AdminTab>('enquiries');
  const [adminProductId, setAdminProductId] = useState<string | null>(null);

  const fetchSiteData = useCallback(async () => {
    try {
      const res = await fetch('/api/site-data');
      if (!res.ok) return;
      const data = (await res.json()) as SiteDataResponse;
      setLogoUrl(data.logoUrl ?? null);
      if (Array.isArray(data.products) && data.products.length > 0) {
        setProducts(data.products);
      }
      if (Array.isArray(data.projects)) {
        setProjects(data.projects);
      }
    } catch (err) {
      console.error('Failed to load site data:', err);
    }
  }, []);

  useEffect(() => {
    void fetchSiteData();
  }, [fetchSiteData]);

  const scrollToQuotation = (prefill?: QuotationPrefill) => {
    if (prefill) {
      setQuotationPrefill({ ...prefill });
    }
    const el = document.getElementById('quotation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openAdmin = (tab: AdminTab, productId: string | null = null) => {
    setAdminTab(tab);
    setAdminProductId(productId);
    setAdminOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar logoUrl={logoUrl} onRequestQuote={() => scrollToQuotation()} />

      <main className="flex-1">
        <HeroSection logoUrl={logoUrl} onRequestQuote={() => scrollToQuotation()} />
        <AboutSection logoUrl={logoUrl} onRequestQuote={() => scrollToQuotation()} />
        <ServicesSection onSelectService={(prefill) => scrollToQuotation(prefill)} />
        <ProductsSection
          products={products}
          onEnquireProduct={(prefill) => scrollToQuotation(prefill)}
          onOpenAdminProductEdit={(productId) => openAdmin('products', productId)}
        />
        <ProjectsSection
          projects={projects}
          onOpenUploadProject={() => openAdmin('projects')}
        />
        <WhyChooseSection />
        <KnowledgeSection />
        <QuotationContactSection prefill={quotationPrefill} />
      </main>

      <Footer logoUrl={logoUrl} onOpenAdmin={() => openAdmin('enquiries')} />
      <WhatsAppFloatingButton />

      <AdminConsoleModal
        isOpen={adminOpen}
        initialTab={adminTab}
        initialProductId={adminProductId}
        logoUrl={logoUrl}
        products={products}
        projects={projects}
        onClose={() => setAdminOpen(false)}
        onRefreshSiteData={fetchSiteData}
      />
    </div>
  );
}
