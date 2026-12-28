import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STAGES, SITE_CONFIG } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { KineticText } from '../components/KineticText';
import { MagneticButton } from '../components/MagneticButton';

export function ProcessPage() {
  return (
    <div className="bg-[#05070D] text-white overflow-x-clip">
      <PageMeta
        title="The Growth Engine — Our Process | Digital Marketing Sword"
        description="Discover the six-stage Growth Engine: Discover, Strategize, Create, Execute, Optimize, and Scale."
        path="/process"
      />

      <section className="relative overflow-hidden bg-[#05070D] pt-32 pb-20 lg:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={SITE_CONFIG.images.growthSculpture}
            alt=""
            className="h-full w-full object-cover opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#05070D]/80 via-[#05070D]/88 to-[#05070D]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <p className="font-mono-tech text-[11px] text-[#32A9FF] uppercase">
            The Growth Engine · 06-Stage Protocol
          </p>
          <KineticText
            as="h1"
            immediate
            text="A DISCIPLINED SYSTEM FROM AUDIT TO SCALE."
            highlightWords={['AUDIT', 'SCALE.']}
            highlightClassName="sv-energy-text"
            className="font-experimental mt-4 max-w-4xl text-[clamp(2.4rem,5.4vw,4.9rem)] font-extrabold leading-[0.98] tracking-[-0.02em] text-white"
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B2C0D4]">
            Every engagement runs on clear diagnostic milestones, transparent tracking, and
            disciplined optimization loops.
          </p>
        </div>
      </section>

      <section className="border-t border-white/12 bg-[#07152E]/40 py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="divide-y divide-white/12 border-y border-white/12">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.number}
                className="grid grid-cols-1 gap-6 py-12 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-2">
                  <span className="font-mono text-sm text-[#D9A52A] tabular-nums">
                    STAGE {stage.number}
                  </span>
                </div>

                <div className="lg:col-span-4">
                  <h2 className="font-experimental text-3xl font-extrabold text-white sm:text-4xl">
                    {stage.title}
                  </h2>
                  <p className="font-mono-tech mt-2 text-[11px] text-[#32A9FF] uppercase">
                    {stage.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <p className="text-base leading-relaxed text-white/85">{stage.description}</p>
                  <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                    <div>
                      <p className="font-mono-tech text-[11px] text-[#B2C0D4] uppercase">Focus</p>
                      <ul className="mt-2 space-y-1 text-xs text-white/80">
                        {stage.focus.map((f) => (
                          <li key={f}>· {f}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">Outcome</p>
                      <p className="mt-2 text-xs font-semibold text-white">{stage.outcome}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
            <p className="text-sm text-[#B2C0D4]">
              Ready to run Stage 01 (Discover) on your business?
            </p>
            <MagneticButton>
              <Link
                to="/contact"
                className="blade-sweep inline-flex items-center gap-3 border border-[#32A9FF]/70 bg-[#1266F1] px-8 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#0f58d4]"
              >
                <span>Start Discovery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
