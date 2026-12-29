import Link from "next/link";
import { BookedIcon, MissedIcon } from "@/components/bigtype/CallIcons";
import { CallCheck } from "@/components/bigtype/CallCheck";
import { MissedCallMath } from "@/components/bigtype/MissedCallMath";
import { OtherPrices, Price } from "@/components/bigtype/Price";
import { Questions } from "@/components/bigtype/Questions";
import { Steps } from "@/components/bigtype/Steps";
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
      <section data-surface="dark" className="big-hero" aria-labelledby="home-title">
        <div className="wrap">
          <h1 id="home-title">
            Miss the call.{" "}
            <span className="big-chip" aria-hidden>
              <i>
                <MissedIcon />
              </i>
              Missed, 2:14
            </span>{" "}
            Keep{" "}
            <span className="big-chip big-chip-booked" aria-hidden>
              <i>
                <BookedIcon />
              </i>
              Booked, 2:19
            </span>{" "}
            the job.
          </h1>
          <div className="big-hero-foot">
            <p>
              When you can&apos;t pick up, your caller gets a text from your business and picks a time you left open.
              You finish what you&apos;re doing.
            </p>
            <Link href={CTA_HREF} className="btn btn-primary">
              {CTA_LABEL}
            </Link>
          </div>
        </div>
      </section>

      <Steps />
      <MissedCallMath />
      <Price />
      <OtherPrices />

      {QUOTE ? (
        <section data-surface="dark" className="big-quote" aria-label="What a client says">
          <figure className="wrap">
            <blockquote>“{QUOTE.quote}”</blockquote>
            <figcaption>
              {QUOTE.role}, {QUOTE.company}
              {QUOTE.location ? ", " + QUOTE.location : ""}. An events booking project, not a plumbing one.
            </figcaption>
          </figure>
        </section>
      ) : null}

      <Questions />
      <CallCheck />
    </>
  );
}
