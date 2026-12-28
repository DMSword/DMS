import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteData';
import { PageMeta } from '../../components/PageMeta';

const WEB_SERVICES = [
  'Business Websites',
  'Corporate Websites',
  'Landing Pages',
  'E-commerce Websites',
  'WordPress Development',
  'Custom Web Development',
  'Website Optimization',
  'Responsive Design',
];

export function WebsiteDevelopmentPage() {
  const [viewMode, setViewMode] = useState<'blueprint' | 'rendered'>('rendered');

  return (
    <>
      <PageMeta
        title="Website Development — The Digital Architecture"
        description="Your digital presence deserves better. Custom business websites, corporate sites, landing pages, e-commerce, WordPress, and responsive engineering."
      />

      <section className="relative overflow-hidden bg-[#05070D] pt-32 pb-20 lg:pt-36 lg:pb-28">
        <img
          src={SITE_CONFIG.images.digitalArch}
          alt="Abstract dark glass digital architecture with electric blue wireframe lines"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05070D]/80 via-[#05070D]/75 to-[#05070D]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-medium text-[#D9A52A]">
            Website Development · The Digital Architecture
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.04] font-extrabold text-white">
            Your digital presence deserves better.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B2C0D4] sm:text-lg">
            Fast, accessible, SEO-ready websites engineered from structural blueprint to polished
            production experience.
          </p>
          <div className="mt-9">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1266F1] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0f58d4]"
            >
              <span>Build Your Digital Foundation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Blueprint -> Live Website Transformer */}
      <section className="border-t border-white/10 bg-[#07152E] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#D9A52A]">Interactive Transformation</p>
              <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Toggle blueprint to finished interface.
              </h2>
            </div>

            <div className="flex items-center gap-1.5 rounded-xl bg-[#05070D] p-1.5 w-fit">
              <button
                type="button"
                onClick={() => setViewMode('blueprint')}
                className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'blueprint' ? 'bg-[#1266F1] text-white' : 'text-[#B2C0D4] hover:text-white'
                }`}
              >
                01. Wireframe Blueprint
              </button>
              <button
                type="button"
                onClick={() => setViewMode('rendered')}
                className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'rendered' ? 'bg-[#D9A52A] text-[#05070D]' : 'text-[#B2C0D4] hover:text-white'
                }`}
              >
                02. Polished Website
              </button>
            </div>
          </div>

          <div
            className={`mt-10 overflow-hidden rounded-2xl border p-6 transition-all duration-500 sm:p-10 ${
              viewMode === 'blueprint'
                ? 'border-[#1266F1]/50 bg-[#05070D] bg-arch-grid'
                : 'border-white/15 bg-white text-[#07152E]'
            }`}
          >
            {/* Mock Browser Top Bar */}
            <div
              className={`flex items-center justify-between border-b pb-4 text-xs ${
                viewMode === 'blueprint' ? 'border-[#1266F1]/30 text-[#32A9FF]' : 'border-[#07152E]/10 text-[#475569]'
              }`}
            >
              <span className="font-mono">
                {viewMode === 'blueprint' ? 'layout-grid / 12-col wireframe' : 'yourbrand.com — live responsive view'}
              </span>
              <span>{viewMode === 'blueprint' ? 'Structure Mode' : 'Production Build'}</span>
            </div>

            {/* Inside Preview */}
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-4">
                {viewMode === 'blueprint' ? (
                  <>
                    <div className="h-3 w-28 border border-dashed border-[#1266F1]/70" />
                    <div className="h-12 w-full border border-dashed border-[#32A9FF]/60 flex items-center px-3 font-mono text-[11px] text-[#32A9FF]">
                      H1 — Primary Value Proposition
                    </div>
                    <div className="h-16 w-5/6 border border-dashed border-white/25 flex items-center px-3 font-mono text-[11px] text-[#B2C0D4]">
                      Supporting copy (65ch measure)
                    </div>
                    <div className="flex gap-3 pt-2">
                      <div className="h-10 w-36 border border-[#1266F1] bg-[#1266F1]/15 flex items-center justify-center font-mono text-[11px] text-[#32A9FF]">
                        Primary CTA
                      </div>
                      <div className="h-10 w-32 border border-dashed border-white/25 flex items-center justify-center font-mono text-[11px] text-[#B2C0D4]">
                        Secondary Link
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-xs font-semibold text-[#1266F1]">Sample Client Interface</p>
                    <h3 className="font-display text-3xl font-extrabold text-[#07152E] sm:text-4xl">
                      Built for speed, clarity, and qualified leads.
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      Responsive typography, clean semantic structure, and validated lead-capture
                      flows engineered to perform across desktop and mobile.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <span className="inline-flex rounded-full bg-[#1266F1] px-6 py-2.5 text-xs font-semibold text-white">
                        Request Consultation
                      </span>
                      <span className="inline-flex items-center px-2 py-2.5 text-xs font-semibold text-[#07152E] underline decoration-[#D9A52A] underline-offset-4">
                        Explore Capabilities
                      </span>
                    </div>
                  </>
                )}
              </div>

              <div className="lg:col-span-6">
                {viewMode === 'blueprint' ? (
                  <div className="aspect-[16/10] w-full border border-dashed border-[#1266F1]/60 bg-[#07152E]/40 flex flex-col items-center justify-center gap-2 font-mono text-xs text-[#32A9FF]">
                    <span>Media Container (16:10)</span>
                    <span className="text-[#B2C0D4]">Lazy-loaded · Zero CLS reserve</span>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-xl aspect-[16/10] bg-[#07152E]">
                    <img
                      src={SITE_CONFIG.images.digitalArch}
                      alt="Rendered web interface visual preview"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Web Services List */}
      <section className="bg-[#05070D] py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {WEB_SERVICES.map((item, idx) => (
              <div key={item} className="border-t border-white/15 pt-5">
                <span className="font-mono text-xs text-[#D9A52A]">0{idx + 1}</span>
                <h3 className="font-display mt-2 text-lg font-bold text-white">{item}</h3>
              </div>
            ))}
          </div>
          <div className="mt-14">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1266F1] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#0f58d4]"
            >
              <span>Build Your Digital Foundation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
