import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CASE_STUDIES } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { KineticText } from '../components/KineticText';

export function CaseStudyPage() {
  const { slug } = useParams();
  const project = CASE_STUDIES.find((p) => p.slug === slug) || CASE_STUDIES[0];
  const related = CASE_STUDIES.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <div className="bg-[#05070D] text-white overflow-x-clip">
      <PageMeta
        title={`${project.projectLabel} — The Mission Report`}
        description={project.objective}
        path={`/portfolio/${project.slug}`}
      />

      {/* Cinematic Opening */}
      <section className="relative overflow-hidden bg-[#05070D] pt-32 pb-20 lg:pt-36">
        <img
          src={project.image}
          alt={project.title}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05070D]/75 via-[#05070D]/80 to-[#05070D]" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <Link
            to="/portfolio"
            className="font-mono-tech inline-flex items-center gap-2 text-[11px] text-[#32A9FF] uppercase hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Hall of Victories</span>
          </Link>

          <p className="font-mono-tech mt-8 text-[11px] text-[#D9A52A] uppercase">
            {project.projectLabel} · The Mission Report · Demonstration Blueprint
          </p>
          <KineticText
            as="h1"
            immediate
            text={project.title}
            className="font-experimental mt-4 max-w-5xl text-[clamp(2rem,4.4vw,4rem)] leading-[1.04] font-extrabold text-white"
          />
          <p className="mt-5 font-mono text-xs text-[#B2C0D4]">
            {project.industry} · {project.services.join(' · ')}
          </p>
        </div>
      </section>

      {/* Narrative Breakdown */}
      <section className="border-t border-white/12 bg-[#07152E]/45 py-20">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="space-y-10 lg:col-span-8">
            {[
              { label: '01 · Business Challenge', text: project.challenge },
              { label: '02 · Marketing Objective', text: project.objective },
              { label: '03 · Research & Insights', text: project.research },
              { label: '04 · Strategic Approach', text: project.strategy },
              { label: '05 · Creative Execution', text: project.execution },
              { label: '06 · Campaign Implementation', text: project.implementation },
            ].map((block) => (
              <div key={block.label} className="border-t border-white/15 pt-6">
                <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">{block.label}</p>
                <p className="mt-3 text-base leading-relaxed text-white/90">{block.text}</p>
              </div>
            ))}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-white/14 bg-[#05070D] p-7">
              <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">Notice</p>
              <p className="mt-2 text-xs leading-relaxed text-[#B2C0D4]">{project.resultsNote}</p>

              <div className="mt-6 space-y-5 border-t border-white/10 pt-5">
                {project.sampleMetrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-mono-tech text-[11px] text-[#B2C0D4] uppercase">{m.label}</p>
                    <p className="font-mono mt-1 text-3xl font-bold tabular-nums text-white">
                      {m.value}
                    </p>
                    <p className="text-[11px] text-[#32A9FF]">{m.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-white/14 bg-[#05070D] p-7">
              <p className="font-mono-tech text-[11px] text-[#32A9FF] uppercase">
                Tools &amp; Platforms
              </p>
              <ul className="mt-4 space-y-2 text-sm text-white/90">
                {project.tools.map((t) => (
                  <li key={t} className="border-b border-white/8 pb-2">{t}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Illustrative Results Chart */}
      <section className="bg-[#05070D] py-20">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="border border-white/14 bg-[#07152E]/40 p-7 sm:p-10">
            <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
              Illustrative Sample Comparison · Not Actual Client Results
            </p>
            <h2 className="font-experimental mt-3 text-2xl font-bold text-white sm:text-3xl">
              Baseline vs. Modelled Trajectory
            </h2>
            <div className="mt-8 h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={project.chartData}>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="period" stroke="#B2C0D4" fontSize={12} tickLine={false} />
                  <YAxis stroke="#B2C0D4" fontSize={12} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#05070D',
                      border: '1px solid rgba(50,169,255,0.35)',
                      borderRadius: '0px',
                      color: '#FFFFFF',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="baseline" name="Baseline (Sample)" fill="#334155" />
                  <Bar dataKey="current" name="Modelled Target (Sample)" fill="#1266F1" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {project.learnings.map((l, idx) => (
              <div key={l} className="border-t border-white/15 pt-5">
                <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
                  Key Learning 0{idx + 1}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#B2C0D4]">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Blueprints */}
      <section className="border-t border-white/12 bg-[#07152E]/50 py-20">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <h2 className="font-experimental text-2xl font-bold text-white sm:text-3xl">
            Related Mission Reports
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-px border border-white/12 bg-white/12 md:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/portfolio/${r.slug}`}
                className="group bg-[#05070D] p-8 transition-colors hover:bg-[#07152E]"
              >
                <p className="font-mono-tech text-[11px] text-[#32A9FF] uppercase">
                  {r.projectLabel} · {r.category}
                </p>
                <h3 className="font-display mt-3 text-xl font-bold text-white group-hover:text-[#32A9FF]">
                  {r.title}
                </h3>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-[#D9A52A] uppercase">
                  <span>View Report</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/contact"
              className="blade-sweep inline-flex items-center gap-2 border border-[#32A9FF]/70 bg-[#1266F1] px-8 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#0f58d4]"
            >
              <span>Discuss a Similar Blueprint</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
