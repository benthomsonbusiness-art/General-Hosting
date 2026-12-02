import { ArrowRight, CalendarCheck, Check, ClipboardList, Wrench } from "lucide-react";
import Link from "next/link";
import { ScopeSteps } from "@/components/graphics/Graphics";
import { ServiceArt } from "@/components/graphics/ServiceArt";
import { BookingPanel } from "@/components/home/BookingPanel";
import { HeroPhoneStage } from "@/components/home/HeroPhoneStage";
import { LeadLeakCalculator } from "@/components/home/LeadLeakCalculator";
import { RepoPanel } from "@/components/home/RepoPanel";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { MONTHLY_MAINTENANCE_PRICE, WORKFLOW_START_PRICE } from "@/content/engagements";
import { HOME } from "@/content/pages";
import { SERVICES } from "@/content/services";
import { TESTIMONIALS } from "@/content/testimonials";
import { pageMetadata } from "@/lib/seo";
import { CTA_HREF, CTA_LABEL, SITE_NAME } from "@/lib/site";
import "./home.css";

export const metadata = pageMetadata({
  title: `${SITE_NAME} | More Bookings for Gyms & Service Businesses`,
  absoluteTitle: true,
  description: HOME.metaDescription,
  path: "/",
});

const QUOTE = TESTIMONIALS[0];

const OFFER = [
  { icon: ClipboardList, price: "Free", detail: "Booking audit" },
  { icon: CalendarCheck, price: "From " + WORKFLOW_START_PRICE, detail: "Small workflow setup" },
  { icon: Wrench, price: MONTHLY_MAINTENANCE_PRICE + "/month", detail: "Maintenance and routine changes" },
];

const OWN_POINTS = [
  "The workflow runs in your accounts",
  "You keep your messages and settings",
  "Your team gets a guide for running it",
];

export default function HomePage() {
  return (
    <>
      <section data-surface="dark" className="hero-stage">
        <div className="hero-grid" aria-hidden />
        <div className="wrap relative z-10 py-8 sm:py-12 lg:py-18">
          <div className="home-hero-grid">
            <div className="min-w-0">
              <h1 className="display home-headline">
                Turn missed calls into <span>booked appointments.</span>
              </h1>
              <p className="home-lead lead mt-5 max-w-[35rem] text-muted">
                Booking automation for gyms, fitness studios, and service businesses. We draft replies to missed calls,
                follow up with web leads, and help confirm appointments. You approve the texts from your phone.
              </p>
              <div className="home-hero-actions mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
                <Link href={CTA_HREF} className="btn btn-primary">
                  {CTA_LABEL}
                </Link>
                <a href="#missed-call-demo" className="btn btn-secondary">
                  Try the missed-call demo
                </a>
              </div>
            </div>

            <HeroPhoneStage />
          </div>
        </div>
      </section>

      <section data-surface="dark" aria-label="Booking offer" className="home-offer">
        <div className="wrap">
          <ul>
            {OFFER.map(({ icon: Icon, price, detail }) => (
              <li key={detail}>
                <span className="home-offer-icon"><Icon size={20} strokeWidth={1.65} aria-hidden /></span>
                <div>
                  <p>{price}</p>
                  <span>{detail}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {QUOTE ? (
        <section data-surface="light" aria-labelledby="client-story" className="home-case">
          <div className="wrap home-case-grid">
            <div className="min-w-0">
              <h2 id="client-story" className="home-case-title">{QUOTE.company}</h2>
              {QUOTE.project ? <p className="mt-2 text-slate">{QUOTE.project}</p> : null}
              <figure className="home-case-quote">
                <blockquote>“{QUOTE.quote}”</blockquote>
                <figcaption>{QUOTE.role}{QUOTE.location ? " · " + QUOTE.location : ""}</figcaption>
              </figure>
              <Link href="/testimonials" className="home-inline-link">
                Read the testimonial <ArrowRight size={17} aria-hidden />
              </Link>
            </div>
            <BookingPanel />
          </div>
        </section>
      ) : null}

      <section data-surface="light" aria-labelledby="workflows" className="home-workflows">
        <div className="wrap py-12 lg:py-18">
          <h2 id="workflows" className="h2">See what we can set up</h2>
          <ul className="home-workflow-grid">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link href={"/workflows/" + service.workflowIds[0]} className="home-workflow-card">
                  <div className="home-workflow-art"><ServiceArt slug={service.slug} /></div>
                  <div className="home-workflow-body">
                    <div>
                      <h3>{service.name}</h3>
                      <p>{service.summary}</p>
                    </div>
                    <span aria-hidden><ArrowRight size={19} strokeWidth={1.7} /></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-surface="light" aria-labelledby="yours" className="border-t border-line bg-ivory text-ink">
        <div className="wrap py-14 lg:py-20">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="yours" className="h2">
                You own it.
              </h2>
              <ul className="mt-6 grid gap-3 text-ink">
                {OWN_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check aria-hidden size={18} strokeWidth={2.25} className="mt-1 shrink-0 text-gold-ink" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div data-surface="dark" className="min-w-0 lg:col-span-7">
              <RepoPanel />
            </div>
          </div>
        </div>
      </section>

      <section data-surface="dark" aria-labelledby="engagement" className="border-t border-line bg-forest">
        <div className="wrap py-14 lg:py-20">
          <div>
            <h2 id="engagement" className="h2">
              How we get started
            </h2>
            <div className="mt-10">
              <ScopeSteps />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/how-it-works" className="btn btn-secondary">
                See the process and pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section data-surface="dark" aria-labelledby="calculator" className="border-t border-line bg-obsidian">
        <div className="wrap py-14 lg:py-20">
          <LeadLeakCalculator />
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
