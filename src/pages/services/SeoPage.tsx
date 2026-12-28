import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { PageMeta } from '../../components/PageMeta';
import { SeoAuditChecklist } from '../../components/SeoAuditChecklist';

const DISCOVERY_STEPS = [
  { num: '01', title: 'Search Query', desc: 'A prospect articulates a concrete problem, service need, or comparison question.' },
  { num: '02', title: 'Search Engine', desc: 'Crawlers evaluate site speed, semantic structure, schema, and topical authority.' },
  { num: '03', title: 'Ranking', desc: 'Clean, intent-matched pages earn durable visibility for commercial search terms.' },
  { num: '04', title: 'Organic Traffic', desc: 'Qualified visitors arrive consistently without paying per click.' },
  { num: '05', title: 'Enquiry', desc: 'Clear conversion paths turn search discovery into real business conversations.' },
];

const SEO_MODULES = [
  { key: 'technical', label: 'Technical SEO', items: ['Crawl & indexation hygiene', 'Core Web Vitals speed tuning', 'XML sitemap & robots.txt', 'Structured data (JSON-LD)'] },
  { key: 'onpage', label: 'On-Page SEO', items: ['Search-intent page structure', 'Unique title & meta descriptions', 'Semantic heading hierarchy', 'Contextual internal linking'] },
  { key: 'offpage', label: 'Off-Page & Local', items: ['Authority & citation audits', 'Local business profile accuracy', 'Digital PR readiness', 'Brand mention consistency'] },
  { key: 'content', label: 'Keyword & Content', items: ['Commercial keyword clustering', 'Topic hub roadmaps', 'Website audit remediation', 'Organic tracking & reporting'] },
];

const SAMPLE_CURVE = [
  { month: 'M1', visibility: 100 },
  { month: 'M2', visibility: 122 },
  { month: 'M3', visibility: 158 },
  { month: 'M4', visibility: 210 },
  { month: 'M5', visibility: 274 },
  { month: 'M6', visibility: 350 },
];

export function SeoPage() {
  const [moduleKey, setModuleKey] = useState('technical');
  const activeMod = SEO_MODULES.find((m) => m.key === moduleKey) || SEO_MODULES[0];

  return (
    <>
      <PageMeta
        title="SEO — The Discovery Lab"
        description="Make your brand impossible to ignore with technical SEO, keyword strategy, on-page optimization, local SEO, and organic growth tracking."
      />

      <section className="relative overflow-hidden bg-[#05070D] pt-32 pb-20 lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-50" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-medium text-[#D9A52A]">SEO · The Discovery Lab</p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.04] font-extrabold text-white">
            Make your brand impossible to ignore.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B2C0D4] sm:text-lg">
            Technical precision, commercial keyword architecture, and enduring search authority
            structured to compound organic visibility over time.
          </p>
          <div className="mt-9">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1266F1] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0f58d4]"
            >
              <span>Unlock Your Organic Growth</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Search Discovery Flow */}
      <section className="border-t border-white/10 bg-[#07152E] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-medium text-[#D9A52A]">Search Discovery Architecture</p>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            How compounding visibility actually works.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {DISCOVERY_STEPS.map((step) => (
              <div key={step.num} className="rounded-xl border border-white/10 bg-[#05070D] p-6">
                <p className="font-mono text-xs text-[#D9A52A]">{step.num}</p>
                <h3 className="font-display mt-3 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#B2C0D4]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Audit Lab + Compounding Curve */}
      <section className="bg-[#05070D] py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#32A9FF]">Interactive Audit Explorer</p>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-white">
              Four layers of SEO readiness.
            </h2>

            <div className="mt-6 flex flex-wrap gap-1.5 rounded-xl bg-[#07152E] p-1.5">
              {SEO_MODULES.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setModuleKey(m.key)}
                  className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    m.key === moduleKey ? 'bg-[#1266F1] text-white' : 'text-[#B2C0D4] hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#07152E]/70 p-7">
              <h3 className="font-display text-2xl font-bold text-white">{activeMod.label}</h3>
              <ul className="mt-5 space-y-3 text-sm text-white/90">
                {activeMod.items.map((item) => (
                  <li key={item} className="border-b border-white/10 pb-2.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#07152E]/60 p-7 sm:p-8 lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#D9A52A]">
                Illustrative Model · Not Actual Client Results
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold text-white">
                Indexed Visibility Curve (Modelled Index)
              </h3>
              <p className="mt-2 text-xs text-[#B2C0D4]">
                Conceptual curve showing how technical fixes and content clusters compound over
                time compared to static publishing.
              </p>
            </div>
            <div className="mt-6 h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={SAMPLE_CURVE}>
                  <CartesianGrid stroke="rgba(255,255,255,0.07)" vertical={false} />
                  <XAxis dataKey="month" stroke="#B2C0D4" fontSize={12} tickLine={false} />
                  <YAxis stroke="#B2C0D4" fontSize={12} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#05070D',
                      border: '1px solid rgba(255,255,255,0.14)',
                      borderRadius: '10px',
                      color: '#FFFFFF',
                      fontSize: '12px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="visibility"
                    name="Modelled Index"
                    stroke="#D9A52A"
                    strokeWidth={3}
                    dot={{ fill: '#1266F1', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <SeoAuditChecklist />
    </>
  );
}
