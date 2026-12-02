import { InquiryForm } from "@/components/forms/InquiryForm";
import { HardwareFrame } from "@/components/media/HardwareFrame";
import { PricingList, PricingNotes } from "@/components/offer/Pricing";
import { Breadcrumbs } from "@/components/nav/Breadcrumbs";
import { offer } from "@/content/offer";
import { CONTACT } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { SITE_LOCALITY } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: CONTACT.metaDescription,
  path: "/contact",
});

const INQUIRY_LIVE = process.env.NEXT_PUBLIC_INQUIRY_LIVE === "1";
const MAILTO = `mailto:${offer.inquiryEmail}?subject=Booking%20audit%20request`;

export default function ContactPage() {
  return (
    <section data-surface="dark" className="bg-obsidian">
      <div className="grid lg:grid-cols-12">
        <div className="px-5 py-10 sm:px-8 lg:col-span-5 lg:py-16 lg:pr-10 lg:pl-[max(1.25rem,calc((100vw-84rem)/2+1.25rem))]">
          <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
          <h1 id="contact-title" className="h1 mt-6">
            Request a booking audit
          </h1>
          <p className="mt-4 text-muted">{CONTACT.dek}</p>
          <ul className="mt-8 space-y-2 text-[15px] text-muted">
            {CONTACT.next.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
          <div id="pricing" className="mt-10">
            <h2 className="h3">What it costs</h2>
            <div className="mt-5">
              <PricingList columns="grid-cols-1" />
            </div>
            <PricingNotes />
          </div>
          <p className="mt-8 text-[15px] text-muted">{SITE_LOCALITY}</p>
          <div className="mt-8 hidden lg:block">
            <HardwareFrame
              src="/images/key-hero.jpg"
              alt="A copper push key set into a dark machined panel."
              width={2400}
              height={1030}
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </div>
        <div data-surface="light" className="bg-ivory px-5 py-10 text-ink sm:px-8 lg:col-span-7 lg:px-16 lg:py-16">
          {INQUIRY_LIVE ? (
            <div className="max-w-[40rem]">
              <InquiryForm />
            </div>
          ) : (
            <div className="max-w-[40rem]">
              <h2 className="h2">Email {offer.inquiryEmail}</h2>
              <p className="mt-4 text-[15px] text-slate">
                Ben reads every note. Write {offer.inquiryEmail} and he will reply personally.
              </p>
              <a href={MAILTO} className="btn btn-primary mt-8">
                Email {offer.inquiryEmail}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
