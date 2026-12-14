import { useCallback, useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
  CheckCircle2,
  ImagePlus,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  Package,
  Phone,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
const COMPANY_INFO = {
  name: "Sach Solar Energy",
  phone: "9416801584",
  email: "sandeepngmkkr27@gmail.com",
  address: "Kurukshetra, Haryana",
};
const DEFAULT_LOGO_PATH = "";
import type { EnquiryItem, ProductItem, ProjectItem } from '../types';

export type AdminTab = 'logo' | 'projects' | 'products' | 'enquiries';

interface AdminConsoleModalProps {
  isOpen: boolean;
  initialTab?: AdminTab;
  initialProductId?: string | null;
  logoUrl: string | null;
  products: ProductItem[];
  projects: ProjectItem[];
  onClose: () => void;
  onRefreshSiteData: () => Promise<void>;
}

const SESSION_KEY = 'sach_solar_admin_token';

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export function AdminConsoleModal({
  isOpen,
  initialTab = 'enquiries',
  initialProductId = null,
  logoUrl,
  products,
  projects,
  onClose,
  onRefreshSiteData,
}: AdminConsoleModalProps) {
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem(SESSION_KEY));
  const [needsSetup, setNeedsSetup] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // Enquiries state
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);

  // Logo upload state
  const [logoUploading, setLogoUploading] = useState(false);

  // Project upload state
  const [projTitle, setProjTitle] = useState('');
  const [projCapacity, setProjCapacity] = useState('');
  const [projLocation, setProjLocation] = useState('');
  const [projSegment, setProjSegment] = useState<'Residential' | 'Commercial' | 'Industrial'>('Residential');
  const [projDescription, setProjDescription] = useState('');
  const [projImageData, setProjImageData] = useState<string | null>(null);
  const [projSubmitting, setProjSubmitting] = useState(false);

  // Product edit state
  const [selectedProdId, setSelectedProdId] = useState<string>(initialProductId || products[0]?.id || '');
  const [prodSubtitle, setProdSubtitle] = useState('');
  const [prodDescription, setProdDescription] = useState('');
  const [prodSpecsText, setProdSpecsText] = useState('');
  const [prodImageData, setProdImageData] = useState<string | null>(null);
  const [prodSaving, setProdSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      if (initialProductId) {
        setSelectedProdId(initialProductId);
      }
      setStatusBanner(null);
      setActionError(null);
    }
  }, [isOpen, initialTab, initialProductId]);

  useEffect(() => {
    const product = products.find((p) => p.id === selectedProdId) ?? products[0];
    if (product) {
      setSelectedProdId(product.id);
      setProdSubtitle(product.subtitle);
      setProdDescription(product.description);
      setProdSpecsText(product.specs.join('\n'));
      setProdImageData(null);
    }
  }, [selectedProdId, products]);

  const checkSession = useCallback(async (currentToken: string | null) => {
    setCheckingAuth(true);
    try {
      const res = await fetch('/api/admin/status', {
        headers: currentToken ? { Authorization: `Bearer ${currentToken}` } : {},
      });
      const data = (await res.json()) as { needsSetup: boolean; authenticated: boolean };
      setNeedsSetup(data.needsSetup);
      setAuthenticated(data.authenticated);
      if (!data.authenticated && currentToken) {
        sessionStorage.removeItem(SESSION_KEY);
        setToken(null);
      }
    } catch {
      setActionError('Unable to reach server.');
    } finally {
      setCheckingAuth(false);
    }
  }, []);

  const fetchEnquiries = useCallback(async (activeToken: string) => {
    setLoadingEnquiries(true);
    try {
      const res = await fetch('/api/enquiries', {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      if (res.ok) {
        const data = (await res.json()) as { enquiries: EnquiryItem[] };
        setEnquiries(data.enquiries);
      }
    } finally {
      setLoadingEnquiries(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    void checkSession(token);
  }, [isOpen, token, checkSession]);

  useEffect(() => {
    if (isOpen && authenticated && token) {
      void fetchEnquiries(token);
    }
  }, [isOpen, authenticated, token, fetchEnquiries]);

  if (!isOpen) return null;

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (needsSetup && passcode !== confirmPasscode) {
      setAuthError('Passcodes do not match.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const endpoint = needsSetup ? '/api/admin/setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      sessionStorage.setItem(SESSION_KEY, data.token);
      setToken(data.token);
      setAuthenticated(true);
      setNeedsSetup(false);
      setPasscode('');
      setConfirmPasscode('');
    } catch {
      setAuthError('Network error during authentication.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setToken(null);
    setAuthenticated(false);
    setEnquiries([]);
  };

  const handleLogoFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !token) return;
    setActionError(null);
    setStatusBanner(null);
    setLogoUploading(true);
    try {
      const imageData = await readFileAsDataUrl(file);
      const res = await fetch('/api/brand-logo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ imageData }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setActionError(data.error || 'Logo upload failed.');
        return;
      }
      await onRefreshSiteData();
      setStatusBanner('Original SACH SOLAR ENERGY logo updated across header, hero, about, and footer.');
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Logo upload failed.');
    } finally {
      setLogoUploading(false);
      e.target.value = '';
    }
  };

  const handleResetLogo = async () => {
    if (!token) return;
    setActionError(null);
    const res = await fetch('/api/brand-logo', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      await onRefreshSiteData();
      setStatusBanner('Logo reset to default vector mark.');
    }
  };

  const handleProjectFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setProjImageData(dataUrl);
    } catch {
      setActionError('Could not read selected project photo.');
    }
  };

  const handleCreateProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setActionError(null);
    setStatusBanner(null);
    if (!projImageData) {
      setActionError('Please choose a real solar installation photo to upload.');
      return;
    }

    setProjSubmitting(true);
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: projTitle.trim(),
          capacity: projCapacity.trim(),
          location: projLocation.trim(),
          segment: projSegment,
          description: projDescription.trim(),
          imageData: projImageData,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setActionError(data.error || 'Failed to upload project.');
        return;
      }
      setProjTitle('');
      setProjCapacity('');
      setProjLocation('');
      setProjDescription('');
      setProjImageData(null);
      await onRefreshSiteData();
      setStatusBanner('Solar installation project published to the gallery.');
    } catch {
      setActionError('Network error while uploading project.');
    } finally {
      setProjSubmitting(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/projects/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      await onRefreshSiteData();
      setStatusBanner('Project removed from gallery.');
    }
  };

  const handleProductFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setProdImageData(dataUrl);
    } catch {
      setActionError('Could not read product image.');
    }
  };

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !selectedProdId) return;
    setActionError(null);
    setStatusBanner(null);
    setProdSaving(true);
    try {
      const specs = prodSpecsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const res = await fetch(`/api/products/${selectedProdId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          subtitle: prodSubtitle.trim(),
          description: prodDescription.trim(),
          specs,
          ...(prodImageData ? { imageData: prodImageData } : {}),
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setActionError(data.error || 'Failed to update product.');
        return;
      }
      setProdImageData(null);
      await onRefreshSiteData();
      setStatusBanner('Product details updated successfully.');
    } catch {
      setActionError('Network error while updating product.');
    } finally {
      setProdSaving(false);
    }
  };

  const handleUpdateEnquiryStatus = async (id: string, status: EnquiryItem['status']) => {
    if (!token) return;
    const res = await fetch(`/api/enquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/enquiries/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="SACH SOLAR ENERGY Admin Console"
    >
      <div className="w-full max-w-5xl max-h-[90vh] rounded-2xl bg-white shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#071A3D] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-[#FACC15]" />
            <div>
              <h2 className="font-display text-lg font-bold">
                {COMPANY_INFO.name} — Admin Console
              </h2>
              <p className="text-xs text-slate-300">
                Manage Original Logo, Real Project Uploads, Product Descriptions &amp; Customer Enquiries
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {authenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 text-xs font-semibold hover:bg-white/20 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Admin Console"
              className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          {checkingAuth ? (
            <div className="py-16 flex items-center justify-center gap-2 text-sm text-slate-600">
              <Loader2 className="w-5 h-5 animate-spin text-[#103A7E]" />
              <span>Checking admin access...</span>
            </div>
          ) : !authenticated ? (
            <div className="max-w-md mx-auto py-8">
              <h3 className="font-display text-2xl font-bold text-slate-900">
                {needsSetup ? 'Set Owner Admin Passcode' : 'Admin Sign In'}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {needsSetup
                  ? 'Create a secure admin passcode (minimum 6 characters) to protect customer enquiries, project uploads, and product edits.'
                  : 'Enter your admin passcode to upload the original SACH SOLAR ENERGY logo, add installation photos, edit products, or view enquiries.'}
              </p>

              {authError && (
                <div className="mt-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
                  {authError}
                </div>
              )}

              <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    {needsSetup ? 'New Admin Passcode' : 'Admin Passcode'}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter passcode"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#103A7E] focus:outline-none focus:ring-2 focus:ring-[#103A7E]/20"
                  />
                </div>

                {needsSetup && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Confirm Passcode
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={confirmPasscode}
                      onChange={(e) => setConfirmPasscode(e.target.value)}
                      placeholder="Re-enter passcode"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#103A7E] focus:outline-none focus:ring-2 focus:ring-[#103A7E]/20"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full py-3 rounded-lg bg-[#103A7E] text-white font-semibold text-sm hover:bg-[#0B2859] cursor-pointer disabled:opacity-60"
                >
                  {authSubmitting
                    ? 'Verifying...'
                    : needsSetup
                      ? 'Save Passcode & Open Console'
                      : 'Sign In to Admin Console'}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Tabs */}
              <div className="flex flex-wrap gap-2 p-1 rounded-xl bg-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveTab('enquiries')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer ${
                    activeTab === 'enquiries'
                      ? 'bg-white text-[#103A7E] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Inbox className="w-4 h-4" />
                  <span>Enquiries ({enquiries.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('projects')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer ${
                    activeTab === 'projects'
                      ? 'bg-white text-[#103A7E] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ImagePlus className="w-4 h-4" />
                  <span>Projects ({projects.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('products')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer ${
                    activeTab === 'products'
                      ? 'bg-white text-[#103A7E] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Package className="w-4 h-4" />
                  <span>Edit Products</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('logo')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer ${
                    activeTab === 'logo'
                      ? 'bg-white text-[#103A7E] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Upload className="w-4 h-4" />
                  <span>Company Logo</span>
                </button>
              </div>

              {statusBanner && (
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>{statusBanner}</span>
                </div>
              )}

              {actionError && (
                <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
                  {actionError}
                </div>
              )}

              {/* Tab: Enquiries */}
              {activeTab === 'enquiries' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Customer Quotation Enquiries
                    </h3>
                    <button
                      type="button"
                      onClick={() => token && void fetchEnquiries(token)}
                      className="text-xs font-semibold text-[#103A7E] hover:underline cursor-pointer"
                    >
                      Refresh
                    </button>
                  </div>

                  {loadingEnquiries ? (
                    <div className="py-10 text-center text-sm text-slate-500">Loading enquiries...</div>
                  ) : enquiries.length === 0 ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-600">
                      No customer enquiries submitted yet. Enquiries from the Free Solar Quotation form will appear here automatically.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {enquiries.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-slate-200 p-5 bg-white space-y-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
                                <span className="font-semibold text-[#103A7E]">{item.id}</span>
                                <span>·</span>
                                <span>{new Date(item.createdAt).toLocaleString('en-IN')}</span>
                              </div>
                              <h4 className="mt-1 font-display text-lg font-bold text-slate-900">
                                {item.customerName}
                              </h4>
                              <p className="text-sm text-slate-600 tabular-nums">
                                {item.mobileNumber} · {item.city} · {item.propertyType} · {item.requiredCapacity} · {item.systemType}
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <select
                                value={item.status}
                                onChange={(e) =>
                                  void handleUpdateEnquiryStatus(
                                    item.id,
                                    e.target.value as EnquiryItem['status']
                                  )
                                }
                                aria-label="Enquiry status"
                                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-slate-50"
                              >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Quoted">Quoted</option>
                                <option value="Completed">Completed</option>
                              </select>

                              <button
                                type="button"
                                onClick={() => void handleDeleteEnquiry(item.id)}
                                aria-label="Delete enquiry"
                                className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {item.message && (
                            <p className="text-sm text-slate-700 bg-slate-50 rounded-lg p-3">
                              {item.message}
                            </p>
                          )}

                          <div className="flex flex-wrap gap-2 pt-1">
                            <a
                              href={`tel:${item.mobileNumber}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#103A7E] text-white text-xs font-semibold"
                            >
                              <Phone className="w-3.5 h-3.5" />
                              <span>Call Customer</span>
                            </a>
                            <a
                              href={`https://wa.me/${item.mobileNumber.replace(/\D/g, '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16A34A] text-white text-xs font-semibold"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>WhatsApp Customer</span>
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab: Projects */}
              {activeTab === 'projects' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <form onSubmit={handleCreateProject} className="lg:col-span-6 space-y-4">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Upload Real Solar Installation
                    </h3>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1">
                        Installation Photograph *
                      </label>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handleProjectFileChange}
                        className="block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#103A7E] file:text-white hover:file:bg-[#0B2859] cursor-pointer"
                      />
                      {projImageData && (
                        <img
                          src={projImageData}
                          alt="Selected installation preview"
                          className="mt-3 h-40 w-full object-cover rounded-lg border border-slate-200"
                        />
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1">
                        Project Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={projTitle}
                        onChange={(e) => setProjTitle(e.target.value)}
                        placeholder="e.g. 5 kW Residential Rooftop Plant"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-800 mb-1">
                          Capacity *
                        </label>
                        <input
                          type="text"
                          required
                          value={projCapacity}
                          onChange={(e) => setProjCapacity(e.target.value)}
                          placeholder="e.g. 5 kW / 25 kW"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-800 mb-1">
                          Segment
                        </label>
                        <select
                          value={projSegment}
                          onChange={(e) =>
                            setProjSegment(e.target.value as 'Residential' | 'Commercial' | 'Industrial')
                          }
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm bg-white"
                        >
                          <option value="Residential">Residential</option>
                          <option value="Commercial">Commercial</option>
                          <option value="Industrial">Industrial</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1">
                        Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={projLocation}
                        onChange={(e) => setProjLocation(e.target.value)}
                        placeholder="e.g. Sector 7, Kurukshetra, Haryana"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1">
                        Project Description
                      </label>
                      <textarea
                        rows={3}
                        value={projDescription}
                        onChange={(e) => setProjDescription(e.target.value)}
                        placeholder="Brief details about system type, elevated structure, inverter, etc."
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={projSubmitting}
                      className="w-full py-2.5 px-4 rounded-lg bg-[#16A34A] text-white font-semibold text-sm hover:bg-[#14532D] cursor-pointer disabled:opacity-60"
                    >
                      {projSubmitting ? 'Uploading Project...' : 'Publish Real Project'}
                    </button>
                  </form>

                  <div className="lg:col-span-6 space-y-3">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Published Projects ({projects.length})
                    </h3>
                    {projects.length === 0 ? (
                      <p className="text-sm text-slate-500">
                        No projects published yet.
                      </p>
                    ) : (
                      <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                        {projects.map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={p.imageUrl}
                                alt={p.title}
                                className="w-16 h-12 rounded-lg object-cover shrink-0 bg-slate-100"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-slate-900 truncate">
                                  {p.title}
                                </p>
                                <p className="text-xs text-slate-600 truncate">
                                  {p.capacity} · {p.location}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => void handleDeleteProject(p.id)}
                              aria-label={`Delete ${p.title}`}
                              className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tab: Products */}
              {activeTab === 'products' && (
                <form onSubmit={handleSaveProduct} className="space-y-4 max-w-2xl">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Edit Solar Product Description &amp; Image
                  </h3>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1">
                      Select Product
                    </label>
                    <select
                      value={selectedProdId}
                      onChange={(e) => setSelectedProdId(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white font-semibold"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1">
                      Product Subtitle
                    </label>
                    <input
                      type="text"
                      value={prodSubtitle}
                      onChange={(e) => setProdSubtitle(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1">
                      Product Description
                    </label>
                    <textarea
                      rows={4}
                      value={prodDescription}
                      onChange={(e) => setProdDescription(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1">
                      Key Specifications (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={prodSpecsText}
                      onChange={(e) => setProdSpecsText(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1">
                      Replace Product Photo (Optional)
                    </label>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleProductFileChange}
                      className="block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#103A7E] file:text-white cursor-pointer"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={prodSaving}
                    className="py-2.5 px-6 rounded-lg bg-[#103A7E] text-white font-semibold text-sm hover:bg-[#0B2859] cursor-pointer disabled:opacity-60"
                  >
                    {prodSaving ? 'Saving Changes...' : 'Save Product Changes'}
                  </button>
                </form>
              )}

              {/* Tab: Logo */}
              {activeTab === 'logo' && (
                <div className="max-w-xl space-y-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Upload Original SACH SOLAR ENERGY Logo
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      Upload your exact original PNG, SVG, JPG, or WebP company logo file. It will be rendered intact across the Header, Hero, About Us, and Footer without cropping, distortion, or color modification.
                    </p>
                  </div>

                  <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center min-h-[120px]">
                    <img
                      src={logoUrl || DEFAULT_LOGO_PATH}
                      alt="SACH SOLAR ENERGY Original Logo"
                      className="max-h-28 w-auto object-contain"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#103A7E] text-white text-sm font-semibold hover:bg-[#0B2859] cursor-pointer">
                      <Upload className="w-4 h-4" />
                      <span>{logoUploading ? 'Uploading...' : 'Replace Logo File'}</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/svg+xml"
                        onChange={handleLogoFileChange}
                        className="hidden"
                      />
                    </label>

                    {logoUrl && (
                      <button
                        type="button"
                        onClick={handleResetLogo}
                        className="px-4 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                      >
                        Reset to Original Logo
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
