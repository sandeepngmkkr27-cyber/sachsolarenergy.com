import { Lock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/solarContent';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  logoUrl: string | null;
  onOpenAdmin: () => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Solar Products', href: '#products' },
  { label: 'Our Projects', href: '#projects' },
  { label: 'Solar Knowledge', href: '#knowledge' },
  { label: 'Free Quotation', href: '#quotation' },
  { label: 'Contact Us', href: '#contact' },
];

export function Footer({ logoUrl, onOpenAdmin }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071A3D] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <BrandLogo logoUrl={logoUrl} variant="footer" />
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {COMPANY_INFO.name}
                </h3>
                <p className="text-xs font-semibold text-[#FACC15]">
                  {COMPANY_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Complete Solar Energy Solutions for Homes, Businesses &amp; Industries. Residential, Commercial &amp; Industrial On-Grid, Off-Grid, and Hybrid solar installations.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold text-white tracking-wide">
              Quick Links
            </h4>
            <ul className="mt-4 grid grid-cols-2 sm:grid-cols-1 gap-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-[#FACC15] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Media */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display text-sm font-bold text-white tracking-wide">
              Connect With Us
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={COMPANY_INFO.mobileHref}
                className="flex items-center gap-2.5 text-slate-200 hover:text-[#FACC15] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#FACC15] shrink-0" />
                <span>{COMPANY_INFO.mobileDisplay}</span>
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="flex items-center gap-2.5 text-slate-200 hover:text-[#FACC15] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#FACC15] shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <p className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold hover:bg-[#14532D] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={COMPANY_INFO.mobileHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call</span>
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {COMPANY_INFO.name} · {COMPANY_INFO.tagline}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#FACC15] transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Console (Logo, Projects &amp; Enquiries)</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
