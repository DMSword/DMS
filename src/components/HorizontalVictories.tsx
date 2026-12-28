import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { CASE_STUDIES } from '../data/siteData';
import { KineticText } from './KineticText';

export function HorizontalVictories() {
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Glide smoothly across 4 oversized cinema plates on desktop
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-66%']);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.12, 1]);

  return (
    <section className="relative bg-[#05070D]">
      {/* Desktop Pinned Horizontal Gallery */}
      <div
        ref={trackRef}
        className={`relative hidden lg:block ${prefersReduced ? 'py-24' : 'h-[320vh]'}`}
      >
        <div className={prefersReduced ? '' : 'sticky top-0 flex h-screen flex-col justify-between overflow-hidden pt-24 pb-10'}>
          {/* Header Row */}
          <div className="mx-auto flex w-full max-w-[1400px] items-end justify-between px-12">
            <div>
              <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
                Scene 08 · Hall of Victories
              </p>
              <KineticText
                as="h2"
                text="BLUEPRINTS BUILT TO WIN."
                highlightWords={['WIN.']}
                highlightClassName="sv-energy-text"
                className="font-experimental mt-2 text-4xl font-extrabold text-white xl:text-5xl"
              />
            </div>

            <div className="flex items-center gap-6">
              <p className="max-w-xs text-right text-xs leading-relaxed text-[#B2C0D4]">
                Illustrative demonstration blueprints—transparent strategy, never fabricated client
                results.
              </p>
              <Link
                to="/portfolio"
                data-cursor="INDEX"
                className="inline-flex items-center gap-2 border border-white/20 px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:border-[#D9A52A] hover:text-[#D9A52A]"
              >
                <span>All Reports</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Horizontal Sliding Cinema Track */}
          <div className="relative my-auto w-full overflow-hidden pl-12">
            <motion.div
              style={prefersReduced ? undefined : { x }}
              className="flex gap-10 w-[max-content] pr-20 will-change-transform"
            >
              {CASE_STUDIES.map((study, idx) => (
                <article
                  key={study.slug}
                  data-cursor="VIEW"
                  className="group relative flex w-[68vw] max-w-[900px] shrink-0 overflow-hidden border border-white/14 bg-[#07152E]/50"
                >
                  <Link
                    to={`/portfolio/${study.slug}`}
                    className="grid w-full grid-cols-12 items-stretch"
                  >
                    <div className="relative col-span-7 overflow-hidden bg-[#05070D]">
                      <img
                        src={study.image}
                        alt={study.title}
                        className="h-[440px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#05070D]/60" />
                      <span className="font-mono absolute top-5 left-5 bg-[#05070D]/85 px-3 py-1.5 text-[11px] tracking-[0.16em] text-[#D9A52A] uppercase backdrop-blur-sm">
                        0{idx + 1} / 0{CASE_STUDIES.length} · DEMO
                      </span>
                    </div>

                    <div className="col-span-5 flex flex-col justify-between bg-[#05070D] p-9">
                      <div>
                        <p className="font-mono-tech text-[11px] text-[#32A9FF] uppercase">
                          {study.category}
                        </p>
                        <h3 className="font-experimental mt-3 text-2xl font-bold leading-snug text-white transition-colors group-hover:text-[#32A9FF]">
                          {study.title}
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed text-[#B2C0D4]">
                          {study.objective}
                        </p>
                      </div>

                      <div>
                        <div className="grid grid-cols-2 gap-4 border-t border-white/12 pt-5">
                          {study.sampleMetrics.slice(0, 2).map((m) => (
                            <div key={m.label}>
                              <p className="font-mono text-2xl font-bold tabular-nums text-white">
                                {m.value}
                              </p>
                              <p className="mt-1 text-[11px] text-[#B2C0D4] uppercase tracking-wider">
                                {m.label}
                              </p>
                            </div>
                          ))}
                        </div>
                        <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] text-[#D9A52A] uppercase">
                          <span>Open Mission Report</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </motion.div>
          </div>

          {/* Bottom Laser Scroll Progress Rail */}
          <div className="mx-auto w-full max-w-[1400px] px-12">
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#B2C0D4] uppercase mb-2">
              <span>Scroll Vertically to Navigate Gallery</span>
              <span>Demo Blueprints · 01 — 0{CASE_STUDIES.length}</span>
            </div>
            <div className="h-[2px] w-full bg-white/12">
              <motion.div
                style={prefersReduced ? undefined : { scaleX: progressScale }}
                className="h-full origin-left bg-gradient-to-r from-[#1266F1] via-[#32A9FF] to-[#D9A52A]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Snap Horizontal Gallery */}
      <div className="lg:hidden py-20 px-6 sm:px-8">
        <div className="mb-8">
          <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
            Scene 08 · Hall of Victories
          </p>
          <h2 className="font-experimental mt-2 text-3xl font-extrabold text-white">
            Blueprints Built to Win.
          </h2>
          <p className="mt-2 text-xs text-[#B2C0D4]">
            Swipe through illustrative demonstration case studies.
          </p>
        </div>

        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6">
          {CASE_STUDIES.map((study, idx) => (
            <Link
              key={study.slug}
              to={`/portfolio/${study.slug}`}
              className="w-[86vw] max-w-md shrink-0 snap-center border border-white/14 bg-[#07152E]/40"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img src={study.image} alt={study.title} className="h-full w-full object-cover" />
                <span className="font-mono absolute top-3 left-3 bg-[#05070D]/85 px-2.5 py-1 text-[11px] text-[#D9A52A]">
                  0{idx + 1} · DEMO
                </span>
              </div>
              <div className="p-6">
                <p className="font-mono-tech text-[11px] text-[#32A9FF] uppercase">{study.category}</p>
                <h3 className="font-experimental mt-2 text-lg font-bold text-white leading-snug">
                  {study.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] text-[#D9A52A] uppercase">
                  <span>Open Report</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
