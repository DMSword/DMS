import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { CASE_STUDIES, SERVICES, SITE_CONFIG, UNIVERSE_WORLDS } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { SwordverseScene } from '../components/SwordverseScene';
import { MagneticButton } from '../components/MagneticButton';
import { KineticText } from '../components/KineticText';
import { ServiceFinderQuiz } from '../components/ServiceFinderQuiz';

const ENGINE_STAGES = [
  {
    code: '01',
    name: 'DISCOVER',
    headline: 'Audit every signal before moving budget.',
    detail: 'Deep diagnostic across channels, site friction, analytics integrity, and buyer intent to isolate true leverage.',
    output: 'Diagnostic Brief & Baseline KPI Map',
  },
  {
    code: '02',
    name: 'STRATEGIZE',
    headline: 'Architect the unfair advantage.',
    detail: 'Channel prioritization, positioning angles, offer sequencing, and conversion tracking designed as one system.',
    output: '90-Day Growth Architecture',
  },
  {
    code: '03',
    name: 'EXECUTE',
    headline: 'Launch sharp creative and fast platforms.',
    detail: 'Distinctive ad assets, editorial content, technical SEO updates, and responsive landing pages built with discipline.',
    output: 'Active Acquisition & Brand Assets',
  },
  {
    code: '04',
    name: 'OPTIMIZE',
    headline: 'Cut waste early and double down on signal.',
    detail: 'Weekly pruning across search queries, creative hooks, bids, and page drop-offs driven by real inquiry quality.',
    output: 'Compounding Efficiency Gains',
  },
  {
    code: '05',
    name: 'SCALE',
    headline: 'Expand what already proves profitable.',
    detail: 'Methodical expansion into new segments, keyword clusters, creative formats, and markets on verified unit economics.',
    output: 'Repeatable Growth Engine',
  },
];

const ARSENAL_FILTERS = ['All', 'Acquisition', 'Organic', 'Creative', 'Engineering'] as const;

