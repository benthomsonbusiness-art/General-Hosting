import Link from "next/link";
import { OPTIONS, SETUP_ITEMS, SETUP_PRICE } from "@/content/offer";
import { CTA_HREF, CTA_LABEL } from "@/lib/site";

/** The price across the full screen. It is the page title on /pricing. */
export function Price({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="price" data-surface="light" className="big-price" aria-labelledby="price-title">
      <div className="wrap">
        <Heading id="price-title">
          {SETUP_PRICE} <span className="sr-only">to set up, once</span>
        </Heading>
        <div className="big-price-grid">
          <div>
            <p>
              Once, for the whole setup. Half to start, half after you&apos;ve seen it work on your own phone. Every
              account is in your name.
            </p>
            <Link href={CTA_HREF} className="btn btn-primary">
              {CTA_LABEL}
            </Link>
          </div>
          <ul>
            {SETUP_ITEMS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function OtherPrices() {
  return (
    <section data-surface="light" className="big-options" aria-labelledby="options-title">
      <div className="wrap">
        <h2 id="options-title" className="sr-only">
          Other prices
        </h2>
        <ul>
          {OPTIONS.map((option) => (
            <li key={option.name}>
              <strong>
                {option.price} <span>{option.unit}</span>
              </strong>
              <h3>{option.name}</h3>
              <p>{option.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
