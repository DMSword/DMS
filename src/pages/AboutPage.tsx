import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { KineticText } from '../components/KineticText';
import { MagneticButton } from '../components/MagneticButton';
import { OfficialMascot } from '../components/OfficialMascot';
import { EnergyField } from '../components/EnergyField';
import { TiltFrame } from '../components/TiltFrame';

const PILLARS = [
  {
    index: '01',
    title: 'Intelligent Strategy',
    copy: 'Every campaign, page, and visual begins with commercial clarity—auditing demand, buyer objections, and unit economics before a dollar is spent.',
  },
  {
    index: '02',
    title: 'Sharp Creativity',
    copy: 'Generic templates vanish inside crowded feeds. We craft distinctive art direction, typography, and copy designed to earn immediate attention.',
  },
  {
    index: '03',
    title: 'Performance Execution',
    copy: 'Clean tracking, structured testing sprints, and disciplined optimization keep every channel accountable to real inquiries and revenue.',
  },
  {
    index: '04',
    title: 'Honest Transparency',
    copy: 'No vanity metrics, no invented case studies, no black-box retainers. You see what worked, what stalled, and exactly what happens next.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-[#05070D] text-white overflow-x-clip">
      <PageMeta
        title="The Origin — About Digital Marketing Sword"
        description="Discover the origin, philosophy, and principles behind Digital Marketing Sword and The Swordverse."
        path="/about"
      />

      {/* Full-bleed Origin Hero */}
      <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-[#05070D] pt-28 pb-16 lg:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={SITE_CONFIG.images.mascotCommand}
            alt="Digital Marketing Sword mascot standing inside a dark architectural gallery"
            className="h-full w-full object-cover object-center opacity-72"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-[#05070D]/55 to-[#05070D]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070D]/90 via-[#05070D]/40 to-transparent" />
        </div>
        <EnergyField density={28} className="z-[1] opacity-55" />

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
            The Origin · About Digital Marketing Sword
          </p>
          <KineticText
            as="h1"
            immediate
            text="BUILT TO CUT THROUGH DIGITAL NOISE."
            highlightWords={['DIGITAL', 'NOISE.']}
            highlightClassName="sv-energy-text"
            className="font-experimental mt-4 max-w-4xl text-[clamp(2.5rem,5.5vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.02em] text-white"
          />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Digital Marketing Sword blends the precision of a performance studio with the visual
            ambition of a creative house—guided by one unmistakable brand symbol.
          </p>
        </div>
      </section>

      {/* Crisp White Brand Manifesto */}
      <section className="bg-[#FFFFFF] py-24 text-[#05070D] lg:py-32">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-6 sm:px-8 lg:grid-cols-12 lg:px-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] font-bold text-[#1266F1] uppercase">
              Why The Sword Exists
            </p>
            <h2 className="font-experimental mt-4 text-3xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl">
              Marketing fails when strategy, design, and data live in separate silos.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#3B4861]">
              Too many businesses hire one vendor for ads, another for SEO, a freelancer for
              social graphics, and a separate team to patch their website. The result is wasted
              budget, fragmented messaging, and zero accountability.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#3B4861]">
              The Swordverse brings those disciplines into a single synchronized universe—where
              sharp positioning informs creative direction, creative fuels acquisition, and fast
              web architecture converts attention into measurable growth.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end">
            <TiltFrame maxTilt={6} className="w-full">
              <div className="w-full border border-[#07152E]/12 bg-[#05070D] p-10 text-center text-white shadow-[0_28px_70px_rgba(7,21,46,0.22)]">
                <div className="mx-auto h-40 w-40">
                  <OfficialMascot variant="mascot" className="h-full w-full" />
                </div>
                <p className="font-mono-tech mt-6 text-[11px] text-[#D9A52A] uppercase">
                  Official Brand Identity
                </p>
                <p className="mt-2 text-sm text-[#B2C0D4]">
                  Confidence, strategic intellect, and precision execution—never generic stock imagery.
                </p>
              </div>
            </TiltFrame>
          </div>
        </div>
      </section>

      {/* Operating Pillars */}
      <section className="bg-[#07152E] py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="border-b border-white/14 pb-8">
            <p className="font-mono-tech text-[11px] text-[#32A9FF] uppercase">
              Operating Principles
            </p>
            <h2 className="font-experimental mt-3 text-3xl font-extrabold text-white sm:text-5xl">
              Four Rules Inside The Swordverse.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px border-b border-white/14 bg-white/14 md:grid-cols-2">
            {PILLARS.map((p) => (
              <div key={p.index} className="bg-[#05070D] p-8 sm:p-12">
                <span className="font-mono text-xs text-[#D9A52A] tabular-nums">{p.index}</span>
                <h3 className="font-experimental mt-4 text-2xl font-bold text-white sm:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B2C0D4] sm:text-base">
                  {p.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Placeholder Transparency Band */}
      <section className="bg-[#05070D] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 border-t border-white/12 pt-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
                Leadership &amp; Specialists
              </p>
              <h2 className="font-experimental mt-3 text-3xl font-extrabold text-white sm:text-4xl">
                Built by strategists, creatives, and builders.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#B2C0D4]">
                Official team profiles, credentials, and founding timeline slots are intentionally
                reserved for verified studio records—never fabricated bios or placeholder names.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap gap-4 lg:justify-end">
              <MagneticButton>
                <Link
                  to="/contact"
                  className="blade-sweep inline-flex items-center gap-2 border border-[#32A9FF]/70 bg-[#1266F1] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#0f58d4]"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MagneticButton>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:border-[#D9A52A] hover:text-[#D9A52A]"
              >
                <span>View The Arsenal</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
