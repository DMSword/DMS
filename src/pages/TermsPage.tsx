import { PageMeta } from '../components/PageMeta';
import { SITE_CONFIG } from '../data/siteData';

export function TermsPage() {
  return (
    <>
      <PageMeta
        title="Terms & Conditions"
        description="Review the Terms & Conditions governing the use of the Digital Marketing Sword website."
      />
      <section className="bg-[#F4F7FB] pt-32 pb-20 text-[#07152E] lg:pt-36 lg:pb-28">
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <p className="text-xs font-semibold text-[#1266F1]">Legal</p>
          <h1 className="font-display mt-3 text-4xl font-extrabold text-[#07152E]">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-xs text-[#475569]">
            Template terms for {SITE_CONFIG.brandName} · Review with qualified legal counsel prior
            to public launch.
          </p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#334155]">
            <section>
              <h2 className="font-display text-xl font-bold text-[#07152E]">1. Use of Website</h2>
              <p className="mt-2">
                Content across this site provides general information about our digital marketing
                services and approach. Demonstration metrics and sample case studies are clearly
                labelled as illustrative and do not represent guaranteed campaign outcomes.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#07152E]">2. Intellectual Property</h2>
              <p className="mt-2">
                The {SITE_CONFIG.brandName} name, mascot character, logo artwork, and site copy are
                owned by {SITE_CONFIG.brandName} and may not be reproduced without written
                permission.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#07152E]">3. Contact</h2>
              <p className="mt-2">
                For terms inquiries, contact {SITE_CONFIG.contactEmail} or {SITE_CONFIG.contactPhone}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
