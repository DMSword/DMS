import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../../components/PageMeta';

const MATRIX_STAGES = [
  {
    id: 'awareness',
    stage: 'Awareness',
    title: 'Spark curiosity in cold segments',
    audience: 'Broad interest, lookalike seeds & problem-aware cohorts',
    formats: 'Short-form Reels, crisp static hooks & thumb-stopping video openers',
    objective: 'Introduce the core problem and brand perspective clearly within the first 3 seconds.',
    metric: 'Thumbstop rate & outbound CTR',
  },
  {
    id: 'consideration',
    stage: 'Consideration',
    title: 'Deepen trust with warm explorers',
    audience: 'Video viewers (50%+), social engagers & site visitors',
    formats: 'Carousel breakdowns, demonstration walkthroughs & FAQ proof cards',
    objective: 'Answer practical objections and show how the approach works in clear steps.',
    metric: 'Landing page engagement & lead starts',
  },
  {
    id: 'conversion',
    stage: 'Conversion',
    title: 'Invite high-intent action',
    audience: 'Pricing/service visitors, form abandoners & high-value prospects',
    formats: 'Direct offer creative, lead-generation forms & focused retargeting',
    objective: 'Make the next step frictionless with clear message match and fast mobile flows.',
    metric: 'Qualified leads, CPA & ROAS',
  },
];

const SEGMENTS = [
  { name: 'Facebook Advertising', detail: 'Full-funnel reach and lead campaigns built for diverse buyer demographics.' },
  { name: 'Instagram Advertising', detail: 'Native Reels, Stories, and feed creative crafted for visual engagement.' },
  { name: 'Lead Generation', detail: 'Balanced native lead forms and dedicated landing pages prioritizing quality.' },
  { name: 'Creative Testing', detail: 'Systematic hook, format, and copy tests to isolate scalable winners.' },
  { name: 'Audience Targeting', detail: 'Clean broad, lookalike, and custom audience structures without overlap.' },
  { name: 'Retargeting', detail: 'Sequenced reminders aligned to specific site or video interaction depth.' },
  { name: 'Campaign Optimization', detail: 'Pacing, placement, and fatigue checks keeping efficiency stable.' },
  { name: 'Performance Reporting', detail: 'Clear visibility connecting ad creative performance to real enquiries.' },
];

export function MetaAdsPage() {
  const [activeId, setActiveId] = useState('awareness');
  const active = MATRIX_STAGES.find((s) => s.id === activeId) || MATRIX_STAGES[0];

  return (
    <>
      <PageMeta
        title="Meta Ads — The Audience Matrix"
        description="Reach the right people and create lasting impact across Facebook and Instagram with structured creative testing and audience architecture."
      />

      <section className="bg-[#05070D] pt-32 pb-20 lg:pt-36 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-medium text-[#D9A52A]">Meta Ads · The Audience Matrix</p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.04] font-extrabold text-white">
            Reach the right people. Create the right impact.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B2C0D4] sm:text-lg">
            Where sharp creative strategy meets disciplined audience sequencing across Facebook and
            Instagram.
          </p>
          <div className="mt-9">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1266F1] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0f58d4]"
            >
              <span>Build Your Audience Engine</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Audience Matrix */}
      <section className="border-y border-white/10 bg-[#07152E] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#D9A52A]">Interactive Journey</p>
              <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Awareness → Consideration → Conversion
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#05070D] p-1.5 w-fit">
              {MATRIX_STAGES.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveId(stage.id)}
                  className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    stage.id === activeId ? 'bg-[#1266F1] text-white' : 'text-[#B2C0D4] hover:text-white'
                  }`}
                >
                  {stage.stage}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Orbital SVG Network Diagram */}
            <div className="flex items-center justify-center rounded-2xl border border-white/10 bg-[#05070D] p-8 lg:col-span-5">
              <svg viewBox="0 0 320 260" className="h-64 w-full" aria-label="Audience matrix diagram">
                <circle
                  cx="160"
                  cy="130"
                  r="102"
                  fill="none"
                  stroke={activeId === 'awareness' ? '#1266F1' : 'rgba(141,187,255,0.22)'}
                  strokeWidth={activeId === 'awareness' ? 2.5 : 1}
                  strokeDasharray="6 6"
                />
                <circle
                  cx="160"
                  cy="130"
                  r="66"
                  fill="none"
                  stroke={activeId === 'consideration' ? '#D9A52A' : 'rgba(229,167,25,0.22)'}
                  strokeWidth={activeId === 'consideration' ? 2.5 : 1}
                />
                <circle
                  cx="160"
                  cy="130"
                  r="30"
                  fill={activeId === 'conversion' ? '#1266F1' : 'rgba(18,102,241,0.22)'}
                  stroke="#32A9FF"
                  strokeWidth="1.5"
                />
                <text x="160" y="134" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
                  CORE
                </text>
                <text x="160" y="22" textAnchor="middle" fill="#32A9FF" fontSize="10">
                  AWARENESS
                </text>
                <text x="160" y="58" textAnchor="middle" fill="#D9A52A" fontSize="10">
                  CONSIDERATION
                </text>
                <circle cx="84" cy="64" r="5" fill="#1266F1" />
                <circle cx="242" cy="84" r="4" fill="#D9A52A" />
                <circle cx="236" cy="186" r="5" fill="#32A9FF" />
                <circle cx="92" cy="192" r="4" fill="#D9A52A" />
                <circle cx="160" cy="232" r="4" fill="#1266F1" />
              </svg>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#05070D] p-8 sm:p-10 lg:col-span-7">
              <div>
                <p className="font-mono text-xs text-[#D9A52A]">{active.stage} Layer</p>
                <h3 className="font-display mt-3 text-3xl font-extrabold text-white">
                  {active.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#B2C0D4]">{active.objective}</p>

                <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2 text-sm">
                  <div>
                    <dt className="text-xs text-[#32A9FF]">Target Segments</dt>
                    <dd className="mt-1.5 text-white">{active.audience}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#32A9FF]">Creative Formats</dt>
                    <dd className="mt-1.5 text-white">{active.formats}</dd>
                  </div>
                </dl>
              </div>
              <div className="mt-8 border-t border-white/10 pt-5 text-xs text-[#D9A52A]">
                Primary decision signal: {active.metric}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-white py-24 text-[#07152E]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-semibold text-[#1266F1]">Core Capabilities</p>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-[#07152E] sm:text-4xl">
            Built for testing speed and audience clarity.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {SEGMENTS.map((seg, i) => (
              <div key={seg.name} className="border-t border-[#07152E]/15 pt-5">
                <span className="font-mono text-xs text-[#1266F1]">0{i + 1}</span>
                <h3 className="font-display mt-2 text-lg font-bold text-[#07152E]">{seg.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{seg.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1266F1] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#0f58d4]"
            >
              <span>Build Your Audience Engine</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
