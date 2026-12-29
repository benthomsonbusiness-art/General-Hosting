import Link from "next/link";
import { Bill } from "@/components/hotcold/Bill";
import { CallCheck } from "@/components/hotcold/CallCheck";
import { PhoneDemo } from "@/components/hotcold/PhoneDemo";
import { Questions } from "@/components/hotcold/Questions";
import { SETUP_PRICE, TIMELINE } from "@/content/offer";
import { HOME } from "@/content/pages";
import { TESTIMONIALS } from "@/content/testimonials";
import { pageMetadata } from "@/lib/seo";
import { CTA_HREF, CTA_LABEL, SITE_NAME } from "@/lib/site";

export const metadata = pageMetadata({
  title: SITE_NAME + " | Missed-call text-back for plumbing and heating shops",
  absoluteTitle: true,
  description: HOME.metaDescription,
  path: "/",
});

const QUOTE = TESTIMONIALS[0];

export default function HomePage() {
  return (
    <>
      <section data-surface="dark" className="hc-hero" aria-labelledby="home-title">
        <div className="wrap hc-hero-grid">
          <div className="hc-hero-copy">
            <h1 id="home-title" className="hc-h1">
              Miss a call on a job? We text them back.
            </h1>
            <p className="hc-lead">
              Your customer gets a text while you still have a wrench in your hand. They pick a time. You see it when
              you come up for air.
            </p>
            <div className="hc-actions">
              <Link href={CTA_HREF} className="btn btn-primary">
                {CTA_LABEL}
              </Link>
              <Link href="/pricing" className="btn btn-secondary">
                {SETUP_PRICE} to set up
              </Link>
            </div>
          </div>
          <p className="hc-key">
            <strong>Red</strong> <span>is the call you missed.</span>
            <strong>Blue</strong> <span>is the job you kept.</span>
          </p>
          <PhoneDemo />
        </div>
      </section>

      <section id="how" data-surface="light" className="hc-band hc-run" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="hc-h2">
            One missed call, five minutes, one booked job
          </h2>
          <ol className="hc-pipe">
            {TIMELINE.map((step) => (
              <li key={step.title} data-cold={step.cold || undefined}>
                <time>{step.time}</time>
                <span className="hc-pipe-run" aria-hidden />
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="hc-note">Example timeline. Real replies depend on the customer.</p>
        </div>
      </section>

      <section id="price" data-surface="light" className="hc-band" aria-labelledby="price-title">
        <div className="wrap hc-price-grid">
          <div>
            <h2 id="price-title" className="hc-h2">
              The whole bill, before we start
            </h2>
            <p>
              Pay half to begin. Pay the other half after you&apos;ve watched ten test calls work. If it isn&apos;t
              working within 30 days of the phone companies approving your texts, you get your money back.
            </p>
            <p>
              <Link href="/pricing" className="hc-link">
                Other prices and what isn&apos;t included
              </Link>
            </p>
          </div>
          <Bill />
        </div>
      </section>

      <section data-surface="dark" className="hc-band hc-who" aria-labelledby="who-title">
        <div className="wrap hc-who-grid">
          <div>
            <h2 id="who-title" className="hc-h2">
              Whoever sets it up is who you deal with
            </h2>
            <p className="hc-lead">
              No call center and no ticket queue. We reply the next business day, not at midnight, and we&apos;d rather
              tell you that now.
            </p>
          </div>
          {QUOTE ? (
            <figure>
              <blockquote>“{QUOTE.quote}”</blockquote>
              <figcaption>
                {QUOTE.role}, {QUOTE.company}
                {QUOTE.location ? ", " + QUOTE.location : ""}. An events booking project, not a plumbing one.
              </figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      <Questions />
      <CallCheck />
    </>
  );
}
