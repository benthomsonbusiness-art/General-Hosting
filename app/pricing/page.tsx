import Link from "next/link";
import { PricingList, PricingNotes } from "@/components/offer/Pricing";
import { HelpCta } from "@/components/layout/HelpCta";
import { Container, Section } from "@/components/layout/Section";
import { Breadcrumbs } from "@/components/nav/Breadcrumbs";
import { offer } from "@/content/offer";
import { pageMetadata } from "@/lib/seo";
import { CTA_HREF } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "Temporant pricing: a free booking audit, one setup fee, and monthly care. No other fees. You can stop after the audit.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <Section labelledBy="pricing-title">
      <Container>
        <Breadcrumbs items={[{ name: "Pricing", path: "/pricing" }]} />
        <h1 id="pricing-title" className="h1 mt-6 max-w-[16ch]">
          Pricing
        </h1>
        <p className="lead mt-5 max-w-[40rem] text-muted">
          Three fees. The audit is free, setup is a single fee, and care is monthly. You can stop after the audit.
        </p>
        <div id="pricing" className="mt-10">
          <PricingList />
          <PricingNotes />
        </div>
        <p className="mt-8 text-[15px] text-muted">
          Questions go to{" "}
          <a className="underline underline-offset-4" href={`mailto:${offer.inquiryEmail}`}>
            {offer.inquiryEmail}
          </a>
          .
        </p>
        <HelpCta />
        <p className="mt-4">
          <Link href={CTA_HREF} className="text-link inline-flex min-h-11 items-center text-[15px]">
            Request a booking audit
          </Link>
        </p>
      </Container>
    </Section>
  );
}
