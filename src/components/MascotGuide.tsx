import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, MessageSquare, X } from 'lucide-react';
import { OfficialMascot } from './OfficialMascot';

interface GuideTip {
  title: string;
  tip: string;
  ctaLabel: string;
  ctaTo: string;
}

const GUIDE_BY_PATH: Record<string, GuideTip> = {
  '/': {
    title: 'Welcome to The Swordverse',
    tip: 'Not sure which channel fits first? Take our 3-click Service Finder Quiz below.',
    ctaLabel: 'Open Service Finder',
    ctaTo: '/#service-finder',
  },
  '/services': {
    title: 'Guide · The Arsenal',
    tip: 'Filter by Acquisition, Organic, Creative, or Engineering—or let the quiz recommend your top 3.',
    ctaLabel: 'Start Finder Quiz',
    ctaTo: '/services#service-finder',
  },
  '/services/performance-marketing': {
    title: 'Guide · The War Room',
    tip: 'Plug your monthly budget and CPC into the ROAS calculator to model unit economics before launching.',
    ctaLabel: 'Open ROAS Calculator',
    ctaTo: '/services/performance-marketing#roas-calculator',
  },
  '/services/seo': {
    title: 'Guide · The Discovery Lab',
    tip: 'Run the 12-item SEO Readiness Self-Audit to surface your highest-leverage fixes in under a minute.',
    ctaLabel: 'Run SEO Self-Audit',
    ctaTo: '/services/seo#seo-audit',
  },
  '/services/website-development': {
    title: 'Guide · Digital Architecture',
    tip: 'Toggle between Wireframe Blueprint and Polished Website to see how structure drives conversion.',
    ctaLabel: 'Plan Your Website',
    ctaTo: '/contact',
  },
  '/services/branding': {
    title: 'Guide · Identity Forge',
    tip: 'Step through Concept, Construction, Color System, and Guidelines to inspect how a seal scales.',
    ctaLabel: 'Discuss Branding',
    ctaTo: '/contact',
  },
  '/portfolio': {
    title: 'Guide · Hall of Victories',
    tip: 'Every blueprint opens into a detailed Mission Report with sample charts and strategic learnings.',
    ctaLabel: 'Start a Project',
    ctaTo: '/contact',
  },
  '/contact': {
    title: 'Guide · Mission Control',
    tip: 'Inquiries save securely to our database so our team can review and respond in the Admin Inbox.',
    ctaLabel: 'Explore Services First',
    ctaTo: '/services',
  },
};

export function MascotGuide() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const guide = GUIDE_BY_PATH[pathname];

  // Close drawer gracefully on route change so it never obscures fresh page intros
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
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end">
      {open && (
        <div
          role="region"
          aria-label="Mascot guide tip"
          className="mb-3 w-[min(300px,calc(100vw-2rem))] rounded-2xl border border-white/15 bg-[#07152E] p-4 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="text-xs font-semibold text-[#D9A52A]">{guide.title}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close mascot guide"
              className="cursor-pointer rounded-md p-0.5 text-[#98A6BD] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#E2E8F0]">{guide.tip}</p>
          <div className="mt-3.5">
            {isHashLink ? (
              <button
                type="button"
                onClick={handleAction}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#32A9FF] hover:text-white"
              >
                <span>{guide.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <Link
                to={guide.ctaTo}
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#32A9FF] hover:text-white"
              >
                <span>{guide.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Hide mascot guide tip' : 'Show mascot guide tip'}
        className="flex h-12 cursor-pointer items-center gap-2 rounded-full border border-[#D9A52A]/50 bg-[#05070D]/95 pl-1.5 pr-3.5 text-xs font-semibold text-white shadow-xl transition-colors hover:border-[#D9A52A]"
      >
        <OfficialMascot variant="navMark" className="h-8 w-8" alt="" />
        <span className="hidden sm:inline whitespace-nowrap">Guide</span>
        <MessageSquare className="h-3.5 w-3.5 text-[#D9A52A] sm:hidden" aria-hidden="true" />
      </button>
    </div>
  );
}
