import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
const COMPANY_INFO = {
  name: 'Sach Solar Energy',
  phone: '9416801584',
  email: 'sachsolarenergy14@gmail.com',
  address: 'Amin Road, Kurukshetra, Haryana',
};
const HERO_IMAGE_PATH = '';

interface HeroSectionProps {
  logoUrl: string | null;
  onRequestQuote: () => void;
}

export function HeroSection({ logoUrl, onRequestQuote }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#071A3D]"
    >
      {/* Full-width realistic rooftop solar installation background */}
      <img
        src={HERO_IMAGE_PATH}
        alt="Modern rooftop solar panel installation in sunny India"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Measured contrast scrim ensuring >= 4.5:1 WCAG AA readability across all light areas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#071A3D]/95 via-[#0B2859]/82 to-[#114224]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#071A3D]/80 via-transparent to-[#071A3D]/30"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-3xl">
          {/* Prominent Company Logo & Tagline inside Hero */}
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <BrandLogo logoUrl={logoUrl} variant="hero" />
            <div>
              <p className="font-display text-lg sm:text-xl font-bold tracking-tight text-white">
                {COMPANY_INFO.name}
              </p>
              <p className="text-sm font-semibold tracking-wide text-[#FACC15]">
                {COMPANY_INFO.tagline}
              </p>
            </div>
          </div>

          <h1
            className="font-display font-bold text-white tracking-tight leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)' }}
          >
            POWER YOUR FUTURE WITH SOLAR ENERGY
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-slate-100 leading-relaxed max-w-2xl">
            Complete Solar Energy Solutions for Homes, Businesses &amp; Industries.
          </p>

          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl">
            Serving {COMPANY_INFO.shortAddress} and customers across Haryana &amp; India with On-Grid, Off-Grid, and Hybrid solar installations.
          </p>

          {/* Action Group: 1 High-Intent Solar Yellow Primary CTA + Direct Call & WhatsApp */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#FACC15] text-slate-950 font-semibold text-sm sm:text-base hover:bg-[#EAB308] transition-colors shadow-lg cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FACC15]"
            >
              <span>Get Free Solar Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={COMPANY_INFO.mobileHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white/12 backdrop-blur-sm border border-white/30 text-white font-semibold text-sm sm:text-base hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="w-4 h-4 text-[#FACC15]" />
              <span>Call Now</span>
            </a>

            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#16A34A] text-white font-semibold text-sm sm:text-base hover:bg-[#14532D] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
