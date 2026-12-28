import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES, SITE_CONFIG } from '../data/siteData';
import { OfficialMascot } from './OfficialMascot';
import { ScrollProgress } from './ScrollProgress';
import { MagneticButton } from './MagneticButton';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const activeService = SERVICES[activeServiceIdx] ?? SERVICES[0];

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap shrink-0 text-[13px] font-medium tracking-[0.04em] transition-colors border-b pb-0.5 ${
      isActive
        ? 'border-[#D9A52A] text-white'
        : 'border-transparent text-[#B2C0D4] hover:text-white hover:border-[#32A9FF]/70'
    }`;

  return (
    <div className="sv-grain min-h-screen bg-[#05070D] text-white flex flex-col">
      <ScrollProgress />

      {/* Minimal Architectural 3-Zone Header */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled || megaOpen
            ? 'bg-[#05070D]/95 backdrop-blur-md border-b border-white/12'
            : 'bg-[#05070D]/72 backdrop-blur-md border-b border-white/6'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1400px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Brand mark */}
          <Link
            to="/"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#32A9FF]"
            aria-label="Digital Marketing Sword Home"
          >
            <OfficialMascot
              variant="navMark"
              className="h-9 w-9 transition-transform duration-300 group-hover:scale-105"
              alt=""
            />
            <span className="font-display text-[15px] font-bold tracking-tight text-white">
              DIGITAL MARKETING <span className="text-[#32A9FF]">SWORD</span>
            </span>
          </Link>

          {/* Zone 2: Primary navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-8"
          >
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              Origin
            </NavLink>

            <div ref={megaRef} className="relative">
              <button
                type="button"
                aria-expanded={megaOpen}
                onClick={() => setMegaOpen((v) => !v)}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 text-[13px] font-medium tracking-[0.04em] border-b pb-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#32A9FF] ${
                  pathname.startsWith('/services') || megaOpen
                    ? 'border-[#D9A52A] text-white'
                    : 'border-transparent text-[#B2C0D4] hover:text-white'
                }`}
              >
                <span>The Arsenal</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    megaOpen ? 'rotate-180 text-[#D9A52A]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="fixed inset-x-0 top-18 z-40 border-b border-white/12 bg-[#05070D]/98 backdrop-blur-xl"
                  >
                    <div className="mx-auto max-w-[1400px] px-8 py-10 lg:px-12">
                      <div className="grid grid-cols-12 gap-10">
                        {/* Left service index */}
                        <div className="col-span-8">
                          <div className="mb-6 flex items-end justify-between border-b border-white/10 pb-4">
                            <div>
                              <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
                                The Arsenal · 08 Disciplines
                              </p>
                              <p className="font-display mt-1 text-2xl font-bold text-white">
                                Select a digital world
                              </p>
                            </div>
                            <Link
                              to="/services"
                              onClick={() => setMegaOpen(false)}
                              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#32A9FF] uppercase hover:text-white whitespace-nowrap shrink-0"
                            >
                              <span>All capabilities</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>

                          <div className="grid grid-cols-2 gap-x-8">
                            {SERVICES.map((service, idx) => (
                              <Link
                                key={service.id}
                                to={service.path}
                                onMouseEnter={() => setActiveServiceIdx(idx)}
                                onFocus={() => setActiveServiceIdx(idx)}
                                onClick={() => setMegaOpen(false)}
                                className={`group flex items-center justify-between border-b py-3.5 transition-colors ${
                                  activeServiceIdx === idx
                                    ? 'border-[#32A9FF]'
                                    : 'border-white/10 hover:border-white/30'
                                }`}
                              >
                                <div className="flex items-baseline gap-4 min-w-0">
                                  <span className="font-mono text-xs text-[#B2C0D4] tabular-nums">
                                    {service.index}
                                  </span>
                                  <span
                                    className={`font-display text-[15px] font-semibold truncate transition-colors ${
                                      activeServiceIdx === idx
                                        ? 'text-white'
                                        : 'text-white/80 group-hover:text-white'
                                    }`}
                                  >
                                    {service.name}
                                  </span>
                                </div>
                                <span className="font-mono text-[11px] text-[#D9A52A]/85 uppercase shrink-0 ml-3">
                                  {service.category}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>

                        {/* Right editorial spotlight */}
                        <div className="col-span-4 flex flex-col justify-between border-l border-white/10 pl-8">
                          <div>
                            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#07152E]">
                              <img
                                src={
                                  activeService.category === 'Creative'
                                    ? SITE_CONFIG.images.creativeStudio
                                    : activeService.category === 'Engineering'
                                      ? SITE_CONFIG.images.digitalArch
                                      : activeService.category === 'Organic'
                                        ? SITE_CONFIG.images.growthSculpture
                                        : SITE_CONFIG.images.commandRoom
                                }
                                alt={activeService.worldName}
                                className="h-full w-full object-cover opacity-85 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/80 via-transparent to-transparent" />
                              <span className="font-mono-tech absolute bottom-3 left-3 text-[11px] text-[#D9A52A] uppercase">
                                {activeService.worldName}
                              </span>
                            </div>
                            <p className="mt-4 text-sm leading-relaxed text-[#B2C0D4]">
                              {activeService.summary}
                            </p>
                          </div>

                          <Link
                            to={activeService.path}
                            onClick={() => setMegaOpen(false)}
                            className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-white uppercase hover:text-[#32A9FF]"
                          >
                            <span>Enter {activeService.worldName}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/portfolio" className={navLinkClass}>
              Victories
            </NavLink>
            <NavLink to="/process" className={navLinkClass}>
              Engine
            </NavLink>
          </nav>

          {/* Zone 3: Single sharp primary action + mobile button */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticButton strength={0.22} className="hidden sm:inline-flex">
              <Link
                to="/contact"
                data-cursor="LAUNCH"
                className="blade-sweep inline-flex items-center justify-center border border-[#32A9FF]/60 bg-[#1266F1] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-[#0f58d4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9A52A]"
              >
                Start a Project
              </Link>
            </MagneticButton>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-white/20 text-white lg:hidden hover:border-[#32A9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32A9FF]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen architectural drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 flex flex-col overflow-y-auto bg-[#05070D] pt-24 pb-12 px-6 lg:hidden"
            role="dialog"
            aria-label="Mobile navigation"
          >
            <nav className="flex flex-col border-t border-white/10">
              {[
                { to: '/', label: 'Home', idx: '01' },
                { to: '/about', label: 'The Origin', idx: '02' },
                { to: '/services', label: 'The Arsenal', idx: '03' },
                { to: '/portfolio', label: 'Hall of Victories', idx: '04' },
                { to: '/process', label: 'Growth Engine', idx: '05' },
                { to: '/contact', label: 'Mission Control', idx: '06' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-baseline justify-between border-b border-white/10 py-4 text-white hover:text-[#32A9FF]"
                >
                  <span className="font-experimental text-2xl font-bold">{item.label}</span>
                  <span className="font-mono text-xs text-[#D9A52A]">{item.idx}</span>
                </Link>
              ))}
            </nav>

            <div className="mt-8">
              <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase mb-3">
                Individual Worlds
              </p>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {SERVICES.map((service) => (
                  <Link
                    key={service.id}
                    to={service.path}
                    className="border-b border-white/8 py-2.5 text-sm text-[#B2C0D4] hover:text-white flex items-center justify-between"
                  >
                    <span>{service.name}</span>
                    <span className="font-mono text-[11px] text-[#32A9FF]">{service.index}</span>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/contact"
              className="mt-10 inline-flex w-full items-center justify-center bg-[#1266F1] px-6 py-4 text-xs font-semibold tracking-[0.16em] text-white uppercase"
            >
              Start a Project
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Cinematic SWORDVERSE 2.0 Footer */}
      <footer className="relative overflow-hidden border-t border-white/12 bg-[#05070D]">
        <div
          aria-hidden="true"
          className="sv-hairline-gradient w-full opacity-90"
        />

        <div className="mx-auto max-w-[1400px] px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
                {SITE_CONFIG.tagline}
              </p>
              <h2 className="font-experimental mt-4 text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl">
                CUT THROUGH THE NOISE.{' '}
                <span className="sv-energy-text">CREATE THE GROWTH.</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#B2C0D4] sm:text-base">
                Strategy, creative direction, and performance marketing working together as one
                disciplined growth system.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <MagneticButton strength={0.2}>
                  <Link
                    to="/contact"
                    data-cursor="LAUNCH"
                    className="blade-sweep inline-flex items-center gap-3 border border-[#32A9FF]/60 bg-[#1266F1] px-8 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#0f58d4]"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </MagneticButton>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 border-b border-white/30 pb-1 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:border-[#D9A52A] hover:text-[#D9A52A]"
                >
                  <span>Explore The Arsenal</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="relative aspect-square w-48 sm:w-56 overflow-hidden border border-white/12 bg-[#05070D]">
                <img
                  src={SITE_CONFIG.images.mascotVictory}
                  alt="Digital Marketing Sword mascot raising glowing blue sword"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,#05070D_100%)] opacity-55"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <OfficialMascot variant="fullLogo" className="h-14 w-auto max-w-[230px]" />
              <p className="mt-4 text-sm leading-relaxed text-[#B2C0D4]">
                A creative and performance-driven digital marketing studio built to help ambitious
                brands stand apart and scale with clarity.
              </p>
            </div>

            <div>
              <h3 className="font-mono-tech text-[11px] text-white uppercase">Navigation</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B2C0D4]">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">The Origin</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">The Arsenal</Link></li>
                <li><Link to="/portfolio" className="hover:text-white transition-colors">Hall of Victories</Link></li>
                <li><Link to="/process" className="hover:text-white transition-colors">Growth Engine</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Mission Control</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-[11px] text-white uppercase">Capabilities</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B2C0D4]">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link to={service.path} className="hover:text-white transition-colors">
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-[11px] text-white uppercase">Mission Control</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B2C0D4]">
                <li>{SITE_CONFIG.contactEmail}</li>
                <li>{SITE_CONFIG.contactPhone}</li>
                <li>{SITE_CONFIG.contactAddress}</li>
              </ul>
              <p className="font-mono-tech mt-6 text-[11px] text-[#D9A52A] uppercase">
                Social Channels
              </p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#B2C0D4]">
                {SITE_CONFIG.socialLinks.map((link) => (
                  <span key={link.label}>{link.label}</span>
                ))}
              </div>
              <p className="mt-1.5 text-[11px] text-[#B2C0D4]/65">[OFFICIAL SOCIAL LINKS]</p>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#B2C0D4] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link to="/admin" className="hover:text-[#D9A52A] transition-colors">
                Admin Inbox
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
