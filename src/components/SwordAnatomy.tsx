import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { SwordverseScene } from './SwordverseScene';
import { KineticText } from './KineticText';

const CALLOUTS = [
  {
    code: '01',
    zone: 'THE TIP',
    title: 'SIGNAL CAPTURE',
    copy: 'High-intent search, paid precision, and scroll-stopping hooks that pierce buyer awareness first.',
    side: 'left' as const,
    top: '18%',
  },
  {
    code: '02',
    zone: 'THE EDGE',
    title: 'CREATIVE DIRECTION',
    copy: 'Unmistakable visual systems, kinetic storytelling, and copy crafted so your brand never blends into noise.',
    side: 'right' as const,
    top: '34%',
  },
  {
    code: '03',
    zone: 'THE CORE',
    title: 'CONVERSION ARCHITECTURE',
    copy: 'Fast responsive platforms and message-matched landing flows engineered to turn clicks into real pipeline.',
    side: 'left' as const,
    top: '60%',
  },
  {
    code: '04',
    zone: 'THE GUARD',
    title: 'COMPOUNDING SCALE',
    copy: 'Attribution clarity, weekly pruning, and organic authority protecting every dollar as growth accelerates.',
    side: 'right' as const,
    top: '76%',
  },
];

export function SwordAnatomy() {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const ringRotate = useTransform(scrollYProgress, [0, 1], [-24, 38]);
  const swordGlowScale = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0.85, 1.15, 0.9]);
  const lineDraw = useTransform(scrollYProgress, [0.18, 0.65], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-y border-white/10 bg-[#05070D] py-28 lg:py-36"
    >
      {/* Subtle architectural concentric background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          style={prefersReduced ? undefined : { rotate: ringRotate }}
          className="h-[min(92vw,720px)] w-[min(92vw,720px)] rounded-full border border-dashed border-[#32A9FF]/18"
        />
        <motion.div
          style={prefersReduced ? undefined : { scale: swordGlowScale }}
          className="absolute h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(18,102,241,0.28)_0%,rgba(217,165,42,0.08)_44%,transparent_72%)] blur-2xl"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        <div className="text-center">
          <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
            Interactive Artifact · Drag &amp; Tilt With Cursor
          </p>
          <KineticText
            as="h2"
            text="THE ANATOMY OF PRECISION."
            highlightWords={['PRECISION.']}
            highlightClassName="sv-energy-text"
            className="font-experimental mt-4 text-[clamp(2.2rem,5vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.02em] text-white"
          />
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#B2C0D4] sm:text-base">
            Every discipline inside The Swordverse locks together like forged steel—zero wasted
            motion between attention, persuasion, and revenue.
          </p>
        </div>

        {/* Center 3D Energy Sword surrounded by telemetry callouts */}
        <div className="relative mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:min-h-[620px]">
          {/* Left Callouts */}
          <div className="space-y-8 lg:col-span-3 lg:space-y-24">
            {CALLOUTS.filter((c) => c.side === 'left').map((item) => (
              <motion.div
                key={item.code}
                initial={prefersReduced ? false : { opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative border-t border-white/15 pt-4 lg:text-right"
              >
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#D9A52A] uppercase">
                  {item.code} · {item.zone}
                </p>
                <h3 className="font-display mt-2 text-lg font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#B2C0D4]">{item.copy}</p>
                <motion.span
                  aria-hidden="true"
                  style={prefersReduced ? undefined : { scaleX: lineDraw }}
                  className="hidden lg:block absolute top-0 -right-12 h-[1px] w-12 origin-right bg-gradient-to-l from-[#32A9FF] to-transparent"
                />
              </motion.div>
            ))}
          </div>

          {/* Interactive 3D Procedural Sword Stage */}
          <div
            data-cursor="TILT"
            className="relative mx-auto h-[420px] w-full max-w-[540px] lg:col-span-6 lg:h-[620px]"
          >
            <SwordverseScene intensity="hero" interactive />
            {/* Precision crosshair corners */}
            <div aria-hidden="true" className="pointer-events-none absolute top-4 left-4 h-5 w-5 border-t border-l border-[#32A9FF]/50" />
            <div aria-hidden="true" className="pointer-events-none absolute top-4 right-4 h-5 w-5 border-t border-r border-[#32A9FF]/50" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b border-l border-[#D9A52A]/50" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 border-b border-r border-[#D9A52A]/50" />
            <p className="font-mono-tech pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-[11px] text-[#B2C0D4]/80 uppercase whitespace-nowrap">
              Real-Time WebGL · Move Pointer to Inspect
            </p>
          </div>

          {/* Right Callouts */}
          <div className="space-y-8 lg:col-span-3 lg:space-y-24">
            {CALLOUTS.filter((c) => c.side === 'right').map((item) => (
              <motion.div
                key={item.code}
                initial={prefersReduced ? false : { opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative border-t border-white/15 pt-4 text-left"
              >
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#32A9FF] uppercase">
                  {item.code} · {item.zone}
                </p>
                <h3 className="font-display mt-2 text-lg font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#B2C0D4]">{item.copy}</p>
                <motion.span
                  aria-hidden="true"
                  style={prefersReduced ? undefined : { scaleX: lineDraw }}
                  className="hidden lg:block absolute top-0 -left-12 h-[1px] w-12 origin-left bg-gradient-to-r from-[#D9A52A] to-transparent"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
