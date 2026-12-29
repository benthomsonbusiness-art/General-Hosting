import { JsonLd } from "@/components/util/JsonLd";
import { FAQ } from "@/content/offer";
import { faqJsonLd } from "@/lib/seo";

export function Questions() {
  return (
    <section id="questions" className="hc-band" data-surface="light" aria-labelledby="questions-title">
      <JsonLd data={faqJsonLd(FAQ)} />
      <div className="wrap hc-questions">
        <h2 id="questions-title" className="hc-h2">
          Fair questions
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
