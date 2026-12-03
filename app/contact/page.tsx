import { InquiryForm } from "@/components/forms/InquiryForm";
import { Breadcrumbs } from "@/components/nav/Breadcrumbs";
import { CONTACT } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { CTA_LABEL, INQUIRY_EMAIL, SITE_LOCALITY } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: CONTACT.metaDescription,
  path: "/contact",
});

const INQUIRY_LIVE = process.env.NEXT_PUBLIC_INQUIRY_LIVE === "1" && Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim());

export default function ContactPage() {
  return (
    <section data-surface="dark" className="bg-obsidian">
      <div className="grid lg:grid-cols-12">
        <div className="px-5 py-10 sm:px-8 lg:col-span-5 lg:py-16 lg:pr-10 lg:pl-[max(1.25rem,calc((100vw-84rem)/2+1.25rem))]">
          <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
          <h1 id="contact-title" className="h1 mt-6">
            {CTA_LABEL}
          </h1>
          <p className="mt-4 text-muted">{CONTACT.dek}</p>
          <h2 className="h3 mt-8">What to expect</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] text-muted">
            {CONTACT.next.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-muted">{SITE_LOCALITY}</p>
        </div>
        <div data-surface="light" className="bg-ivory px-5 py-10 text-ink sm:px-8 lg:col-span-7 lg:px-16 lg:py-16">
          <div className="max-w-[40rem]">
            {INQUIRY_LIVE ? <InquiryForm /> : (
              <>
                <h2 className="h2">Contact our team</h2>
                <p className="mt-4">Include your business name, the tools you use, and where you think bookings slip.</p>
                <a href={"mailto:" + INQUIRY_EMAIL + "?subject=Free%20booking%20audit"} className="btn btn-primary mt-6">
                  Email our team about a free audit
                </a>
                <p className="mt-4 break-all">{INQUIRY_EMAIL}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
