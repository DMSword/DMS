import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { OfficialMascot } from '../../components/OfficialMascot';
import { PageMeta } from '../../components/PageMeta';

const IDENTITY_STAGES = [
  {
    id: 'concept',
    label: '01. Concept',
    note: 'Core character silhouette, personality traits, and symbolic meaning (confidence + precision).',
  },
  {
    id: 'grid',
    label: '02. Construction',
    note: 'Circular seal proportion, balanced margins, and crisp legibility down to favicon scale.',
  },
  {
    id: 'color',
    label: '03. Color System',
    note: 'Electric Blue (#1266F1), Deep Navy (#07152E), Midnight Black (#05070D), and Gold (#D9A52A).',
  },
  {
    id: 'system',
    label: '04. Guidelines',
    note: 'Unified lockups, typography scale, motion tone, and campaign templates ready to scale.',
  },
];

const BRAND_CAPABILITIES = [
  'Brand Identity',
  'Logo Design',
  'Visual Systems',
  'Creative Direction',
  'Marketing Creatives',
  'Brand Guidelines',
  'Campaign Design',
];

export function BrandingPage() {
  const [stageId, setStageId] = useState('system');
  const stage = IDENTITY_STAGES.find((s) => s.id === stageId) || IDENTITY_STAGES[3];

  return (
    <>
      <PageMeta
        title="Branding & Creative — The Identity Forge"
        description="Make your brand unforgettable with cohesive brand identity, logo design, visual systems, creative direction, and brand guidelines."
      />

      <section className="bg-[#05070D] pt-32 pb-20 lg:pt-36 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-medium text-[#D9A52A]">
            Branding &amp; Creative · The Identity Forge
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.04] font-extrabold text-white">
            Make your brand unforgettable.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B2C0D4] sm:text-lg">
            Cohesive identity systems built to command immediate recognition across websites, paid
            media, social feeds, and print collateral.
          </p>
          <div className="mt-9">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1266F1] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0f58d4]"
            >
              <span>Forge Your Brand Identity</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Brand Forge Evolution */}
      <section className="border-y border-white/10 bg-[#07152E] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#D9A52A]">Interactive Case Reference</p>
              <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Idea to complete visual identity.
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#05070D] p-1.5 w-fit">
              {IDENTITY_STAGES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStageId(st.id)}
                  className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    st.id === stageId ? 'bg-[#D9A52A] text-[#05070D]' : 'text-[#B2C0D4] hover:text-white'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#05070D] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="relative flex min-h-[300px] items-center justify-center rounded-xl border border-white/10 bg-[#07152E]/50 p-8 lg:col-span-6">
              {stageId === 'grid' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-arch-grid opacity-90"
                />
              )}
              <div
                className={`transition-all duration-500 ${
                  stageId === 'concept'
                    ? 'grayscale contrast-125 opacity-80'
                    : stageId === 'grid'
                    ? 'scale-95 ring-1 ring-[#1266F1]/70 rounded-full p-6'
                    : 'scale-100'
                }`}
              >
                <OfficialMascot
                  variant={stageId === 'system' ? 'fullLogo' : 'mascot'}
                  className={stageId === 'system' ? 'h-32 w-auto max-w-full sm:h-40' : 'h-56 w-56'}
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-6">
              <p className="font-mono text-xs text-[#32A9FF]">{stage.label}</p>
              <h3 className="font-display mt-3 text-3xl font-extrabold text-white">
                {stage.label.replace(/^\d+\.\s*/, '')}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#B2C0D4]">{stage.note}</p>

              {/* Official Brand Color System Swatches */}
              <div className="mt-8 grid grid-cols-4 gap-3 border-t border-white/10 pt-6">
                {[
                  { name: 'Electric Blue', hex: '#1266F1' },
                  { name: 'Deep Navy', hex: '#07152E' },
                  { name: 'Midnight', hex: '#05070D' },
                  { name: 'Gold', hex: '#D9A52A' },
                ].map((c) => (
                  <div key={c.hex}>
                    <div
                      className="h-12 w-full rounded-lg border border-white/15"
                      style={{ backgroundColor: c.hex }}
                    />
                    <p className="mt-2 text-[11px] font-medium text-white">{c.name}</p>
                    <p className="font-mono text-[11px] text-[#B2C0D4]">{c.hex}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 text-[#07152E]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-semibold text-[#1266F1]">Branding &amp; Creative Scope</p>
          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND_CAPABILITIES.map((cap, idx) => (
              <div key={cap} className="border-t border-[#07152E]/15 pt-5">
                <span className="font-mono text-xs text-[#1266F1]">0{idx + 1}</span>
                <h3 className="font-display mt-2 text-lg font-bold text-[#07152E]">{cap}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
