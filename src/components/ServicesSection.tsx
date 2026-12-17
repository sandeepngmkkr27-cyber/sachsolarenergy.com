import {
  ArrowUpRight,
  BatteryCharging,
  Building2,
  Cpu,
  Factory,
  Home,
  PlugZap,
  ShieldAlert,
  Sun,
  Wrench,
} from 'lucide-react';
const SERVICES = [
  {
    title: 'Rooftop Solar Installation',
    description: 'Residential and commercial solar systems with net metering and subsidy support.',
  },
  {
    title: 'Solar Panels & Inverters',
    description: 'High-efficiency TOPCon, DCR, and Non-DCR modules with reliable inverters.',
  },
  {
    title: 'Maintenance & Consulting',
    description: 'Structure design, earthing, load extension, and ongoing system care.',
  },
];
import type { QuotationPrefill } from '../types';

interface ServicesSectionProps {
  onSelectService: (prefill: QuotationPrefill) => void;
}

const SERVICE_ICONS: Record<string, typeof Sun> = {
  'residential-solar': Home,
  'commercial-solar': Building2,
  'industrial-solar': Factory,
  'on-grid-solar': PlugZap,
  'off-grid-solar': BatteryCharging,
  'hybrid-solar': ShieldAlert,
  'solar-panel-installation': Sun,
  'solar-inverter-solutions': Cpu,
  'solar-maintenance': Wrench,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleQuoteClick = (service: ServiceDefinition) => {
    onSelectService({
      propertyType: service.prefillPropertyType,
      systemType: service.prefillSystemType,
      note: `Interested in ${service.title}.`,
    });
  };

  return (
    <section id="services" className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#14532D]">Our Services</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            End-to-End Solar Engineering, Installation &amp; Care
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Nine specialized solar solutions covering residential rooftops, commercial buildings, industrial sheds, power conditioning, and ongoing system maintenance.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
      ```[span_5](start_span)[span_5](end_span)[span_6](start_span)[span_6](end_span)[span_7](start_span)[span_7](end_span)
            const Icon = SERVICE_ICONS[service.id] ?? Sun;
            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-xl bg-white border border-slate-200 p-7 hover:border-[#103A7E]/45 hover:shadow-md transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-semibold text-[#103A7E] tabular-nums">
                      {service.index} · {service.category}
                    </span>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#103A7E]/8 text-[#103A7E] group-hover:bg-[#103A7E] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                    {service.highlights.map((pt) => (
                      <li key={pt} className="text-xs font-medium text-slate-700 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] shrink-0" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleQuoteClick(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#103A7E] hover:text-[#14532D] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Request Quotation</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
