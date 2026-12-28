import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { PageMeta } from '../../components/PageMeta';

const INTENT_SCENARIOS = [
  {
    id: 'commercial',
    query: 'enterprise bookkeeping firm near me',
    intent: 'High Commercial Intent',
    adTitle: 'Dedicated Bookkeeping & Advisory | Request a Discovery Call',
    adCopy: 'Structured monthly close, tax readiness, and executive reporting tailored for growing companies.',
    format: 'Google Search Ads + Call Extensions',
    landingGoal: 'Focused consultation form with service qualifier',
    outcome: 'Qualified business enquiry logged with keyword attribution',
  },
  {
    id: 'comparison',
    query: 'best commercial solar installer quote',
    intent: 'Comparison / Evaluation',
    adTitle: 'Commercial Solar Engineering & ROI Assessment',
    adCopy: 'Review system sizing, utility offset timelines, and turnkey installation schedules.',
    format: 'Search Ads + YouTube Explainer Remarketing',
    landingGoal: 'Interactive site-assessment request page',
    outcome: 'Engineering quote request routed to sales pipeline',
  },
  {
    id: 'retargeting',
    query: 'returning product page visitor',
    intent: 'Warm Consideration',
    adTitle: 'Still Comparing Options? See Full Specifications & FAQs',
    adCopy: 'Return to review delivery timelines, warranty coverage, and configuration options.',
    format: 'Display & Shopping Remarketing',
    landingGoal: 'Direct return to product configuration & checkout',
    outcome: 'Recovered high-intent conversion',
  },
];

const CHANNELS = [
  { title: 'Google Search Ads', desc: 'Capture active demand with tightly grouped intent clusters and disciplined negative keywords.' },
  { title: 'Display Advertising', desc: 'Expand reach across relevant publisher placements with controlled frequency and clean creative.' },
  { title: 'YouTube Advertising', desc: 'Combine visual storytelling with intent-based audiences across in-stream and discovery placements.' },
  { title: 'Shopping Ads', desc: 'Optimize merchant feeds, titles, and product grouping where e-commerce catalogs apply.' },
  { title: 'Remarketing', desc: 'Re-engage warm visitors with tailored follow-up messaging aligned to prior page visits.' },
  { title: 'Keyword Research', desc: 'Separate commercial intent from research noise before committing daily media budgets.' },
  { title: 'Campaign Structure', desc: 'Clean naming conventions and ad-group separation for transparent bid control.' },
  { title: 'Conversion Tracking', desc: 'Verified form, call, and purchase events aligned cleanly inside Google Ads and GA4.' },
  { title: 'Optimization & Reporting', desc: 'Regular search-term pruning, bid tuning, and plain-language executive summaries.' },
];

export function GoogleAdsPage() {
  const [scenarioId, setScenarioId] = useState(INTENT_SCENARIOS[0].id);
  const scenario = INTENT_SCENARIOS.find((s) => s.id === scenarioId) || INTENT_SCENARIOS[0];

  return (
    <>
      <PageMeta
        title="Google Ads — The Targeting Engine"
        description="Be visible when it matters most with precision Google Search, Display, YouTube, Shopping, and remarketing campaigns."
      />

      <section className="relative overflow-hidden bg-[#05070D] pt-32 pb-20 lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-55" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-medium text-[#D9A52A]">Google Ads · The Targeting Engine</p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.04] font-extrabold text-white">
            Be visible when it matters most.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#98A6BD] sm:text-lg">
            Precision search intelligence engineered to turn high-intent queries into relevant
            advertisements, focused landing experiences, and qualified enquiries.
          </p>
          <div className="mt-9">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1266F1] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0f58d4]"
            >
              <span>Launch Your Google Ads Strategy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Search-to-Enquiry Simulator */}
      <section className="border-t border-white/10 bg-[#07152E] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#D9A52A]">Interactive Targeting Flow</p>
              <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Trace how a search becomes an enquiry.
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#05070D] p-1.5 w-fit">
              {INTENT_SCENARIOS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScenarioId(item.id)}
                  className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    item.id === scenarioId ? 'bg-[#D9A52A] text-[#05070D]' : 'text-[#98A6BD] hover:text-white'
                  }`}
                >
                  {item.intent}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Step 1: Search Bar */}
            <div className="rounded-2xl border border-white/10 bg-[#05070D] p-7 lg:col-span-5">
              <p className="font-mono text-xs text-[#32A9FF]">01. Search Query Signal</p>
              <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#1266F1]/50 bg-[#07152E] px-4 py-3.5">
                <Search className="h-4 w-4 text-[#D9A52A] shrink-0" aria-hidden="true" />
                <span className="text-sm font-medium text-white truncate">{scenario.query}</span>
              </div>
              <p className="mt-6 text-xs text-[#98A6BD]">Matched Format</p>
              <p className="font-display mt-1 text-lg font-bold text-white">{scenario.format}</p>
            </div>

            {/* Step 2: Ad Preview */}
            <div className="rounded-2xl border border-white/10 bg-white p-7 text-[#07152E] lg:col-span-7">
              <p className="font-mono text-xs text-[#1266F1]">02. Relevant Ad &amp; Message Match (Sample)</p>
              <div className="mt-5 rounded-xl border border-[#07152E]/10 bg-[#F4F7FB] p-5">
                <p className="text-xs text-[#475569]">Sponsored · digitalmarketingsword.com (sample preview)</p>
                <p className="mt-1.5 text-lg font-bold text-[#1266F1]">{scenario.adTitle}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">{scenario.adCopy}</p>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#07152E]/10 pt-5 sm:grid-cols-2 text-sm">
                <div>
                  <p className="text-xs font-semibold text-[#1266F1]">03. Landing Page Goal</p>
                  <p className="mt-1 text-[#334155]">{scenario.landingGoal}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#D9A52A]">04. Measured Outcome</p>
                  <p className="mt-1 text-[#334155]">{scenario.outcome}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="bg-[#05070D] py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-medium text-[#D9A52A]">Google Ads Capabilities</p>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            Every placement built for precision.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {CHANNELS.map((ch, idx) => (
              <div key={ch.title} className="border-t border-white/15 pt-5">
                <span className="font-mono text-xs text-[#32A9FF]">0{idx + 1}</span>
                <h3 className="font-display mt-2 text-xl font-bold text-white">{ch.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#98A6BD]">{ch.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1266F1] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#0f58d4]"
            >
              <span>Launch Your Google Ads Strategy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
