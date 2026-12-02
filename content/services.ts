import { CTA_HREF, CTA_LABEL } from "../lib/site.ts";
import type { Faq } from "./approach.ts";

export type Photo = { src: string; alt: string; position: string };

export type Service = {
  slug: string;
  name: string;
  kind: "flagship" | "secondary";
  summary: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  dek: string;
  cta: { label: string; href: string };
  areas: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  workflowIds: string[];
  faqs: Faq[];
  keywords: string[];
};

const SETUP: Service["steps"] = [
  { title: "Look", body: "How you book today" },
  { title: "Plan", body: "Write the texts with you" },
  { title: "Test", body: "Two weeks of practice runs" },
  { title: "Go live", body: "It's yours" },
];

const CTA = { label: CTA_LABEL, href: CTA_HREF };

export const SERVICES: Service[] = [
  {
    slug: "missed-calls",
    name: "Missed call text-back",
    kind: "flagship",
    summary: "Prepare a reply when a call goes unanswered.",
    metaTitle: "Missed call text-back for gyms and service businesses",
    metaDescription:
      "Temporant can build a workflow that drafts a reply with available times after a missed call. Your team reviews and approves each text before it goes out.",
    h1: "Stop losing bookings to missed calls",
    dek: "We connect your phone and calendar so missed calls can trigger a draft with available times. Your team approves the text before it goes out.",
    cta: CTA,
    areas: [
      { title: "Draft a reply", body: "Give your team something ready to review." },
      { title: "Real open times", body: "Pulled straight from your calendar." },
      { title: "During classes or after hours", body: "Set when missed calls should trigger a draft." },
      { title: "You approve", body: "One tap from your phone." },
    ],
    steps: SETUP,
    workflowIds: ["missed-call-text-back"],
    faqs: [
      {
        q: "Does it text people without asking me?",
        a: "No. Every text comes to your phone first so you can approve or edit it.",
      },
      {
        q: "Do I need a new phone number?",
        a: "We check your phone provider and number in the audit to see what can stay in place.",
      },
      {
        q: "What if nobody approves in time?",
        a: "Your team gets a heads-up to call back directly, and nothing goes out on its own.",
      },
    ],
    keywords: ["missed call", "text back", "gym", "studio", "after hours", "voicemail"],
  },
  {
    slug: "instant-booking",
    name: "Instant booking for web leads",
    kind: "secondary",
    summary: "Follow up with website inquiries using times from your calendar.",
    metaTitle: "Instant booking for web leads",
    metaDescription:
      "When someone fills out the form on your website, we check fit, find an open class or slot on your calendar and draft the text for you to approve.",
    h1: "Book web leads while they're still interested",
    dek: "When someone fills out your trial, consult or quote form, we match an open time on your calendar and draft the text. Your team approves the message. The lead chooses a time before the booking is confirmed.",
    cta: CTA,
    areas: [
      { title: "Fit check", body: "Matches your classes, area or roles." },
      { title: "Right calendar", body: "Picks the right coach or team member." },
      { title: "Open time", body: "Pulled live from your schedule." },
      { title: "Booked for you", body: "Added to your calendar with the source." },
    ],
    steps: SETUP,
    workflowIds: ["web-lead-booking"],
    faqs: [
      {
        q: "Which calendars and tools does it work with?",
        a: "Google Calendar and Calendly are examples. We check the tools you use and what they can share during the audit.",
      },
      {
        q: "What if an inquiry isn't a clear fit?",
        a: "It goes straight to your inbox so you can reply personally.",
      },
      {
        q: "Can I call them instead of texting?",
        a: "Yes. Every approval message lets you skip the text and call directly.",
      },
    ],
    keywords: ["online booking", "web leads", "trial class", "intro session", "schedule"],
  },
  {
    slug: "reminders",
    name: "Appointment reminders",
    kind: "secondary",
    summary: "Members and clients confirm by text, keeping classes and calendars full.",
    metaTitle: "Class and appointment reminders",
    metaDescription:
      "Before each class, call or visit, clients get a reminder text and reply YES to confirm. Recurring sessions stay full and changes show up early.",
    h1: "Keep classes and calendars full",
    dek: "Set up recurring class and appointment reminders so members reply YES to confirm, and last-minute changes open up spots early.",
    cta: CTA,
    areas: [
      { title: "Recurring classes", body: "Works for daily classes and 1-on-1 slots." },
      { title: "Reply YES", body: "Confirmed spots mark themselves." },
      { title: "Changes caught early", body: "Open spots go back to your waitlist." },
      { title: "You approve", body: "Review tomorrow's batch in one tap." },
    ],
    steps: SETUP,
    workflowIds: ["appointment-reminders"],
    faqs: [
      {
        q: "Can it handle recurring weekly classes?",
        a: "Yes. It reads tomorrow's class roster or appointment list every afternoon and prepares reminders for everyone booked.",
      },
      {
        q: "Will it reschedule someone on its own?",
        a: "No. Anyone asking to move is flagged for your front desk so you stay in control.",
      },
    ],
    keywords: ["appointment reminders", "class reminders", "recurring classes", "no-shows", "gym"],
  },
];

export const INTEGRATIONS = {
  heading: "Example tools we can check during the audit",
  note: "",
};

export function serviceHref(slug: string): string {
  return `/services/${slug}`;
}

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
