import { useState } from 'react';
import { Menu, X } from 'lucide-react';
const COMPANY_INFO = {
  name: "Sach Solar Energy",
  phone: "9416801584",
  email: "sachsolarenergy14@gmail.com",
  address: "Amin Road, Kurukshetra, Haryana",
};
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  logoUrl: string | null;
  onRequestQuote: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Projects', href: '#projects' },
  { label: 'Knowledge', href: '#knowledge' },
];

export function Navbar({ logoUrl, onRequestQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand lockup (single-line, no subtitle or location tags in header) */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#103A7E] rounded-md"
        >
          <BrandLogo logoUrl={logoUrl} variant="header" />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#103A7E] whitespace-nowrap shrink-0">
            {COMPANY_INFO.name}
          </span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 whitespace-nowrap shrink-0 hover:text-[#103A7E] border-b-2 border-transparent hover:border-[#16A34A] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestQuote}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#103A7E] text-white hover:bg-[#0B2859] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#103A7E]"
          >
            Get Free Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-base font-medium text-slate-800 rounded-lg hover:bg-slate-50 hover:text-[#103A7E]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 text-base font-medium text-slate-800 rounded-lg hover:bg-slate-50 hover:text-[#103A7E]"
          >
            Contact Us
          </a>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestQuote();
              }}
              className="w-full py-3 px-4 rounded-lg bg-[#103A7E] text-white font-semibold text-sm hover:bg-[#0B2859] cursor-pointer"
            >
              Get Free Solar Quotation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
