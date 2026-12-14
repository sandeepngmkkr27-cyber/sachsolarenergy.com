import { CheckCircle2, MapPin, ShieldCheck, Wrench } from 'lucide-react';
const COMPANY_INFO = {
  name: "Sach Solar Energy",
  phone: "9416801584",
  email: "sandeepngmkkr27@gmail.com",
  address: "Kurukshetra, Haryana",
};
import { BrandLogo } from './BrandLogo';

interface AboutSectionProps {
  logoUrl: string | null;
  onRequestQuote: () => void;
}

const COMMITMENTS = [
  {
    icon: ShieldCheck,
    title: 'Quality-First Components',
    text: 'Every installation pairs high-efficiency solar modules and reliable MPPT inverters with tested ACDB, DCDB, earthing, and surge safety gear.',
  },
  {
    icon: Wrench,
    title: 'Engineered Execution',
    text: 'Accurate shadow analysis, wind-safe galvanized structures, and neat DC/AC cabling performed by trained installation technicians.',
  },
  {
    icon: CheckCircle2,
    title: 'Dedicated After-Sales Support',
    text: 'Responsive local assistance from our Kurukshetra office for system checks, maintenance, and long-term performance care.',
  },
];

export function AboutSection({ logoUrl, onRequestQuote }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 sm:py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Identity Showcase Column */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-slate-50 border border-slate-200/90 p-8 sm:p-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#14532D] uppercase">
                About Our Company
              </p>

              <div className="mt-6 p-6 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
                <BrandLogo logoUrl={logoUrl} variant="about" />
              </div>

              <div className="mt-6 space-y-2">
                <h3 className="font-display text-2xl font-bold text-[#103A7E]">
                  {COMPANY_INFO.name}
                </h3>
                <p className="text-sm font-semibold text-[#14532D]">
                  {COMPANY_INFO.tagline}
                </p>
                <p className="text-sm text-slate-600 flex items-start gap-2 pt-2">
                  <MapPin className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{COMPANY_INFO.address}</span>
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-sm text-slate-600 leading-relaxed">
                Serving homes, commercial establishments, and industrial facilities across Kurukshetra, Haryana, and neighboring regions across India.
              </p>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#103A7E]">
              Trusted Solar Engineering &amp; EPC Partner
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
              Complete Solar Energy Solutions Built for Real-World Reliability
            </h2>

            <div className="mt-5 space-y-4 text-base text-slate-600 leading-relaxed">
              <p>
                <strong className="font-semibold text-slate-900">{COMPANY_INFO.name}</strong> delivers end-to-end solar photovoltaic and electrical power solutions under our guiding commitment:{' '}
                <strong className="font-semibold text-[#14532D]">{COMPANY_INFO.tagline}</strong>. From initial rooftop site assessment and system sizing to precision installation and ongoing maintenance, we focus on practical, long-lasting energy independence.
              </p>
              <p>
                Whether you are looking to lower monthly home electricity bills with an On-Grid rooftop plant, safeguard backup power with an Off-Grid or Hybrid solar system, or power a commercial or industrial unit, our team engineers every project around safety, neat workmanship, and clear customer guidance.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
              {COMMITMENTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="space-y-2">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#103A7E]/8 text-[#103A7E]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#103A7E] text-white font-semibold text-sm hover:bg-[#0B2859] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Schedule a Free Site Assessment
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
