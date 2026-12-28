import { useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { KineticText } from '../components/KineticText';
import { MagneticButton } from '../components/MagneticButton';
import { db, handleFirestoreError, INQUIRY_LIMITS, OperationType } from '../lib/firebase';

const BUDGET_OPTIONS = [
  'Exploring / Not sure yet',
  'Under $2,500 / month',
  '$2,500 – $5,000 / month',
  '$5,000 – $10,000 / month',
  '$10,000+ / month',
  'One-time project',
];

type ValidSource = 'contact' | 'roas-calculator' | 'service-finder' | 'seo-audit';

interface PrefillState {
  source?: ValidSource;
  services?: string[];
  details?: string;
}

function generateInquiryId(): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  const ts = Date.now().toString(36).toUpperCase();
  return `DMS-${ts}-${rand}`;
}

export function ContactPage() {
  const location = useLocation();
  const prefill = (location.state ?? {}) as PrefillState;
  const initialSource: ValidSource =
    prefill.source &&
    ['contact', 'roas-calculator', 'service-finder', 'seo-audit'].includes(prefill.source)
      ? prefill.source
      : 'contact';

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [industry, setIndustry] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(
    Array.isArray(prefill.services) && prefill.services.length > 0
      ? prefill.services.slice(0, INQUIRY_LIMITS.servicesMax)
      : ['Performance Marketing'],
  );
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [details, setDetails] = useState(prefill.details ?? '');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const toggleService = (name: string) => {
    setSelectedServices((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name],
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const cleanName = fullName.trim().slice(0, INQUIRY_LIMITS.fullNameMax);
    const cleanCompany = companyName.trim().slice(0, INQUIRY_LIMITS.companyNameMax);
    const cleanEmail = email.trim().slice(0, INQUIRY_LIMITS.emailMax);
    const cleanPhone = phone.trim().slice(0, INQUIRY_LIMITS.phoneMax);
    const cleanWebsite = websiteUrl.trim().slice(0, INQUIRY_LIMITS.websiteUrlMax);
    const cleanIndustry = industry.trim().slice(0, INQUIRY_LIMITS.industryMax);
    const cleanServices = selectedServices
      .map((s) => s.trim().slice(0, 80))
      .filter(Boolean)
      .slice(0, INQUIRY_LIMITS.servicesMax);
    const cleanBudget = budget.trim().slice(0, INQUIRY_LIMITS.budgetMax);
    const cleanDetails = details.trim().slice(0, INQUIRY_LIMITS.detailsMax);

    const nextErrors: Record<string, string> = {};
    if (cleanName.length < INQUIRY_LIMITS.fullNameMin) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (
      cleanEmail.length < INQUIRY_LIMITS.emailMin ||
      !INQUIRY_LIMITS.emailPattern.test(cleanEmail)
    ) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (cleanServices.length < INQUIRY_LIMITS.servicesMin) {
      nextErrors.services = 'Select at least one service you need.';
    }
    if (cleanDetails.length < INQUIRY_LIMITS.detailsMin) {
      nextErrors.details = 'Share at least a brief sentence (15+ characters) about your goals.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    const newId = generateInquiryId();
    const path = `inquiries/${newId}`;

    try {
      await setDoc(doc(db, 'inquiries', newId), {
        fullName: cleanName,
        companyName: cleanCompany,
        email: cleanEmail,
        phone: cleanPhone,
        websiteUrl: cleanWebsite,
        industry: cleanIndustry,
        services: cleanServices,
        budget: cleanBudget,
        details: cleanDetails,
        source: initialSource,
        status: 'new',
        adminNotes: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setReferenceId(newId);
    } catch (err) {
      setSubmitError('Unable to save your inquiry right now. Please try again in a moment.');
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch {
        // already logged
      }
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field: string) =>
    `mt-2 w-full border-b bg-transparent px-0 py-3 text-sm text-white placeholder:text-[#B2C0D4]/55 focus:outline-none focus:border-[#32A9FF] transition-colors ${
      errors[field] ? 'border-red-400' : 'border-white/20'
    }`;

  return (
    <div className="bg-[#05070D] text-white overflow-x-clip">
      <PageMeta
        title="Mission Control — Contact Digital Marketing Sword"
        description="Ready to start your next growth mission? Submit your brief directly to Digital Marketing Sword."
        path="/contact"
      />

      {/* Cinematic Mission Control Opener */}
      <section className="relative overflow-hidden bg-[#05070D] pt-32 pb-16 lg:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-arch-grid opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
            Contact · Mission Control
          </p>
          <KineticText
            as="h1"
            immediate
            text="INITIATE YOUR NEXT GROWTH MISSION."
            highlightWords={['GROWTH', 'MISSION.']}
            highlightClassName="sv-energy-text"
            className="font-experimental mt-4 max-w-4xl text-[clamp(2.4rem,5.4vw,4.9rem)] font-extrabold leading-[0.98] tracking-[-0.02em] text-white"
          />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B2C0D4]">
            Share your objectives, target channels, and launch horizon. Briefs save securely and
            route directly into the Digital Marketing Sword admin inbox.
          </p>
          {initialSource !== 'contact' && (
            <p className="font-mono-tech mt-4 text-[11px] text-[#32A9FF] uppercase">
              Prefilled from {initialSource.replace('-', ' ')} — review and submit below.
            </p>
          )}
        </div>
      </section>

      <section className="border-t border-white/12 bg-[#07152E]/35 py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:px-12">
          {/* Contact Form */}
          <div className="lg:col-span-8">
            {referenceId ? (
              <div className="border border-[#32A9FF]/55 bg-[#05070D] p-8 sm:p-14">
                <CheckCircle2 className="h-10 w-10 text-[#D9A52A]" aria-hidden="true" />
                <h2 className="font-experimental mt-5 text-3xl font-extrabold text-white">
                  Mission Logged
                </h2>
                <p className="font-mono mt-2 text-xs text-[#32A9FF]">
                  Reference ID: {referenceId}
                </p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#B2C0D4]">
                  Your brief has been securely recorded in our database for strategist review. Keep
                  your reference ID handy for follow-up.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setReferenceId(null);
                    setDetails('');
                  }}
                  className="mt-8 cursor-pointer border border-[#32A9FF]/70 bg-[#1266F1] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#0f58d4]"
                >
                  Send Another Brief
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-8 border border-white/14 bg-[#05070D]/90 p-7 sm:p-12"
              >
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="font-mono-tech text-[11px] text-[#B2C0D4] uppercase">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      maxLength={INQUIRY_LIMITS.fullNameMax}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className={inputClass('fullName')}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="companyName" className="font-mono-tech text-[11px] text-[#B2C0D4] uppercase">
                      Company Name
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      maxLength={INQUIRY_LIMITS.companyNameMax}
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Company or brand"
                      className={inputClass('companyName')}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="font-mono-tech text-[11px] text-[#B2C0D4] uppercase">
                      Work Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      maxLength={INQUIRY_LIMITS.emailMax}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className={inputClass('email')}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="phone" className="font-mono-tech text-[11px] text-[#B2C0D4] uppercase">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      maxLength={INQUIRY_LIMITS.phoneMax}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Optional phone number"
                      className={inputClass('phone')}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label htmlFor="websiteUrl" className="font-mono-tech text-[11px] text-[#B2C0D4] uppercase">
                      Website URL
                    </label>
                    <input
                      id="websiteUrl"
                      type="url"
                      maxLength={INQUIRY_LIMITS.websiteUrlMax}
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      placeholder="https://"
                      className={inputClass('websiteUrl')}
                    />
                  </div>
                  <div>
                    <label htmlFor="industry" className="font-mono-tech text-[11px] text-[#B2C0D4] uppercase">
                      Industry
                    </label>
                    <input
                      id="industry"
                      type="text"
                      maxLength={INQUIRY_LIMITS.industryMax}
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      placeholder="e.g. Retail, B2B Services, Hospitality"
                      className={inputClass('industry')}
                    />
                  </div>
                </div>

                <div>
                  <span className="font-mono-tech text-[11px] text-[#B2C0D4] uppercase">
                    Capabilities Required *
                  </span>
                  <div className="mt-4 grid grid-cols-1 gap-px border border-white/12 bg-white/12 sm:grid-cols-2">
                    {SERVICES.map((svc) => {
                      const active = selectedServices.includes(svc.name);
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => toggleService(svc.name)}
                          aria-pressed={active}
                          className={`flex cursor-pointer items-center justify-between px-4 py-3.5 text-left text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-[#1266F1] text-white'
                              : 'bg-[#05070D] text-[#B2C0D4] hover:bg-[#07152E] hover:text-white'
                          }`}
                        >
                          <span>{svc.name}</span>
                          <span className="font-mono text-[11px] text-[#D9A52A]">
                            {active ? 'ACTIVE' : 'ADD'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.services && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.services}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="budget" className="font-mono-tech text-[11px] text-[#B2C0D4] uppercase">
                    Estimated Budget
                  </label>
                  <select
                    id="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className={inputClass('budget')}
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#05070D] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="details" className="font-mono-tech text-[11px] text-[#B2C0D4] uppercase">
                    Project Details *
                  </label>
                  <textarea
                    id="details"
                    rows={5}
                    maxLength={INQUIRY_LIMITS.detailsMax}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share your growth goals, current bottlenecks, and ideal launch timeline."
                    className={inputClass('details')}
                  />
                  {errors.details && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.details}</p>
                  )}
                </div>

                {submitError && (
                  <p className="border border-red-400/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                    {submitError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#B2C0D4]">
                    Saved securely to Firestore for admin review.
                  </p>
                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="blade-sweep inline-flex cursor-pointer items-center gap-3 border border-[#32A9FF]/70 bg-[#1266F1] px-8 py-4 text-xs font-semibold tracking-[0.15em] text-white uppercase transition-colors hover:bg-[#0f58d4] disabled:opacity-60"
                    >
                      <span>{submitting ? 'Saving…' : 'Transmit Inquiry'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-white/14 bg-[#05070D]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={SITE_CONFIG.images.mascotCommand}
                  alt="Digital Marketing Sword mascot standing in architectural command gallery"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-transparent to-transparent" />
              </div>

              <div className="p-7">
                <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
                  Official Contact Placeholders
                </p>
                <ul className="mt-5 space-y-4 text-sm text-[#B2C0D4]">
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#32A9FF]" aria-hidden="true" />
                    <span>{SITE_CONFIG.contactEmail}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#32A9FF]" aria-hidden="true" />
                    <span>{SITE_CONFIG.contactPhone}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#32A9FF]" aria-hidden="true" />
                    <span>{SITE_CONFIG.contactAddress}</span>
                  </li>
                </ul>

                <div className="mt-6 border-t border-white/10 pt-5 text-xs text-[#B2C0D4]">
                  <p className="font-mono-tech text-[11px] text-white uppercase">
                    WhatsApp Channel
                  </p>
                  <p className="mt-1">{SITE_CONFIG.whatsappPlaceholder}</p>
                </div>
                <div className="mt-5 border-t border-white/10 pt-5 text-xs text-[#B2C0D4]">
                  <p className="font-mono-tech text-[11px] text-white uppercase">Social Links</p>
                  <p className="mt-1">[OFFICIAL SOCIAL LINKS]</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
