import { useState } from 'react';
import { BookOpen, ExternalLink, Info } from 'lucide-react';
const KNOWLEDGE_TOPICS = [
  {
    title: 'Net Metering & Subsidy Process',
    summary: 'How rooftop solar billing, DISCOM approvals, and subsidy steps work.',
  },
  {
    title: 'TOPCon, DCR & Non-DCR Panels',
    summary: 'Key differences in efficiency, compliance, and project suitability.',
  },
  {
    title: 'Structure, Earthing & Safety',
    summary: 'Essentials of tilt angle, shadow-free mounting, and proper earthing.',
  },
];

export function KnowledgeSection() {
  const [activeId, setActiveId] = useState<string>(KNOWLEDGE_TOPICS[0].id);
  const current = KNOWLEDGE_TOPICS.find((t) => t.id === activeId) ?? KNOWLEDGE_TOPICS[0];

  return (
    <section id="knowledge" className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#14532D]">Solar Knowledge Center</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            Clear Solar Guidance Before You Install
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Explore how solar systems, panels, inverters, net metering, subsidies, and maintenance work—with a clear boundary between general educational information and official government scheme guidelines.
          </p>
        </div>

        {/* Interactive Topic Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2 p-1.5 rounded-xl bg-white border border-slate-200"
          role="tablist"
          aria-label="Solar Knowledge Topics"
        >
          {KNOWLEDGE_TOPICS.map((topic) => {
            const isActive = topic.id === current.id;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(topic.id)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#103A7E] text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#103A7E]'
                }`}
              >
                {topic.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Topic Content Panel */}
        <div className="mt-6 rounded-2xl bg-white border border-slate-200 p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#14532D]">
            <BookOpen className="w-4 h-4 text-[#16A34A]" />
            <span>{current.categoryLabel}</span>
          </div>

          <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
            {current.title}
          </h3>
          <p className="mt-2.5 text-base text-slate-600 leading-relaxed max-w-3xl">
            {current.lead}
          </p>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-slate-100">
            {current.sections.map((sec) => (
              <div key={sec.heading} className="space-y-3">
                <h4 className="font-display text-lg font-bold text-[#103A7E]">
                  {sec.heading}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {sec.body}
                </p>
                {sec.points && sec.points.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {sec.points.map((pt) => (
                      <li
                        key={pt}
                        className="text-sm text-slate-700 flex items-start gap-2.5"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#16A34A] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {current.officialNotice && (
            <div className="mt-8 rounded-xl bg-[#071A3D] text-white p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display text-base font-bold text-[#FACC15]">
                    {current.officialNotice.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                    {current.officialNotice.body}
                  </p>
                  <a
                    href={current.officialNotice.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#FACC15] hover:underline"
                  >
                    <span>{current.officialNotice.portalLabel}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
