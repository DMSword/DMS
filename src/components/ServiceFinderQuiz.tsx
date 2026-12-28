import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SERVICES, type ServiceItem } from '../data/siteData';
import { MagneticButton } from './MagneticButton';

interface QuizQuestion {
  id: string;
  question: string;
  options: { label: string; hint: string; tags: string[] }[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 'goal',
    question: 'What is your primary growth goal right now?',
    options: [
      {
        label: 'Generate qualified leads quickly',
        hint: 'Fast acquisition & pipeline momentum',
        tags: ['performance-marketing', 'google-ads', 'meta-ads'],
      },
      {
        label: 'Build lasting organic search demand',
        hint: 'Rankings & compounding traffic',
        tags: ['seo', 'content-marketing'],
      },
      {
        label: 'Elevate brand recall & social presence',
        hint: 'Storytelling, design & creative',
        tags: ['social-media-marketing', 'branding', 'content-marketing'],
      },
      {
        label: 'Launch or modernize our website',
        hint: 'Speed, UX & conversion clarity',
        tags: ['website-development', 'branding', 'seo'],
      },
    ],
  },
  {
    id: 'bottleneck',
    question: 'Where do you notice the biggest bottleneck?',
    options: [
      {
        label: 'Not enough right-fit visitors arriving',
        hint: 'Top-of-funnel reach & visibility',
        tags: ['google-ads', 'meta-ads', 'seo'],
      },
      {
        label: 'Visitors arrive but rarely inquire',
        hint: 'Offer clarity, copy & UX friction',
        tags: ['website-development', 'performance-marketing', 'content-marketing'],
      },
      {
        label: 'Inconsistent look and messaging',
        hint: 'Fragmented brand touchpoints',
        tags: ['branding', 'social-media-marketing', 'content-marketing'],
      },
      {
        label: 'Unclear return from marketing spend',
        hint: 'Attribution & campaign structure',
        tags: ['performance-marketing', 'google-ads'],
      },
    ],
  },
  {
    id: 'horizon',
    question: 'What pace fits your current stage?',
    options: [
      {
        label: 'Immediate 30–60 day sprint',
        hint: 'High-intent capture & quick tests',
        tags: ['google-ads', 'meta-ads', 'performance-marketing'],
      },
      {
        label: 'Balanced 90-day growth foundation',
        hint: 'Mix of acquisition & asset building',
        tags: ['website-development', 'social-media-marketing', 'performance-marketing'],
      },
      {
        label: 'Long-term category authority',
        hint: 'Compounding SEO, brand & stories',
        tags: ['seo', 'content-marketing', 'branding'],
      },
    ],
  },
];

export function ServiceFinderQuiz() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[][]>([]);

  const done = step >= QUESTIONS.length;

  const recommendations: ServiceItem[] = (() => {
    if (!done) return [];
    const counts = new Map<string, number>();
    for (const tags of answers) {
      for (const t of tags) {
        counts.set(t, (counts.get(t) || 0) + 1);
      }
    }
    return [...SERVICES]
      .sort((a, b) => (counts.get(b.id) || 0) - (counts.get(a.id) || 0))
      .slice(0, 3);
  })();

  const handleSelect = (tags: string[]) => {
    const next = [...answers];
    next[step] = tags;
    setAnswers(next);
    setStep((s) => s + 1);
  };

  const handleReset = () => {
    setStep(0);
    setAnswers([]);
  };

  const handleSendToContact = () => {
    navigate('/contact', {
      state: {
        source: 'service-finder',
        services: recommendations.map((r) => r.name),
        details: `Recommended by the Service Finder Quiz: ${recommendations
          .map((r) => r.name)
          .join(', ')}. I would like to discuss a focused roadmap across these areas.`,
      },
    });
  };

  return (
    <section
      id="service-finder"
      className="border-t border-white/12 bg-[#05070D] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
              Interactive Diagnostic · Service Finder
            </p>
            <h2 className="font-experimental mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Find your exact Swordverse coordinates.
            </h2>
          </div>
          {answers.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-[#32A9FF] uppercase hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restart</span>
            </button>
          )}
        </div>

        {/* Razor progress line */}
        <div className="mt-8 h-[2px] w-full bg-white/12">
          <div
            className="h-full bg-gradient-to-r from-[#1266F1] via-[#32A9FF] to-[#D9A52A] transition-all duration-300"
            style={{ width: `${Math.min(100, (step / QUESTIONS.length) * 100)}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key={`q-${step}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="mt-10 border-t border-white/12 pt-8"
            >
              <p className="font-mono text-xs text-[#32A9FF] tabular-nums">
                STEP 0{step + 1} / 0{QUESTIONS.length}
              </p>
              <h3 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
                {QUESTIONS[step].question}
              </h3>

              <div className="mt-8 grid grid-cols-1 gap-px bg-white/12 border border-white/12 sm:grid-cols-2">
                {QUESTIONS[step].options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleSelect(opt.tags)}
                    className="group cursor-pointer bg-[#05070D] p-6 text-left transition-colors hover:bg-[#07152E] sm:p-8"
                  >
                    <p className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#32A9FF]">
                      {opt.label}
                    </p>
                    <p className="mt-2 text-xs text-[#98A6BD]">{opt.hint}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-10 border border-[#32A9FF]/45 bg-[#07152E]/55 p-7 sm:p-10"
            >
              <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
                Recommended Starting Focus
              </p>
              <h3 className="font-experimental mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                Your top Swordverse environments
              </h3>

              <div className="mt-8 grid grid-cols-1 gap-px bg-white/12 border border-white/12 md:grid-cols-3">
                {recommendations.map((svc, idx) => (
                  <Link
                    key={svc.id}
                    to={svc.path}
                    className="group flex flex-col justify-between bg-[#05070D] p-6 transition-colors hover:bg-[#07152E]"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#32A9FF]">MATCH 0{idx + 1}</p>
                      <h4 className="font-display mt-3 text-xl font-bold text-white group-hover:text-[#D9A52A]">
                        {svc.name}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#98A6BD]">{svc.summary}</p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] text-white uppercase">
                      <span>{svc.worldName}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#D9A52A]" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                <p className="text-xs text-[#98A6BD]">
                  Pre-fill Mission Control directly with these recommended disciplines.
                </p>
                <MagneticButton>
                  <button
                    type="button"
                    onClick={handleSendToContact}
                    className="blade-sweep inline-flex cursor-pointer items-center gap-2 border border-[#32A9FF]/70 bg-[#1266F1] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#0f58d4]"
                  >
                    <span>Discuss This Plan</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </MagneticButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
