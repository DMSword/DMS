import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteData';
import { PageMeta } from '../../components/PageMeta';

const FORMATS = ['All', 'Reels & Video', 'Carousels', 'Campaign Systems', 'Community'] as const;

const GALLERY_ITEMS = [
  {
    id: 'reel-hook',
    format: 'Reels & Video',
    title: 'Short-form product storytelling frames',
    platform: 'Instagram Reels · YouTube Shorts',
    note: 'Opening 3-second visual hook paired with crisp pacing and captions.',
    image: SITE_CONFIG.images.creativeStudio,
  },
  {
    id: 'carousel-system',
    format: 'Carousels',
    title: 'Editorial swipe decks built for saves',
    platform: 'Instagram · LinkedIn',
    note: 'Structured visual hierarchy transforming complex strategy into clear takeaways.',
    image: SITE_CONFIG.images.digitalArch,
  },
  {
    id: 'launch-kit',
    format: 'Campaign Systems',
    title: 'Cross-channel launch art direction',
    platform: 'Multi-platform rollout',
    note: 'Unified color, headline typography, and motion timing across paid and organic feeds.',
    image: SITE_CONFIG.images.commandRoom,
  },
  {
    id: 'community-series',
    format: 'Community',
    title: 'Conversation-starting editorial series',
    platform: 'LinkedIn · Instagram Stories',
    note: 'Recurring content formats engineered to invite genuine responses and DMs.',
    image: SITE_CONFIG.images.creativeStudio,
  },
];

const SERVICES_LIST = [
  'Social Media Strategy',
  'Content Planning',
  'Creative Design',
  'Reels and Video Content',
  'Community Management',
  'Platform Management',
  'Brand Communication',
  'Social Performance Analysis',
];

export function SocialMediaPage() {
  const [selected, setSelected] = useState<(typeof FORMATS)[number]>('All');
  const items = selected === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.format === selected);

  return (
    <>
      <PageMeta
        title="Social Media Marketing — The Creative Studio"
        description="Don't just post—make people remember. Social media strategy, content planning, creative design, Reels, video, and community management."
      />

      {/* High-energy light-editorial contrast hero! */}
      <section className="bg-[#F4F7FB] pt-32 pb-20 text-[#07152E] lg:pt-36 lg:pb-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#1266F1]">
              Social Media Marketing · The Creative Studio
            </p>
            <h1 className="font-display mt-4 text-[clamp(2.4rem,4.6vw,4.15rem)] leading-[1.03] font-extrabold text-[#07152E]">
              Don&rsquo;t just post. Make people remember.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
              Distinctive creative direction, short-form video concepts, and consistent publishing
              rhythms engineered to turn feeds into memorable brand conversations.
            </p>
            <div className="mt-9">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#1266F1] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0f58d4]"
              >
                <span>Make Your Brand the Conversation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl aspect-[16/10] bg-[#07152E]">
              <img
                src={SITE_CONFIG.images.creativeStudio}
                alt="Editorial creative studio desk with camera gear and brand color swatches"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Content Format Gallery */}
      <section className="bg-[#05070D] py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#D9A52A]">Interactive Content Studio</p>
              <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Formats designed for modern attention.
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#07152E] p-1.5 w-fit">
              {FORMATS.map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setSelected(fmt)}
                  className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selected === fmt ? 'bg-[#1266F1] text-white' : 'text-[#98A6BD] hover:text-white'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {items.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#07152E]/60"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#05070D]">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070D]/80 via-transparent to-transparent" />
                </div>
                <div className="p-7">
                  <p className="text-xs text-[#32A9FF]">
                    {item.format} · {item.platform}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#98A6BD]">{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Scope */}
      <section className="border-t border-white/10 bg-[#07152E] py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_LIST.map((svc, idx) => (
              <div key={svc} className="border-t border-white/15 pt-5">
                <p className="font-mono text-xs text-[#D9A52A]">0{idx + 1}</p>
                <p className="font-display mt-2 text-lg font-bold text-white">{svc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
