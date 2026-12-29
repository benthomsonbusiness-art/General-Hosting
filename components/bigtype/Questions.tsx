import { JsonLd } from "@/components/util/JsonLd";
import { FAQ } from "@/content/offer";
import { faqJsonLd } from "@/lib/seo";

export function Questions() {
  return (
    <section id="questions" className="big-band" data-surface="light" aria-labelledby="questions-title">
      <JsonLd data={faqJsonLd(FAQ)} />
      <div className="wrap big-faq">
        <h2 id="questions-title" className="big-h2">
          Straight answers.
        </h2>
        <div>
          {FAQ.map((item, index) => (
            <details key={item.q} open={index === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