export function HomePage() {
  const prefersReduced = useReducedMotion();
  const [activeWorldIdx, setActiveWorldIdx] = useState(0);
  const [activeEngineIdx, setActiveEngineIdx] = useState(0);
  const [arsenalFilter, setArsenalFilter] = useState<(typeof ARSENAL_FILTERS)[number]>('All');
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const heroImageScale = useTransform(heroScroll, [0, 1], [1, 1.07]);
  const heroTextY = useTransform(heroScroll, [0, 1], ['0%', '18%']);

  const handleHeroPointer = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const activeWorld = UNIVERSE_WORLDS[activeWorldIdx] ?? UNIVERSE_WORLDS[0];
  const filteredServices =
    arsenalFilter === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === arsenalFilter);

  return (
    <div className="bg-[#05070D] text-white overflow-x-clip">
      <PageMeta
        title="Digital Marketing Sword — SWORDVERSE 2.0 | Strategy, Growth, Results"
        description="Enter The Swordverse. Digital Marketing Sword blends sharp strategy, cinematic creative direction, and performance marketing to build measurable growth."
        path="/"
      />

      {/* ================================================================
          SCENE 1 & 2 — THE SWORD AWAKENS (FULL-SCREEN CINEMATIC HERO)
          ================================================================ */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointer}
        className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#05070D] pt-24 pb-16"
      >
        {/* Full-bleed mascot hero photography with scroll parallax & pointer depth */}
        <motion.div
          style={prefersReduced ? undefined : { y: heroImageY, scale: heroImageScale }}
          className="pointer-events-none absolute inset-0"
        >
          <motion.img
            src={SITE_CONFIG.images.heroMascot}
            alt="Digital Marketing Sword 3D mascot wielding a glowing electric-blue sword"
            animate={
              prefersReduced
                ? undefined
                : { x: pointer.x * -18, y: pointer.y * -12 }
            }
            transition={{ type: 'spring', stiffness: 70, damping: 24 }}
            className="h-full w-full object-cover object-[72%_32%] sm:object-[68%_center]"
          />
          {/* Cinematic directional lighting scrim preserving wide left readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070D] via-[#05070D]/82 to-[#05070D]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-transparent to-[#05070D]/55" />
        </motion.div>

        {/* Ambient WebGL Orbital Rings layered seamlessly on right hemisphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] opacity-55 lg:block"
        >
          <SwordverseScene intensity="hero" ambientOnly interactive />
        </div>

        {/* Hero Typography & CTAs */}
        <motion.div
          style={prefersReduced ? undefined : { y: heroTextY }}
          className="relative z-10 mx-auto w-full max-w-[1400px] px-6 sm:px-8 lg:px-12"
        >
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-mono-tech text-[11px] text-[#D9A52A] uppercase sm:text-xs"
            >
              Swordverse 2.0 · {SITE_CONFIG.tagline}
            </motion.p>

            <KineticText
              as="h1"
              immediate
              delay={0.14}
              stagger={0.055}
              text="WE DON'T FOLLOW THE DIGITAL WORLD. WE SHAPE IT."
              highlightWords={['SHAPE', 'IT.']}
              highlightClassName="sv-energy-text"
              className="font-experimental mt-5 text-[clamp(2.45rem,6vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-white"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-xl text-base leading-relaxed text-[#98A6BD] sm:text-lg"
            >
              An elite creative and performance marketing universe uniting intelligent strategy,
              precision paid media, compounding SEO, and bespoke digital architecture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <MagneticButton strength={0.24}>
                <a
                  href="#the-universe"
                  className="blade-sweep group inline-flex items-center gap-3 border border-[#32A9FF]/70 bg-[#1266F1] px-8 py-4 text-xs font-semibold tracking-[0.15em] text-white uppercase transition-colors hover:bg-[#0f58d4]"
                >
                  <span>Explore The Universe</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.2}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 border border-white/25 bg-[#05070D]/55 px-7 py-4 text-xs font-semibold tracking-[0.15em] text-white uppercase backdrop-blur-sm transition-colors hover:border-[#D9A52A] hover:text-[#D9A52A]"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MagneticButton>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <a
          href="#the-universe"
          aria-label="Scroll to The Universe"
          className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#98A6BD] transition-colors hover:text-white"
        >
          <span className="font-mono-tech text-[10px] uppercase">Scroll</span>
          <div className="relative h-10 w-[1px] overflow-hidden bg-white/15">
            <div className="animate-scroll-drop absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-transparent via-[#32A9FF] to-[#D9A52A]" />
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-[#32A9FF]" aria-hidden="true" />
        </a>
      </section>

      {/* Kinetic Capability Signal Marquee */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-white/12 bg-[#07152E] py-4"
      >
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
          {[...Array(2)].map((_, repeat) => (
            <div key={repeat} className="flex items-center gap-12">
              {UNIVERSE_WORLDS.map((w) => (
                <span
                  key={`${repeat}-${w.index}`}
                  className="font-mono-tech flex items-center gap-4 text-xs text-white/85 uppercase"
                >
                  <span className="text-[#D9A52A]">{w.index}</span>
                  <span>{w.title}</span>
                  <span className="h-1 w-1 rounded-full bg-[#32A9FF]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ================================================================
          SCENE 3 — THE UNIVERSE (6 IMMERSIVE DESTINATIONS, NO CARD GRID)
          ================================================================ */}
      <section
        id="the-universe"
        className="relative overflow-hidden bg-[#05070D] py-24 lg:py-32"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={SITE_CONFIG.images.energyUniverse}
            alt=""
            className="h-full w-full object-cover opacity-18"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#05070D] via-[#05070D]/80 to-[#05070D]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-tech text-[11px] text-[#32A9FF] uppercase">
                Scene 03 · The Universe
              </p>
              <KineticText
                as="h2"
                text="SIX DESTINATIONS. ONE PRECISION ENGINE."
                highlightWords={['PRECISION', 'ENGINE.']}
                highlightClassName="text-[#D9A52A]"
                className="font-experimental mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
              />
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#98A6BD]">
              Hover or select any coordinate inside The Swordverse to preview the discipline built
              to turn market attention into measurable growth.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left full-width hairline destination index */}
            <div className="lg:col-span-6 border-t border-white/12">
              {UNIVERSE_WORLDS.map((world, idx) => {
                const isActive = idx === activeWorldIdx;
                return (
                  <Link
                    key={world.index}
                    to={world.path}
                    onMouseEnter={() => setActiveWorldIdx(idx)}
                    onFocus={() => setActiveWorldIdx(idx)}
                    className={`group flex items-center justify-between gap-6 border-b py-6 transition-all duration-300 ${
                      isActive
                        ? 'border-[#32A9FF] pl-3'
                        : 'border-white/12 hover:border-white/40 hover:pl-2'
                    }`}
                  >
                    <div className="flex items-baseline gap-5 min-w-0">
                      <span
                        className="font-mono text-xs tabular-nums transition-colors"
                        style={{ color: isActive ? world.accent : '#98A6BD' }}
                      >
                        {world.index}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`font-display text-2xl font-bold tracking-tight transition-colors sm:text-3xl ${
                            isActive ? 'text-white' : 'text-white/65 group-hover:text-white'
                          }`}
                        >
                          {world.title}
                        </h3>
                        <p className="mt-1 font-mono-tech text-[10px] text-[#98A6BD] uppercase">
                          {world.world}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                        isActive
                          ? 'translate-x-0.5 -translate-y-0.5 text-[#D9A52A]'
                          : 'text-white/35 group-hover:text-white'
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>

            {/* Right dynamic destination stage viewport */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/14 bg-[#07152E]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWorld.index}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="relative h-full w-full"
                  >
                    <img
                      src={activeWorld.image}
                      alt={activeWorld.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-[#05070D]/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                      <p
                        className="font-mono-tech text-[11px] uppercase"
                        style={{ color: activeWorld.accent }}
                      >
                        Destination {activeWorld.index} · {activeWorld.world}
                      </p>
                      <h4 className="font-experimental mt-2 text-2xl font-bold text-white sm:text-3xl">
                        {activeWorld.title}
                      </h4>
                      <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/85">
                        {activeWorld.description}
                      </p>
                      <Link
                        to={activeWorld.path}
                        className="mt-5 inline-flex items-center gap-2 border-b border-[#D9A52A] pb-1 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:text-[#D9A52A]"
                      >
                        <span>Enter World</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SCENE 4 — THE PHILOSOPHY (CRISP WHITE LIGHTING ENVIRONMENT)
          ================================================================ */}
      <section className="relative bg-[#FFFFFF] py-24 text-[#05070D] lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono-tech text-[11px] font-bold text-[#1266F1] uppercase">
                Scene 04 · The Philosophy
              </p>
              <KineticText
                as="h2"
                text="CUT THROUGH THE NOISE."
                highlightWords={['NOISE.']}
                highlightClassName="text-[#1266F1]"
                className="font-experimental mt-4 text-[clamp(2.5rem,5.5vw,4.8rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#05070D]"
              />
              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#3B4861]">
                Most brands shout louder inside the same template. We remove distraction, align
                creative craft with commercial intent, and engineer digital systems built to win
                attention and keep it.
              </p>

              {/* Animated sword blade divider */}
              <div className="my-9 h-[2px] w-full overflow-hidden bg-[#07152E]/10">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#05070D] via-[#1266F1] to-[#D9A52A]"
                />
              </div>

              <div className="space-y-6">
                {[
                  {
                    word: 'STRATEGY.',
                    num: '01',
                    line: 'Clear positioning and commercial diagnostics before spending a single dollar.',
                  },
                  {
                    word: 'CREATIVITY.',
                    num: '02',
                    line: 'Distinctive art direction, copy, and visual worlds people actually remember.',
                  },
                  {
                    word: 'RESULTS.',
                    num: '03',
                    line: 'Transparent unit economics focused on qualified inquiries, pipeline, and momentum.',
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.word}
                    className="grid grid-cols-12 items-baseline gap-4 border-b border-[#07152E]/12 pb-5"
                  >
                    <span className="col-span-2 font-mono text-xs text-[#1266F1] tabular-nums">
                      {pillar.num}
                    </span>
                    <div className="col-span-10">
                      <p className="font-experimental text-2xl font-extrabold tracking-tight text-[#05070D] sm:text-3xl">
                        {pillar.word}
                      </p>
                      <p className="mt-1.5 text-sm text-[#3B4861]">{pillar.line}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden bg-[#05070D]">
                <img
                  src={SITE_CONFIG.images.growthSculpture}
                  alt="Abstract sapphire blue glass prisms and brushed champagne gold geometric sculpture"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#05070D]/45 via-transparent to-transparent" />
                <div className="flex items-center justify-between border-t border-white/10 bg-[#05070D] px-6 py-4 text-white">
                  <span className="font-mono-tech text-[10px] text-[#D9A52A] uppercase">
                    Principle
                  </span>
                  <span className="text-xs text-[#98A6BD]">
                    Clarity over clutter · Discipline over hype
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SCENE 5 — THE ARSENAL (INTERACTIVE CAPABILITY LEDGER)
          ================================================================ */}
      <section className="relative bg-[#05070D] py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
                Scene 05 · The Arsenal
              </p>
              <h2 className="font-experimental mt-3 text-3xl font-extrabold text-white sm:text-5xl">
                Eight Disciplines. Zero Generic Playbooks.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {ARSENAL_FILTERS.map((cat) => {
                const active = cat === arsenalFilter;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setArsenalFilter(cat)}
                    className={`cursor-pointer border px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                      active
                        ? 'border-[#32A9FF] bg-[#1266F1] text-white'
                        : 'border-white/15 bg-transparent text-[#98A6BD] hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-white/10 border-b border-white/10">
            {filteredServices.map((service) => (
              <Link
                key={service.id}
                to={service.path}
                className="group grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-[#07152E]/45 sm:px-4 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-1 font-mono text-xs text-[#32A9FF] tabular-nums">
                  {service.index}
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-[#32A9FF] sm:text-2xl">
                    {service.name}
                  </h3>
                  <p className="font-mono-tech mt-1 text-[10px] text-[#D9A52A]/85 uppercase">
                    {service.worldName}
                  </p>
                </div>
                <p className="md:col-span-5 text-sm leading-relaxed text-[#98A6BD]">
                  {service.summary}
                </p>
                <div className="md:col-span-2 flex items-center md:justify-end gap-2 text-xs font-semibold tracking-wider text-white uppercase">
                  <span className="group-hover:text-[#D9A52A] transition-colors">Enter</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#32A9FF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D9A52A]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SCENE 6 — THE GROWTH ENGINE (ANIMATED CONNECTED PIPELINE)
          ================================================================ */}
      <section className="relative overflow-hidden bg-[#07152E] py-24 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(18,102,241,0.38)_0%,transparent_60%)]"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-white/14 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-tech text-[11px] text-[#32A9FF] uppercase">
                Scene 06 · The Growth Engine
              </p>
              <KineticText
                as="h2"
                text="DISCOVER. STRATEGIZE. EXECUTE. OPTIMIZE. SCALE."
                highlightWords={['SCALE.']}
                highlightClassName="text-[#D9A52A]"
                className="font-experimental mt-3 text-3xl font-extrabold leading-[1.06] text-white sm:text-5xl"
              />
            </div>
            <Link
              to="/process"
              className="inline-flex w-fit items-center gap-2 border-b border-[#D9A52A] pb-1 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:text-[#D9A52A]"
            >
              <span>Full Growth Protocol</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Connected animated SVG energy line across desktop */}
          <div className="relative mt-14">
            <svg
              aria-hidden="true"
              className="pointer-events-none hidden lg:block w-full h-10 -mb-6"
              viewBox="0 0 1200 40"
              preserveAspectRatio="none"
            >
              <line x1="60" y1="20" x2="1140" y2="20" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
              <line
                x1="60"
                y1="20"
                x2="1140"
                y2="20"
                stroke="#32A9FF"
                strokeWidth="2"
                className="animate-stream-flow"
              />
            </svg>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ENGINE_STAGES.map((stage, idx) => {
                const active = idx === activeEngineIdx;
                return (
                  <button
                    key={stage.code}
                    type="button"
                    onClick={() => setActiveEngineIdx(idx)}
                    onMouseEnter={() => setActiveEngineIdx(idx)}
                    className={`group cursor-pointer border-t-2 p-5 text-left transition-all duration-300 ${
                      active
                        ? 'border-[#D9A52A] bg-[#05070D]/90'
                        : 'border-white/15 bg-[#05070D]/40 hover:border-[#32A9FF] hover:bg-[#05070D]/70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#32A9FF] tabular-nums">
                        {stage.code}
                      </span>
                      <span
                        className={`h-2 w-2 transition-colors ${
                          active ? 'bg-[#D9A52A]' : 'bg-white/25 group-hover:bg-[#32A9FF]'
                        }`}
                      />
                    </div>
                    <p className="font-experimental mt-4 text-xl font-bold tracking-tight text-white">
                      {stage.name}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#98A6BD]">
                      {stage.headline}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active stage editorial detail strip */}
            <AnimatePresence mode="wait">
              <motion.div
                key={ENGINE_STAGES[activeEngineIdx].code}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="mt-8 grid grid-cols-1 gap-6 border border-white/14 bg-[#05070D] p-7 sm:p-9 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-2">
                  <span className="font-mono-tech text-xs text-[#D9A52A] uppercase">
                    Stage {ENGINE_STAGES[activeEngineIdx].code}
                  </span>
                  <p className="font-experimental mt-1 text-2xl font-extrabold text-white">
                    {ENGINE_STAGES[activeEngineIdx].name}
                  </p>
                </div>
                <p className="lg:col-span-6 text-sm leading-relaxed text-white/85 sm:text-base">
                  {ENGINE_STAGES[activeEngineIdx].detail}
                </p>
                <div className="lg:col-span-4 border-t border-white/10 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                  <p className="font-mono-tech text-[10px] text-[#32A9FF] uppercase">
                    Key Deliverable
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {ENGINE_STAGES[activeEngineIdx].output}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Guided Service Finder Quiz (preserved interactive conversion tool) */}
      <ServiceFinderQuiz />

      {/* ================================================================
          SCENE 7 — HALL OF VICTORIES (CINEMATIC PROJECT SHOWCASES)
          ================================================================ */}
      <section className="relative bg-[#05070D] py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
                Scene 07 · Hall of Victories
              </p>
              <h2 className="font-experimental mt-3 text-3xl font-extrabold text-white sm:text-5xl">
                Blueprints Built to Win.
              </h2>
              <p className="mt-3 max-w-xl text-sm text-[#98A6BD]">
                Illustrative demonstration case studies showing how Digital Marketing Sword
                architects strategy, creative, and measurement—never fabricated client results.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex w-fit items-center gap-2 border-b border-[#32A9FF] pb-1 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:text-[#32A9FF]"
            >
              <span>View All Blueprints</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14 space-y-20">
            {CASE_STUDIES.slice(0, 3).map((study, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={study.slug}
                  className="grid grid-cols-1 gap-8 border-b border-white/10 pb-16 lg:grid-cols-12 lg:items-center lg:gap-12"
                >
                  <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                    <Link
                      to={`/portfolio/${study.slug}`}
                      className="group relative block overflow-hidden border border-white/12 bg-[#07152E]"
                    >
                      <img
                        src={study.image}
                        alt={study.title}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/70 via-transparent to-transparent" />
                      <span className="font-mono-tech absolute top-4 left-4 bg-[#05070D]/80 px-3 py-1.5 text-[10px] text-[#D9A52A] uppercase backdrop-blur-sm">
                        {study.projectLabel} · Demo Blueprint
                      </span>
                    </Link>
                  </div>

                  <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
                    <p className="font-mono-tech text-[11px] text-[#32A9FF] uppercase">
                      {study.category} · {study.industry}
                    </p>
                    <h3 className="font-experimental mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">
                      {study.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#98A6BD]">
                      {study.objective}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                      {study.sampleMetrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <p className="font-mono text-2xl font-bold tabular-nums text-white">
                            {m.value}
                          </p>
                          <p className="mt-1 text-[11px] text-[#98A6BD]">{m.label}</p>
                        </div>
                      ))}
                    </div>

                    <Link
                      to={`/portfolio/${study.slug}`}
                      className="mt-8 inline-flex items-center gap-2 border-b border-white/30 pb-1 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:border-[#D9A52A] hover:text-[#D9A52A]"
                    >
                      <span>Open Mission Report</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SCENE 8 — THE FINAL MISSION (MASCOT RAISING GLOWING SWORD)
          ================================================================ */}
      <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#05070D] py-24 lg:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={SITE_CONFIG.images.mascotVictory}
            alt=""
            className="h-full w-full object-cover object-center opacity-42"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,7,13,0.32)_0%,rgba(5,7,13,0.88)_65%,#05070D_100%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase sm:text-xs">
            Scene 08 · The Final Mission
          </p>
          <KineticText
            as="h2"
            text="YOUR NEXT MOVE STARTS HERE."
            highlightWords={['STARTS', 'HERE.']}
            highlightClassName="sv-energy-text"
            className="font-experimental mt-5 text-[clamp(2.4rem,6vw,5.2rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-white"
          />
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/80">
            Tell us the bottleneck, ambition, or launch horizon. We will reply with a focused
            diagnostic direction—no fluff, no filler deck.
          </p>

          <div className="mt-10 flex justify-center">
            <MagneticButton strength={0.28}>
              <Link
                to="/contact"
                className="blade-sweep group inline-flex items-center gap-3 border border-[#D9A52A]/80 bg-[#1266F1] px-9 py-4.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#0f58d4]"
              >
                <span>Let&apos;s Build Something Extraordinary</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
