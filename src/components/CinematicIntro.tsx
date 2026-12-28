import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { OfficialMascot } from './OfficialMascot';
import { SITE_CONFIG } from '../data/siteData';

const INTRO_KEY = 'dms_swordverse_intro_seen_v2';

type AwakeningPhase = 'void' | 'line' | 'sword' | 'universe' | 'reveal' | 'exit';

export function CinematicIntro({ onComplete }: { onComplete: () => void }) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<AwakeningPhase>(prefersReduced ? 'reveal' : 'void');

  useEffect(() => {
    if (prefersReduced) {
      setPhase('reveal');
      return;
    }

    const timers = [
      window.setTimeout(() => setPhase('line'), 220),
      window.setTimeout(() => setPhase('sword'), 880),
      window.setTimeout(() => setPhase('universe'), 1550),
      window.setTimeout(() => setPhase('reveal'), 2200),
    ];

    return () => timers.forEach(clearTimeout);
  }, [prefersReduced]);

  const handleEnter = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setPhase('exit');
    window.setTimeout(onComplete, prefersReduced ? 120 : 520);
  };

  const isUniverseLit = phase === 'universe' || phase === 'reveal';
  const isRevealed = phase === 'reveal';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'exit' ? 0 : 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden bg-[#05070D] ${
        phase === 'exit' ? 'pointer-events-none' : ''
      }`}
      role="dialog"
      aria-label="The Awakening — Enter The Swordverse"
    >
      {/* Background atmospheric mascot reveal */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{
          opacity: isUniverseLit ? (isRevealed ? 0.42 : 0.24) : 0,
          scale: isRevealed ? 1 : 1.06,
        }}
        transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={SITE_CONFIG.images.heroMascot}
          alt=""
          className="h-full w-full object-cover object-[70%_35%]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,7,13,0.35)_0%,rgba(5,7,13,0.88)_65%,#05070D_100%)]" />
      </motion.div>

      {/* Deep electric-blue ignition pulse */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{
          opacity: isUniverseLit ? 0.75 : phase === 'sword' ? 0.38 : 0,
          scale: isUniverseLit ? 1.2 : 0.8,
        }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(18,102,241,0.45)_0%,rgba(50,169,255,0.16)_38%,transparent_72%)] blur-2xl"
      />

      {/* Razor-thin electric-blue line transforming into vertical sword beam */}
      <AnimatePresence>
        {phase !== 'void' && !isRevealed && (
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, rotate: 0, opacity: 0 }}
            animate={
              phase === 'line'
                ? { scaleX: 1, rotate: 0, opacity: 1 }
                : phase === 'sword'
                  ? { scaleX: 0.75, rotate: 90, opacity: 1 }
                  : { scaleX: 1.6, rotate: 90, opacity: 0 }
            }
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-[2px] w-[min(78vw,680px)] origin-center bg-gradient-to-r from-transparent via-[#32A9FF] to-transparent shadow-[0_0_28px_rgba(50,169,255,0.95),0_0_6px_#FFFFFF]"
          />
        )}
      </AnimatePresence>

      {/* Hairline gold orbital frame */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{
          opacity: isUniverseLit ? 0.45 : 0,
          scale: isRevealed ? 1 : 0.9,
        }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute h-[min(78vw,560px)] w-[min(78vw,560px)] rounded-full border border-[#D9A52A]/35"
      />

      {/* Subtle architectural skip button */}
      <button
        type="button"
        onClick={handleEnter}
        className="font-mono-tech absolute top-6 right-6 z-20 cursor-pointer border-b border-white/25 pb-1 text-[11px] text-[#B2C0D4] uppercase transition-colors hover:border-[#D9A52A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#32A9FF]"
      >
        Skip Intro
      </button>

      {/* Phase counter top-left */}
      <div className="font-mono-tech absolute top-6 left-6 z-20 text-[11px] text-[#B2C0D4]/80 uppercase">
        The Awakening · 2.0
      </div>

      {/* Main revealed brand emblem & CTA */}
      <div className="relative z-10 flex max-w-3xl flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.82, y: 18 }}
          animate={
            isRevealed
              ? { opacity: 1, scale: 1, y: 0 }
              : isUniverseLit
                ? { opacity: 0.65, scale: 0.95, y: 8 }
                : { opacity: 0, scale: 0.82, y: 18 }
          }
          transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 h-32 w-32 sm:h-40 sm:w-40"
        >
          <OfficialMascot variant="navMark" animated={isRevealed} className="h-full w-full" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isRevealed ? 1 : 0, y: isRevealed ? 0 : 10 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="font-mono-tech text-[11px] text-[#D9A52A] uppercase"
        >
          {SITE_CONFIG.projectName}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isRevealed ? 1 : 0, y: isRevealed ? 0 : 20 }}
          transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="font-experimental mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Digital Marketing <span className="sv-energy-text">Sword</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: isRevealed ? 1 : 0, y: isRevealed ? 0 : 14 }}
          transition={{ duration: 0.65, delay: 0.28 }}
          className="font-mono-tech mt-4 text-xs text-[#32A9FF] uppercase sm:text-sm"
        >
          {SITE_CONFIG.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: isRevealed ? 1 : 0, y: isRevealed ? 0 : 16 }}
          transition={{ duration: 0.65, delay: 0.4 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={handleEnter}
            className="blade-sweep group inline-flex cursor-pointer items-center gap-3 border border-[#32A9FF]/70 bg-[#1266F1] px-8 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#0f58d4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9A52A]"
          >
            <span>Enter The Swordverse</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </motion.div>
      </div>

      {/* Bottom hairline progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/10"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{
            scaleX:
              phase === 'void'
                ? 0.08
                : phase === 'line'
                  ? 0.3
                  : phase === 'sword'
                    ? 0.56
                    : phase === 'universe'
                      ? 0.82
                      : 1,
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="h-full origin-left bg-gradient-to-r from-[#1266F1] via-[#32A9FF] to-[#D9A52A]"
        />
      </div>
    </motion.div>
  );
}

export function shouldShowIntro(): boolean {
  try {
    return !sessionStorage.getItem(INTRO_KEY);
  } catch {
    return false;
  }
}
