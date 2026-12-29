import { InquiryForm } from "@/components/forms/InquiryForm";
import { CONTACT } from "@/content/pages";
import { CTA_LABEL, INQUIRY_EMAIL } from "@/lib/site";

const INQUIRY_LIVE =
  process.env.NEXT_PUBLIC_INQUIRY_LIVE === "1" && Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim());

const MAILTO = `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent("Free call check")}&body=${encodeURIComponent(
  "Name:\nBusiness and trade:\nBest number to reach you:\nRoughly how many calls you miss in a week:\n",
)}`;

/** The one way to get in touch: the form when it is switched on, email until then. */
export function CallCheck({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="call-check" className="hc-band hc-check" data-surface="dark" aria-labelledby="call-check-title">
      <div className="wrap hc-check-grid">
        <div>
          <Heading id="call-check-title" className="hc-h2">
            Let&apos;s count last week&apos;s missed calls
          </Heading>
          <p className="hc-lead">{CONTACT.dek}</p>
          <ul className="hc-expect">
            {CONTACT.next.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
        <div className="hc-check-panel" data-surface="light">
          {INQUIRY_LIVE ? (
            <InquiryForm />
          ) : (
            <>
              <h3 className="hc-h3">Send us a note</h3>
              <p>The email opens with four short questions already in it. Fill them in and send.</p>
              <a href={MAILTO} className="btn btn-primary">
                {CTA_LABEL}
              </a>
              <p className="hc-note">{INQUIRY_EMAIL}</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
