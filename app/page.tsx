import {
  ArrowDown, ArrowRight, CalendarCheck, Check, ClipboardList, FormInput,
  MessageCircle, PhoneMissed, Workflow, Wrench,
} from "lucide-react";
import Link from "next/link";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { LeadLeakCalculator } from "@/components/home/LeadLeakCalculator";
import { MONTHLY_MAINTENANCE_PRICE, WORKFLOW_START_PRICE } from "@/content/engagements";
import { HOME } from "@/content/pages";
import { TESTIMONIALS } from "@/content/testimonials";
import { pageMetadata } from "@/lib/seo";
import { CTA_HREF, CTA_LABEL, SITE_NAME } from "@/lib/site";
import "./home.css";

export const metadata = pageMetadata({
  title: SITE_NAME + " | Booking and Follow-up Automation",
  absoluteTitle: true,
  description: HOME.metaDescription,
  path: "/",
});

const QUOTE = TESTIMONIALS[0];

const EXAMPLES = [
  {
    icon: PhoneMissed, tone: "call", slug: "missed-call-text-back",
    title: "Follow up on missed calls",
    moment: "Missed call → reply drafted",
    detail: "Prepare a reply with available times for your team to review.",
  },
  {
    icon: FormInput, tone: "form", slug: "web-lead-booking",
    title: "Respond to new web leads",
    moment: "New inquiry → time offered",
    detail: "Use the form response and your calendar to prepare a relevant follow-up.",
  },
  {
    icon: CalendarCheck, tone: "calendar", slug: "appointment-reminders",
    title: "Send appointment reminders",
    moment: "Upcoming visit → reminder ready",
    detail: "Prepare reminders for upcoming appointments and review them before they go out.",
  },
];

const OFFER = [
  {
    icon: ClipboardList, name: "Booking audit", price: "Free",
    detail: "Find where inquiries stall and get a recommended first workflow.",
  },
  {
    icon: Workflow, name: "Build and test", price: "From " + WORKFLOW_START_PRICE,
    detail: "We scope a small workflow, connect your tools, and test it with your team.",
  },
  {
    icon: Wrench, name: "Handover and care", price: MONTHLY_MAINTENANCE_PRICE + "/month",
    detail: "Your team gets a handover. Monthly care covers maintenance and routine changes.",
  },
];

export default function HomePage() {
  return (
    <>
      <section data-surface="dark" className="hero-stage booking-hero" aria-labelledby="home-title">
        <div className="hero-grid" aria-hidden />
        <div className="wrap booking-hero-layout">
          <div className="booking-hero-copy">
            <h1 id="home-title" className="display booking-headline">
              Turn more inquiries into <span>booked appointments.</span>
            </h1>
            <p className="lead">
              Temporant builds and maintains n8n and Zapier workflows that connect your phone, forms, and calendar.
            </p>
            <div className="booking-hero-actions">
              <Link href={CTA_HREF} className="btn btn-primary">{CTA_LABEL}</Link>
              <a href="#workflow-example" className="btn btn-secondary">
                See an example workflow <ArrowDown size={16} aria-hidden />
              </a>
            </div>
          </div>

          <figure id="workflow-example" tabIndex={-1} className="booking-example">
            <figcaption>
              <span>Example workflow we can build</span>
              <span><Workflow size={16} aria-hidden /> Built in n8n or Zapier</span>
            </figcaption>
            <ol className="booking-path">
              <li>
                <div className="booking-beat"><PhoneMissed aria-hidden size={18} /><span>Missed call</span></div>
                <div className="booking-fragment booking-voicemail">
                  <div className="booking-wave" aria-hidden>
                    {[11, 19, 28, 16, 35, 43, 26, 17, 31, 22, 15, 8].map((height, i) => (
                      <span key={i} style={{ height }} />
                    ))}
                  </div>
                  <p>“Do you have any openings for an intro class?”</p>
                </div>
              </li>
              <li>
                <div className="booking-beat"><MessageCircle aria-hidden size={18} /><span>Follow-up</span></div>
                <div className="booking-fragment booking-followup">
                  <p>“We have a spot tomorrow at 6 a.m. Does that work?”</p>
                  <span><Check size={15} aria-hidden /> Owner approves before sending</span>
                </div>
              </li>
              <li>
                <div className="booking-beat"><CalendarCheck aria-hidden size={18} /><span>Booked</span></div>
                <div className="booking-fragment booking-confirmation">
                  <p>Caller chooses 6 a.m. Your team confirms the hold.</p>
                  <div>
                    <span>Tomorrow · 6:00 a.m.</span>
                    <strong>Strength intro</strong>
                    <span><Check size={15} aria-hidden /> Confirmed in the client’s calendar</span>
                  </div>
                </div>
              </li>
            </ol>
          </figure>
        </div>
      </section>

      {QUOTE ? (
        <section data-surface="light" className="booking-proof" aria-label="Client testimonial">
          <div className="wrap booking-proof-inner">
            <div>
              <h2>{QUOTE.company}</h2>
              {QUOTE.project ? <p>{QUOTE.project}</p> : null}
            </div>
            <figure>
              <blockquote>“{QUOTE.quote}”</blockquote>
              <figcaption>{QUOTE.role}{QUOTE.location ? " · " + QUOTE.location : ""}</figcaption>
              <Link href="/testimonials" className="booking-link">Read the testimonial <ArrowRight size={16} aria-hidden /></Link>
            </figure>
          </div>
        </section>
      ) : null}

      <section data-surface="light" className="booking-workflows" aria-labelledby="workflows">
        <div className="wrap">
          <h2 id="workflows" className="h2">Where we can help you book more</h2>
          <ul className="booking-card-grid">
            {EXAMPLES.map(({ icon: Icon, tone, slug, title, moment, detail }) => (
              <li key={slug}>
                <Link href={"/workflows/" + slug} className="booking-card" data-tone={tone}>
                  <div className="booking-card-art">
                    <Icon size={34} strokeWidth={1.6} aria-hidden />
                    <span>{moment}</span>
                  </div>
                  <div className="booking-card-copy">
                    <h3>{title}</h3>
                    <p>{detail}</p>
                    <span>See how it works <ArrowRight size={16} aria-hidden /></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="booking-other">Have another workflow in mind? <Link href={CTA_HREF} className="booking-link">Tell us about it <ArrowRight size={16} aria-hidden /></Link></p>
        </div>
      </section>

      <section data-surface="dark" className="booking-process" aria-labelledby="engagement">
        <div className="wrap">
          <h2 id="engagement" className="h2">From audit to a workflow you own</h2>
          <p className="booking-process-intro">We check which tools fit during the audit and build the workflow in accounts your team controls.</p>
          <ol className="booking-card-grid">
            {OFFER.map(({ icon: Icon, name, price, detail }) => (
              <li key={name} className="booking-price">
                <Icon size={24} strokeWidth={1.6} aria-hidden />
                <h3>{name}</h3>
                <strong>{price}</strong>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
          <Link href="/how-it-works" className="btn btn-secondary mt-7">See the process and pricing</Link>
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
