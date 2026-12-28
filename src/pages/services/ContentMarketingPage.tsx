import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../../components/PageMeta';

const STORY_FORMATS = [
  {
    id: 'strategy',
    label: 'Content Strategy',
    heading: 'Turn audience questions into an editorial system.',
    body: 'We define core narrative pillars, buyer journey gaps, channel cadence, and tone guidelines so every piece of content earns its place.',
    output: 'Quarterly content roadmap & messaging matrix',
  },
  {
    id: 'copywriting',
    label: 'Website Copywriting',
    heading: 'Clarity outperforms cleverness on every landing page.',
    body: 'Structured headlines, objection-aware body prose, and unmistakable calls to action that help visitors understand your value immediately.',
    output: 'Conversion-focused wireframe copy decks',
  },
  {
    id: 'blog',
    label: 'Blog & Long-Form',
    heading: 'Depth that compounds organic discovery and sales trust.',
    body: 'Research-backed essays, comparison guides, and practical playbooks answering real commercial search intent without filler.',
    output: 'Search-ready editorial articles with internal links',
  },
  {
    id: 'scripts',
    label: 'Video Scripts',
    heading: 'Hook-driven scripts built for spoken rhythm.',
    body: 'Concise short-form Reels scripts, explainer storyboards, and ad openers crafted to hold attention frame after frame.',
    output: 'Shot-ready scripts with visual cue notes',
  },
];

const ALL_DISCIPLINES = [
  'Content Strategy',
  'Website Copywriting',
  'Blog Content',
  'Social Media Content',
  'Video Scripts',
  'Creative Campaigns',
  'Brand Storytelling',
];

export function ContentMarketingPage() {
  const [activeId, setActiveId] = useState('strategy');
  const active = STORY_FORMATS.find((f) => f.id === activeId) || STORY_FORMATS[0];

  return (
    <>
      <PageMeta
        title="Content Marketing — The Story Forge"
        description="Great brands don't just speak—they tell stories. Content strategy, website copywriting, blog programs, video scripts, and brand storytelling."
      />

      {/* Editorial Paper-Crisp Hero */}
      <section className="bg-white bg-paper-grid pt-32 pb-24 text-[#07152E] lg:pt-36 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-semibold text-[#1266F1]">
            Content Marketing · The Story Forge
          </p>
          <h1 className="font-display mt-5 max-w-5xl text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.03] font-extrabold tracking-tight text-[#07152E]">
            Great brands don&rsquo;t just speak. They tell stories.
          </h1>
          <div className="mt-8 h-px w-full bg-gradient-to-r from-[#07152E]/30 via-[#D9A52A] to-transparent" />
          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <p className="max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
              Where commercial clarity meets memorable brand language—across websites, search
              essays, social feeds, and campaign scripts.
            </p>
            <Link
              to="/contact"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#1266F1] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0f58d4] whitespace-nowrap shrink-0"
            >
              <span>Create Your Brand Story</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Story Format Switcher */}
      <section className="bg-[#05070D] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
              {STORY_FORMATS.map((fmt, idx) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => setActiveId(fmt.id)}
                  className={`flex w-full cursor-pointer items-center justify-between px-3 py-5 text-left transition-colors ${
                    fmt.id === activeId ? 'bg-[#07152E] text-white' : 'text-[#98A6BD] hover:text-white'
                  }`}
                >
                  <span className="font-display text-xl font-bold">{fmt.label}</span>
                  <span className="font-mono text-xs text-[#D9A52A]">0{idx + 1}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#07152E] p-8 sm:p-12 lg:col-span-7">
              <div>
                <p className="text-xs text-[#32A9FF]">{active.label}</p>
                <h2 className="font-display mt-3 text-3xl font-extrabold text-white sm:text-4xl">
                  {active.heading}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#98A6BD]">{active.body}</p>
              </div>
              <div className="mt-10 border-t border-white/10 pt-5 text-xs text-[#D9A52A]">
                Primary deliverable: {active.output}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disciplines strip */}
      <section className="border-t border-white/10 bg-[#07152E] py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-xs font-medium text-[#D9A52A] mb-8">Writing &amp; Storytelling Scope</p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_DISCIPLINES.map((item, i) => (
              <div key={item} className="border-t border-white/15 pt-4">
                <span className="font-mono text-xs text-[#32A9FF]">0{i + 1}</span>
                <p className="font-display mt-2 text-lg font-bold text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
