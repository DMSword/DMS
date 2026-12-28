import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckSquare, Square } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface AuditItem {
  id: string;
  group: 'Technical' | 'On-Page' | 'Content' | 'Local & Trust';
  label: string;
}

const AUDIT_ITEMS: AuditItem[] = [
  { id: 't1', group: 'Technical', label: 'XML sitemap and robots.txt are accessible and accurate' },
  { id: 't2', group: 'Technical', label: 'Pages load cleanly on mobile without layout shifts' },
  { id: 't3', group: 'Technical', label: 'Canonical URLs and HTTPS redirects are configured' },
  { id: 'o1', group: 'On-Page', label: 'Every core page has a unique title tag and meta description' },
  { id: 'o2', group: 'On-Page', label: 'Headings follow a logical semantic hierarchy (one H1 per page)' },
  { id: 'o3', group: 'On-Page', label: 'Images include descriptive alt text and modern sizing' },
  { id: 'c1', group: 'Content', label: 'Each commercial service targets one clear buyer search intent' },
  { id: 'c2', group: 'Content', label: 'Editorial guides internally link to relevant service pages' },
  { id: 'c3', group: 'Content', label: 'Pages answer real pricing, process, and comparison questions' },
  { id: 'l1', group: 'Local & Trust', label: 'Business name, phone, and address are consistent everywhere' },
  { id: 'l2', group: 'Local & Trust', label: 'Structured data (Organization / Service schema) is active' },
  { id: 'l3', group: 'Local & Trust', label: 'Search Console and conversion tracking verify organic enquiries' },
];

const GROUPS: AuditItem['group'][] = ['Technical', 'On-Page', 'Content', 'Local & Trust'];

export function SeoAuditChecklist() {
  const navigate = useNavigate();
  const [checked, setChecked] = useState<string[]>(['t1', 'o1']);

  const toggle = (id: string) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const score = useMemo(
    () => Math.round((checked.length / AUDIT_ITEMS.length) * 100),
    [checked],
  );

  const missing = useMemo(
    () => AUDIT_ITEMS.filter((item) => !checked.includes(item.id)),
    [checked],
  );

  const readinessLabel =
    score >= 83
      ? 'Strong foundation — ready to compound'
      : score >= 50
        ? 'Moderate foundation — targeted wins available'
        : 'Early stage — high-leverage fixes pending';

  const handleSendGaps = () => {
    const topGaps = missing.slice(0, 5).map((g) => `- [${g.group}] ${g.label}`).join('\n');
    navigate('/contact', {
      state: {
        source: 'seo-audit',
        services: ['Search Engine Optimization', 'Content Marketing'],
        details: `SEO Self-Audit Score: ${score}% (${checked.length}/${AUDIT_ITEMS.length} checked).\nPriority gaps identified:\n${
          topGaps || 'All 12 foundational items checked — looking to scale authority.'
        }`,
      },
    });
  };

  return (
    <section
      id="seo-audit"
      className="border-t border-[#07152E]/12 bg-[#FFFFFF] py-20 text-[#05070D] lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#07152E]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-[11px] font-bold text-[#1266F1] uppercase">
              Interactive SEO Readiness Self-Audit
            </p>
            <h2 className="font-experimental mt-3 text-3xl font-extrabold text-[#05070D] sm:text-4xl">
              Check your organic foundation in 60 seconds.
            </h2>
          </div>
          <div className="border border-[#07152E]/15 bg-[#F6F8FC] px-6 py-4 text-left md:text-right">
            <p className="font-mono-tech text-[11px] text-[#475569] uppercase">
              Self-reported readiness
            </p>
            <p className="font-mono mt-1 text-3xl font-bold tabular-nums text-[#1266F1]">
              {score}%
            </p>
            <p className="text-xs text-[#334155]">{readinessLabel}</p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px border border-[#07152E]/12 bg-[#07152E]/12 md:grid-cols-2">
          {GROUPS.map((group) => (
            <div key={group} className="bg-white p-6 sm:p-8">
              <p className="font-mono-tech text-[11px] font-bold text-[#1266F1] uppercase mb-5">
                {group}
              </p>
              <div className="space-y-3">
                {AUDIT_ITEMS.filter((i) => i.group === group).map((item) => {
                  const isChecked = checked.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggle(item.id)}
                      aria-pressed={isChecked}
                      className="flex w-full cursor-pointer items-start gap-3 border-b border-[#07152E]/8 pb-3 text-left text-sm transition-colors last:border-b-0 last:pb-0 hover:text-[#1266F1]"
                    >
                      {isChecked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#1266F1]" aria-hidden="true" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                      )}
                      <span className={isChecked ? 'text-[#05070D] font-medium' : 'text-[#475569]'}>
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#475569]">
            {missing.length} remaining item{missing.length === 1 ? '' : 's'} detected in this checklist.
          </p>
          <MagneticButton>
            <button
              type="button"
              onClick={handleSendGaps}
              className="blade-sweep inline-flex cursor-pointer items-center gap-2 bg-[#05070D] px-8 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#1266F1]"
            >
              <span>Send My Audit Gaps to Mission Control</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
