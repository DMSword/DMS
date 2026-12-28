import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CONVERSION_FUNNEL, PERFORMANCE_SAMPLE_DATA, SITE_CONFIG } from '../../data/siteData';
import { PageMeta } from '../../components/PageMeta';
import { RoasCalculator } from '../../components/RoasCalculator';

const CAPABILITIES = [
  'Performance Marketing Strategy',
  'Campaign Strategy',
  'Audience Research',
  'Campaign Architecture',
  'Budget Planning',
  'Conversion Tracking',
  'Landing Page Optimization',
  'Performance Measurement',
  'Reporting and Optimization',
];

export function PerformanceMarketingPage() {
  const [range, setRange] = useState<'30d' | '90d'>('30d');
  const [activeFunnelIdx, setActiveFunnelIdx] = useState(0);
  const current = PERFORMANCE_SAMPLE_DATA[range];

  return (
    <>
      <PageMeta
        title="Performance Marketing — The War Room"
        description="Turn every click into an opportunity with structured paid acquisition, attribution tracking, conversion optimization, and accountable reporting."
      />

      {/* Hero with architectural command room backdrop */}
      <section className="relative overflow-hidden bg-[#05070D] pt-32 pb-20 lg:pt-36 lg:pb-28">
        <img
          src={SITE_CONFIG.images.commandRoom}
          alt="Futuristic performance marketing command room interior"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05070D]/80 via-[#05070D]/75 to-[#05070D]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-medium text-[#D9A52A]">Performance Marketing · The War Room</p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.04] font-extrabold text-white">
            Turn every click into an opportunity.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#98A6BD] sm:text-lg">
            A disciplined paid acquisition command center aligning channel spend, conversion
            tracking, landing page clarity, and executive reporting.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1266F1] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0f58d4]"
            >
              <span>Let&rsquo;s Build Your Growth Engine</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#war-room-dashboard"
              className="border-b border-white/25 pb-1 text-sm font-medium text-white hover:border-[#D9A52A]"
            >
              Inspect sample command board
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Metrics Command Board */}
      <section id="war-room-dashboard" className="border-t border-white/10 bg-[#07152E] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#D9A52A]">
                Interactive Visualization · Illustrative Sample Data Only
              </p>
              <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Every core metric tracked in one view.
              </h2>
              <p className="mt-2 max-w-2xl text-xs text-[#98A6BD]">
                All figures below are illustrative demonstration values showing how campaign
                reporting is structured—never actual client performance.
              </p>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl bg-[#05070D] p-1.5 w-fit">
              <button
                type="button"
                onClick={() => setRange('30d')}
                className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  range === '30d' ? 'bg-[#1266F1] text-white' : 'text-[#98A6BD] hover:text-white'
                }`}
              >
                30 Days (Sample)
              </button>
              <button
                type="button"
                onClick={() => setRange('90d')}
                className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  range === '90d' ? 'bg-[#1266F1] text-white' : 'text-[#98A6BD] hover:text-white'
                }`}
              >
                90 Days (Sample)
              </button>
            </div>
          </div>

          {/* 10 Core Metrics */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {current.metrics.map((metric) => (
              <div
                key={metric.key}
                className="rounded-xl border border-white/10 bg-[#05070D] p-5"
              >
                <p className="text-xs text-[#98A6BD]">{metric.label}</p>
                <p className="font-mono mt-2 text-2xl font-medium tabular-nums text-white">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-[11px] text-[#32A9FF]/80">{metric.change}</p>
              </div>
            ))}
          </div>

          {/* Recharts Spend vs Modelled Revenue */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#05070D] p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Spend vs. Modelled Revenue — {current.label}
                </h3>
                <p className="mt-1 text-xs text-[#98A6BD]">
                  Sample visualization illustrating budget pacing against attributed return.
                </p>
              </div>
              <div className="flex items-center gap-5 text-xs text-[#98A6BD]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#1266F1]" /> Modelled Revenue
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#D9A52A]" /> Ad Spend
                </span>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={current.trend} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1266F1" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#1266F1" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D9A52A" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#D9A52A" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="week" stroke="#98A6BD" fontSize={12} tickLine={false} />
                  <YAxis stroke="#98A6BD" fontSize={12} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#07152E',
                      border: '1px solid rgba(255,255,255,0.14)',
                      borderRadius: '10px',
                      color: '#FFFFFF',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    name="Modelled Revenue ($)"
                    stroke="#1266F1"
                    strokeWidth={2.5}
                    fill="url(#revGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="spend"
                    name="Ad Spend ($)"
                    stroke="#D9A52A"
                    strokeWidth={2}
                    fill="url(#spendGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Funnel Visualizer */}
      <section className="bg-[#05070D] py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-medium text-[#D9A52A]">Conversion Funnel Architecture</p>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            From impression to revenue.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              {CONVERSION_FUNNEL.map((step, idx) => {
                const active = idx === activeFunnelIdx;
                return (
                  <button
                    key={step.stage}
                    type="button"
                    onClick={() => setActiveFunnelIdx(idx)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-colors ${
                      active
                        ? 'border-[#1266F1] bg-[#07152E]'
                        : 'border-white/10 bg-[#07152E]/40 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="font-mono text-xs text-[#D9A52A] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-lg font-bold text-white truncate">
                        {step.stage}
                      </span>
                    </div>
                    <div className="hidden sm:block h-2 w-44 rounded-full bg-white/10 overflow-hidden shrink-0">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#1266F1] to-[#D9A52A]"
                        style={{ width: `${step.share}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-white/10 bg-[#07152E] p-8 sm:p-10 lg:col-span-5">
              <p className="font-mono text-xs text-[#32A9FF]">
                Stage 0{activeFunnelIdx + 1} of 06
              </p>
              <h3 className="font-display mt-3 text-3xl font-extrabold text-white">
                {CONVERSION_FUNNEL[activeFunnelIdx].stage}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#98A6BD]">
                {CONVERSION_FUNNEL[activeFunnelIdx].note}. We audit friction before and after this
                exact transition so incremental clicks turn into qualified commercial outcomes.
              </p>
              <div className="mt-8 border-t border-white/10 pt-5 text-xs text-[#D9A52A]">
                Relative funnel progression index (illustrative)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive ROAS & Ad-Budget Calculator */}
      <RoasCalculator />

      {/* 9-Pillar Scope */}
      <section className="bg-[#F4F7FB] py-24 text-[#07152E]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-semibold text-[#1266F1]">Full Scope</p>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-[#07152E] sm:text-4xl">
            How we engineer accountable campaigns.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap, idx) => (
              <div key={cap} className="border-t border-[#07152E]/15 pt-5">
                <span className="font-mono text-xs text-[#1266F1]">0{idx + 1}</span>
                <p className="font-display mt-2 text-xl font-bold text-[#07152E]">{cap}</p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1266F1] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#0f58d4]"
            >
              <span>Let&rsquo;s Build Your Growth Engine</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
