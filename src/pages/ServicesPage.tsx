import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SERVICES, SITE_CONFIG } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { KineticText } from '../components/KineticText';
import { ServiceFinderQuiz } from '../components/ServiceFinderQuiz';
import { TiltFrame } from '../components/TiltFrame';

export function ServicesPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = SERVICES[activeIdx] ?? SERVICES[0];

  const getVisual = (category: string) => {
    if (category === 'Creative') return SITE_CONFIG.images.creativeStudio;
    if (category === 'Engineering') return SITE_CONFIG.images.digitalArch;
    if (category === 'Organic') return SITE_CONFIG.images.growthSculpture;
    return SITE_CONFIG.images.commandRoom;
  };

  return (
    <div className="bg-[#05070D] text-white overflow-x-clip">
      <PageMeta
        title="The Arsenal — Services | Digital Marketing Sword"
        description="Explore all 8 digital marketing worlds: Performance Marketing, Google Ads, Meta Ads, SEO, Social Media, Content, Web Development, and Branding."
        path="/services"
      />

      {/* Opening Header */}
      <section className="relative overflow-hidden bg-[#05070D] pt-32 pb-16 lg:pt-36 lg:pb-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-arch-grid opacity-35" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
            The Arsenal · 08 Specialized Worlds
          </p>
          <KineticText
            as="h1"
            immediate
            text="EVERY WEAPON BUILT FOR MEASURABLE GROWTH."
            highlightWords={['MEASURABLE', 'GROWTH.']}
            highlightClassName="sv-energy-text"
            className="font-experimental mt-4 max-w-5xl text-[clamp(2.4rem,5.4vw,4.9rem)] font-extrabold leading-[0.98] tracking-[-0.02em] text-white"
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B2C0D4]">
            Each discipline operates as its own dedicated environment inside The Swordverse—and
            plugs seamlessly into a unified acquisition and brand system.
          </p>
        </div>
      </section>

      {/* Interactive Split Capability Explorer (No generic card grid!) */}
      <section className="border-t border-white/12 bg-[#07152E]/50 py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Interactive Index List */}
            <div className="lg:col-span-6 border-t border-white/12">
              {SERVICES.map((svc, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <Link
                    key={svc.id}
                    to={svc.path}
                    data-cursor="ENTER"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    className={`group flex items-center justify-between gap-4 border-b py-5 transition-all ${
                      isSelected
                        ? 'border-[#32A9FF] bg-[#05070D]/60 px-4'
                        : 'border-white/12 hover:border-white/35 hover:px-2'
                    }`}
                  >
                    <div className="flex items-baseline gap-5 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#D9A52A]' : 'text-[#B2C0D4]'
                        }`}
                      >
                        {svc.index}
                      </span>
                      <div className="min-w-0">
                        <h2
                          className={`font-display text-xl font-bold truncate sm:text-2xl ${
                            isSelected ? 'text-white' : 'text-white/70 group-hover:text-white'
                          }`}
                        >
                          {svc.name}
                        </h2>
                        <p className="font-mono-tech mt-0.5 text-[11px] text-[#32A9FF] uppercase">
                          {svc.worldName} · {svc.category}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 ${
                        isSelected ? 'text-[#D9A52A]' : 'text-white/30 group-hover:text-white'
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>

            {/* Sticky Editorial Spotlight */}
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <TiltFrame maxTilt={4}>
                <div className="border border-white/14 bg-[#05070D] shadow-[0_28px_72px_rgba(0,0,0,0.6)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={getVisual(active.category)}
                        alt={active.worldName}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-[#05070D]/30 to-transparent" />
                      <span className="font-mono-tech absolute bottom-4 left-5 text-[11px] text-[#D9A52A] uppercase">
                        {active.index} · {active.worldName}
                      </span>
                    </div>

                    <div className="p-7 sm:p-9">
                      <h3 className="font-experimental text-2xl font-extrabold text-white sm:text-3xl">
                        {active.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#B2C0D4]">
                        {active.description}
                      </p>

                      <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                        <div>
                          <p className="font-mono-tech text-[11px] text-[#32A9FF] uppercase">
                            Key Deliverables
                          </p>
                          <ul className="mt-3 space-y-2 text-xs text-white/85">
                            {active.deliverables.map((d) => (
                              <li key={d} className="border-b border-white/6 pb-1.5">{d}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
                            Process Flow
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2 text-xs font-mono text-[#B2C0D4]">
                            {active.processSteps.map((step, i) => (
                              <span key={step}>
                                {step}
                                {i < active.processSteps.length - 1 ? ' →' : ''}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <Link
                        to={active.path}
                        className="blade-sweep mt-8 inline-flex items-center gap-2 border border-[#32A9FF]/70 bg-[#1266F1] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#0f58d4]"
                      >
                        <span>Enter {active.worldName}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
                </div>
              </TiltFrame>
            </div>
          </div>
        </div>
      </section>

      {/* Guided Service Finder Quiz */}
      <ServiceFinderQuiz />
    </div>
  );
}
