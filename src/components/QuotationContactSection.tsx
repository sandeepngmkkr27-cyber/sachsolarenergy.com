import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
const COMPANY_INFO = {
  name: "Sach Solar Energy",
  phone: "9416801584",
  email: "sandeepngmkkr27@gmail.com",
  address: "Amin Road, Kurukshetra, Haryana",
};
import type { QuotationPrefill } from '../types';

interface QuotationContactSectionProps {
  prefill: QuotationPrefill | null;
}

const CAPACITY_OPTIONS = [
  '1 kW – 2 kW',
  '3 kW',
  '5 kW',
  '8 kW – 10 kW',
  '15 kW – 25 kW',
  '50 kW+',
  'Need Load Assessment',
];

const SYSTEM_TYPES = [
  'On-Grid Solar System',
  'Off-Grid Solar System',
  'Hybrid Solar System',
  'Not Sure — Need Guidance',
];

export function QuotationContactSection({ prefill }: QuotationContactSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [city, setCity] = useState('');
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>('Residential');
  const [requiredCapacity, setRequiredCapacity] = useState('3 kW');
  const [systemType, setSystemType] = useState('On-Grid Solar System');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.propertyType) setPropertyType(prefill.propertyType);
    if (prefill.systemType) setSystemType(prefill.systemType);
    if (prefill.note) setMessage(prefill.note);
    setSubmittedId(null);
    setErrorMsg(null);
  }, [prefill]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (customerName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    const digits = mobileNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (city.trim().length < 2) {
      setErrorMsg('Please enter your city or town.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim(),
          mobileNumber: mobileNumber.trim(),
          city: city.trim(),
          propertyType,
          requiredCapacity,
          systemType,
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as { error?: string; enquiryId?: string };
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not submit your enquiry. Please try again.');
        return;
      }

      setSubmittedId(data.enquiryId || 'RECEIVED');
      setCustomerName('');
      setMobileNumber('');
      setCity('');
      setMessage('');
    } catch {
      setErrorMsg('Network error while submitting your quotation request. Please call or WhatsApp us.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="quotation" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Free Solar Quotation Form */}
          <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-7 sm:p-10">
            <p className="text-sm font-semibold text-[#14532D]">Free Solar Quotation</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 tracking-tight text-balance">
              Request Your Customized Solar Estimate
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Share your rooftop details and power requirement. Our team at SACH SOLAR ENERGY will review your enquiry and get back to you promptly.
            </p>

            {submittedId ? (
              <div className="mt-8 rounded-xl bg-white border border-[#16A34A]/40 p-7">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-[#16A34A] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Quotation Request Received
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      Thank you for contacting {COMPANY_INFO.name}. Your enquiry has been saved securely under reference{' '}
                      <span className="font-mono font-semibold text-[#103A7E]">{submittedId}</span>.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setSubmittedId(null)}
                        className="px-4 py-2.5 rounded-lg bg-[#103A7E] text-white text-sm font-semibold hover:bg-[#0B2859] cursor-pointer"
                      >
                        Submit Another Enquiry
                      </button>
                      <a
                        href={COMPANY_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#14532D]"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-800"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="q-name"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Customer Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="q-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#103A7E] focus:outline-none focus:ring-2 focus:ring-[#103A7E]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="q-mobile"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="q-mobile"
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#103A7E] focus:outline-none focus:ring-2 focus:ring-[#103A7E]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="q-city"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      City <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="q-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Kurukshetra, Karnal, Ambala"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#103A7E] focus:outline-none focus:ring-2 focus:ring-[#103A7E]/20"
                    />
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Residential / Commercial <span className="text-red-600">*</span>
                    </span>
                    <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-white border border-slate-300">
                      {(['Residential', 'Commercial'] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setPropertyType(type)}
                          className={`py-2 px-3 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                            propertyType === type
                              ? 'bg-[#103A7E] text-white'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="q-capacity"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Required Solar Capacity <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="q-capacity"
                      value={requiredCapacity}
                      onChange={(e) => setRequiredCapacity(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#103A7E] focus:outline-none focus:ring-2 focus:ring-[#103A7E]/20"
                    >
                      {CAPACITY_OPTIONS.map((cap) => (
                        <option key={cap} value={cap}>
                          {cap}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="q-system"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Type of Solar System <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="q-system"
                      value={systemType}
                      onChange={(e) => setSystemType(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#103A7E] focus:outline-none focus:ring-2 focus:ring-[#103A7E]/20"
                    >
                      {SYSTEM_TYPES.map((sys) => (
                        <option key={sys} value={sys}>
                          {sys}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="q-message"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="q-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share monthly electricity bill, roof type (RCC / tin shed), or any questions..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#103A7E] focus:outline-none focus:ring-2 focus:ring-[#103A7E]/20"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#103A7E] text-white font-semibold text-sm sm:text-base hover:bg-[#0B2859] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Request...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Get Free Solar Quotation</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Contact Us Card */}
          <div
            id="contact"
            className="lg:col-span-5 rounded-2xl bg-[#071A3D] text-white p-7 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-semibold text-[#FACC15]">Contact Us</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white tracking-tight">
                {COMPANY_INFO.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#22C55E]">
                {COMPANY_INFO.tagline}
              </p>

              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Reach out directly for residential, commercial, or industrial rooftop solar consultations in Kurukshetra, Haryana, and across India.
              </p>

              <dl className="mt-8 space-y-6 border-t border-white/15 pt-7">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-medium text-slate-400">Mobile &amp; WhatsApp</dt>
                    <dd className="mt-0.5 text-base font-semibold text-white tabular-nums">
                      <a href={COMPANY_INFO.mobileHref} className="hover:text-[#FACC15] transition-colors">
                        {COMPANY_INFO.mobileDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-medium text-slate-400">Email</dt>
                    <dd className="mt-0.5 text-base font-semibold text-white break-all">
                      <a href={COMPANY_INFO.emailHref} className="hover:text-[#FACC15] transition-colors">
                        {COMPANY_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-medium text-slate-400">Address</dt>
                    <dd className="mt-0.5 text-base font-semibold text-white leading-snug">
                      {COMPANY_INFO.shortAddress}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-10 pt-7 border-t border-white/15 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={COMPANY_INFO.mobileHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#FACC15] text-slate-950 font-semibold text-sm hover:bg-[#EAB308] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>

                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#16A34A] text-white font-semibold text-sm hover:bg-[#14532D] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <a
                href={COMPANY_INFO.emailHref}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white/10 border border-white/25 text-white font-semibold text-sm hover:bg-white/18 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FACC15]" />
                <span>Send Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
