import { Bill } from "@/components/hotcold/Bill";
import { CallCheck } from "@/components/hotcold/CallCheck";
import { Questions } from "@/components/hotcold/Questions";
import { NOT_INCLUDED, OPTIONS, SETUP_PRICE, TOOL_COSTS } from "@/content/offer";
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
      <section data-surface="dark" className="hc-price-top" aria-labelledby="pricing-title">
        <div className="wrap">
          <h1 id="pricing-title" className="hc-h1">
            {SETUP_PRICE}, once. Half after it works.
          </h1>
          <p className="hc-lead">
            If it isn&apos;t working within 30 days of the phone companies approving your texts, you get your money
            back. If they won&apos;t approve you, same thing.
          </p>
        </div>
      </section>

      <section data-surface="light" className="hc-band" aria-labelledby="bill-title">
        <div className="wrap hc-price-grid">
          <div>
            <h2 id="bill-title" className="hc-h2">
              What&apos;s on the bill
            </h2>
            <p>
              Phone and form tools cost about {TOOL_COSTS} a month on top. You pay those companies directly and you own
              the accounts.
            </p>
            <p>{NOT_INCLUDED}</p>
          </div>
          <Bill />
        </div>
      </section>

      <section data-surface="light" className="hc-band hc-run" aria-labelledby="options-title">
        <div className="wrap">
          <h2 id="options-title" className="hc-h2">
            Other prices
          </h2>
          <dl className="hc-options">
            {OPTIONS.map((option) => (
              <div key={option.name}>
                <dt>{option.name}</dt>
                <dd className="hc-option-price">
                  {option.price} <span>{option.unit}</span>
                </dd>
                <dd>{option.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Questions />
      <CallCheck />
    </>
  );
}
