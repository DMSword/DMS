import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { KineticText } from '../components/KineticText';

const CATEGORIES = [
  'All',
  'Performance Marketing',
  'SEO',
  'Branding',
  'Website Development',
] as const;

export function PortfolioPage() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');

  const items =
    filter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === filter);

  return (
    <div className="bg-[#05070D] text-white overflow-x-clip">
      <PageMeta
        title="Hall of Victories — Portfolio | Digital Marketing Sword"
        description="Illustrative demonstration blueprints showcasing Digital Marketing Sword's approach across Performance Marketing, SEO, Branding, and Web Development."
        path="/portfolio"
      />

      <section className="relative bg-[#05070D] pt-32 pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
            Hall of Victories · Demonstration Blueprints
          </p>
          <KineticText
            as="h1"
            immediate
            text="STRATEGIC BLUEPRINTS. HONEST METHODOLOGY."
            highlightWords={['HONEST', 'METHODOLOGY.']}
            highlightClassName="sv-energy-text"
            className="font-experimental mt-4 max-w-4xl text-[clamp(2.4rem,5.4vw,4.9rem)] font-extrabold leading-[0.98] tracking-[-0.02em] text-white"
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B2C0D4]">
            Every project below is clearly marked as an illustrative demonstration scenario showing
            our strategic structure, execution plans, and reporting models—never fabricated client
            claims.
          </p>

          <div className="mt-10 flex flex-wrap gap-2 border-t border-white/12 pt-8">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`cursor-pointer border px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    active
                      ? 'border-[#32A9FF] bg-[#1266F1] text-white'
                      : 'border-white/15 text-[#B2C0D4] hover:border-white/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-white/12 bg-[#07152E]/35 py-20 lg:py-24">
        <div className="mx-auto max-w-[1400px] space-y-20 px-6 sm:px-8 lg:px-12">
          {items.map((study, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={study.slug}
                className="grid grid-cols-1 gap-10 border-b border-white/12 pb-16 lg:grid-cols-12 lg:items-center"
              >
                <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                  <Link
                    to={`/portfolio/${study.slug}`}
                    data-cursor="VIEW"
                    className="group relative block overflow-hidden border border-white/14 bg-[#05070D]"
                  >
                    <img
                      src={study.image}
                      alt={study.title}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="font-mono-tech absolute top-4 left-4 bg-[#05070D]/85 px-3 py-1.5 text-[11px] text-[#D9A52A] uppercase backdrop-blur-sm">
                      {study.projectLabel} · Demo
                    </span>
                  </Link>
                </div>

                <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
                  <p className="font-mono-tech text-[11px] text-[#32A9FF] uppercase">
                    {study.category} · {study.industry}
                  </p>
                  <h2 className="font-experimental mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">
                    {study.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#B2C0D4]">
                    {study.objective}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5">
                    {study.sampleMetrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-mono text-xl font-bold tabular-nums text-white">
                          {m.value}
                        </p>
                        <p className="text-[11px] text-[#B2C0D4]">{m.label}</p>
                      </div>
                    ))}
                  </div>
                  <Link
                    to={`/portfolio/${study.slug}`}
                    className="mt-8 inline-flex items-center gap-2 border-b border-[#D9A52A] pb-1 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:text-[#D9A52A]"
                  >
                    <span>Open Mission Report</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
