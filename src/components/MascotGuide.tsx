import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { OfficialMascot } from './OfficialMascot';

interface GuideTip {
  code: string;
  title: string;
  tip: string;
  ctaLabel: string;
  ctaTo: string;
}

const GUIDE_BY_PATH: Record<string, GuideTip> = {
  '/': {
    code: 'COORD 01',
    title: 'Welcome to The Swordverse',
    tip: 'Scroll smoothly through all nine scenes—or jump straight to the 3-click Service Finder Quiz.',
    ctaLabel: 'Open Service Finder',
    ctaTo: '/#service-finder',
  },
  '/services': {
    code: 'COORD 02',
    title: 'The Arsenal',
    tip: 'Hover any capability row to preview its environment, or let the quiz match your top 3 worlds.',
    ctaLabel: 'Start Finder Quiz',
    ctaTo: '/services#service-finder',
  },
  '/services/performance-marketing': {
    code: 'COORD 03',
    title: 'The War Room',
    tip: 'Plug your monthly budget and CPC into the ROAS simulator to model unit economics first.',
    ctaLabel: 'Open ROAS Simulator',
    ctaTo: '/services/performance-marketing#roas-calculator',
  },
  '/services/seo': {
    code: 'COORD 04',
    title: 'The Discovery Lab',
    tip: 'Run the 12-item SEO Readiness Self-Audit to surface your highest-leverage fixes in 60 seconds.',
    ctaLabel: 'Run SEO Self-Audit',
    ctaTo: '/services/seo#seo-audit',
  },
  '/services/website-development': {
    code: 'COORD 05',
    title: 'Digital Architecture',
    tip: 'Toggle between Wireframe Blueprint and Polished Website to see how structure drives conversion.',
    ctaLabel: 'Plan Your Website',
    ctaTo: '/contact',
  },
  '/services/branding': {
    code: 'COORD 06',
    title: 'Identity Forge',
    tip: 'Step through Concept, Construction, Color System, and Guidelines to inspect how a seal scales.',
    ctaLabel: 'Discuss Branding',
    ctaTo: '/contact',
  },
  '/portfolio': {
    code: 'COORD 07',
    title: 'Hall of Victories',
    tip: 'Every blueprint opens into a detailed Mission Report with sample charts and strategic learnings.',
    ctaLabel: 'Start a Project',
    ctaTo: '/contact',
  },
  '/contact': {
    code: 'COORD 08',
    title: 'Mission Control',
    tip: 'Briefs save securely to our database so our strategists can review and respond promptly.',
    ctaLabel: 'Explore Services First',
    ctaTo: '/services',
  },
};

export function MascotGuide() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const guide = GUIDE_BY_PATH[pathname];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (!guide || pathname === '/admin') return null;

  const isHashLink = guide.ctaTo.includes('#');

  const handleAction = () => {
    setOpen(false);
    if (isHashLink) {
      const hash = guide.ctaTo.split('#')[1];
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="region"
            aria-label="Mascot guide tip"
            className="mb-3 w-[min(320px,calc(100vw-2.5rem))] border border-[#32A9FF]/35 bg-[#05070D]/95 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            <div className="mb-3 h-[1px] w-full bg-gradient-to-r from-[#32A9FF] via-[#D9A52A] to-transparent" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#32A9FF] uppercase">
                  {guide.code}
                </p>
                <p className="font-display mt-1 text-sm font-bold text-[#D9A52A]">
                  {guide.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close mascot guide"
                className="cursor-pointer p-1 text-[#B2C0D4] transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-white/85">{guide.tip}</p>
            <div className="mt-4 border-t border-white/10 pt-3">
              {isHashLink ? (
                <button
                  type="button"
                  onClick={handleAction}
                  className="font-mono-tech inline-flex cursor-pointer items-center gap-2 text-[11px] text-white uppercase transition-colors hover:text-[#D9A52A]"
                >
                  <span>{guide.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#32A9FF]" aria-hidden="true" />
                </button>
              ) : (
                <Link
                  to={guide.ctaTo}
                  onClick={() => setOpen(false)}
                  className="font-mono-tech inline-flex items-center gap-2 text-[11px] text-white uppercase transition-colors hover:text-[#D9A52A]"
                >
                  <span>{guide.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#32A9FF]" aria-hidden="true" />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Hide mascot guide tip' : 'Show mascot guide tip'}
        data-cursor="GUIDE"
        className="blade-sweep group flex h-12 cursor-pointer items-center gap-2.5 border border-[#D9A52A]/55 bg-[#05070D]/92 pl-2 pr-4 text-xs font-semibold text-white shadow-[0_14px_34px_rgba(0,0,0,0.6)] backdrop-blur-md transition-colors hover:border-[#32A9FF]"
      >
        <OfficialMascot variant="navMark" className="h-8 w-8" alt="" />
        <span className="font-mono-tech text-[11px] tracking-[0.16em] text-white uppercase group-hover:text-[#D9A52A]">
          Guide
        </span>
      </button>
    </div>
  );
}
