import {
  Award,
  CheckSquare,
  Headphones,
  Sliders,
  Sparkles,
  Wallet,
} from 'lucide-react';
const WHY_CHOOSE_US = [
  {
    title: 'Net Metering & Subsidy Expertise',
    description: 'End-to-end support with DISCOM net metering, load extension, and subsidy paperwork.',
  },
  {
    title: 'Quality Panels & Inverters',
    description: 'Trusted TOPCon, DCR, and Non-DCR modules paired with reliable inverters.',
  },
  {
    title: 'Strong Structure & Earthing',
    description: 'Proper tilt design, shadow-free layout, full-gauge cables, and safe earthing.',
  },
];

const PILLAR_ICONS = [Award, CheckSquare, Wallet, Sparkles, Headphones, Sliders];

export function WhyChooseSection() {
  return (
    <section id="why-choose-us" className="py-20 sm:py-24 bg-[#071A3D] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#FACC15]">Why Choose SACH SOLAR ENERGY</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Practical Engineering, Honest Sizing &amp; Dependable Local Support
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Every solar plant is a long-term infrastructure investment. We focus on component quality, clean installation standards, and transparent guidance at every step.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={item.title}
                className="rounded-xl bg-[#0B2859]/80 border border-white/12 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-semibold text-[#FACC15] tabular-nums">
                      {item.index}
                    </span>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#16A34A]/20 text-[#22C55E]">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-white tracking-wide">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#FACC15]">
                    {item.summary}
                  </p>
                  <p className="mt-3 text-sm text-slate-200 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
