import { PageMeta } from '../components/PageMeta';
import { SITE_CONFIG } from '../data/siteData';

export function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description="Read how Digital Marketing Sword handles inquiries, website analytics, and privacy preferences."
      />
      <section className="bg-[#F4F7FB] pt-32 pb-20 text-[#07152E] lg:pt-36 lg:pb-28">
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <p className="text-xs font-semibold text-[#1266F1]">Legal</p>
          <h1 className="font-display mt-3 text-4xl font-extrabold text-[#07152E]">
            Privacy Policy
          </h1>
          <p className="mt-3 text-xs text-[#475569]">
            Template policy for {SITE_CONFIG.brandName} · Replace bracketed placeholders with legal
            counsel-approved details before live launch.
          </p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#334155]">
            <section>
              <h2 className="font-display text-xl font-bold text-[#07152E]">1. Information We Collect</h2>
              <p className="mt-2">
                When you submit an inquiry form, we may collect your name, company name, email
                address, phone number, website URL, industry, requested services, budget range, and
                project description solely to respond to your enquiry.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#07152E]">2. Analytics &amp; Tracking</h2>
              <p className="mt-2">
                No third-party advertising pixels or fake tracking identifiers are active in this
                build. Configure your official analytics and consent banner before production
                deployment.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#07152E]">3. Contact for Privacy Requests</h2>
              <p className="mt-2">
                Email: {SITE_CONFIG.contactEmail} · Address: {SITE_CONFIG.contactAddress}
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
