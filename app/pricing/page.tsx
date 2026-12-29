import { CallCheck } from "@/components/bigtype/CallCheck";
import { OtherPrices, Price } from "@/components/bigtype/Price";
import { Questions } from "@/components/bigtype/Questions";
import { NOT_INCLUDED, TOOL_COSTS } from "@/content/offer";
import { PRICING } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Price",
  description: PRICING.metaDescription,
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <Price as="h1" />
      <OtherPrices />
      <section data-surface="light" className="big-math" aria-labelledby="extra-title">
        <div className="wrap big-split">
          <h2 id="extra-title" className="big-h2">
            What&apos;s not in it.
          </h2>
          <div className="big-extra">
            <p>
              Phone and form tools cost about {TOOL_COSTS} a month on top. You pay those companies directly and you own
              the accounts.
            </p>
            <p>{NOT_INCLUDED}</p>
          </div>
        </div>
      </section>
      <Questions />
      <CallCheck />
    </>
  );
}
