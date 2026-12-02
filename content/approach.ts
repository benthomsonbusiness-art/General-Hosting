import { MONTHLY_MAINTENANCE_PRICE, WORKFLOW_START_PRICE } from "./engagements.ts";

export type Faq = { q: string; a: string };

export const PRINCIPLES: { title: string; short: string }[] = [
  { title: "Checks first, then writes", short: "Your area and schedule, every time." },
  { title: "AI only writes drafts", short: "It never sends anything." },
  { title: "You approve every text", short: "One tap from your phone." },
  { title: "You own everything", short: "It runs in your accounts." },
  { title: "Clear instructions", short: "Your team knows how it works." },
];

export const METHOD: { title: string; line: string; happens: string; see: string; approve: string }[] = [
  {
    title: "Look",
    line: "How you book today",
    happens: "We watch how calls and leads come in, and where they slip.",
    see: "A short list of what to fix first.",
    approve: "The list.",
  },
  {
    title: "Plan",
    line: "Write the texts with you",
    happens: "We write every text with you and decide when you approve.",
    see: "Every text, in plain words.",
    approve: "The wording.",
  },
  {
    title: "Test",
    line: "Two weeks of practice runs",
    happens: "Two weeks of practice runs. Nothing goes to customers.",
    see: "What it would have sent.",
    approve: "Going live.",
  },
  {
    title: "Go live",
    line: "It's yours",
    happens: "Your team uses it, with us on hand.",
    see: "Simple instructions for your team.",
    approve: "Whether we stay on to look after it.",
  },
];

/** Links the four steps to the three stages. */
export const STAGES_NOTE = "Look and Plan happen in the booking audit. Test and Go live happen in setup.";

export const APPROACH_FAQ: Faq[] = [
  {
    q: "Do I have to buy everything?",
    a: "No. Start with the audit. You can stop there if nothing is worth setting up.",
  },
  {
    q: "How much of my time does it take?",
    a: "We start with a short conversation about how you book today. If you go ahead with setup, someone on your team approves test messages before launch.",
  },
  {
    q: "What if it doesn't work for us?",
    a: "Your office keeps working the old way while we test, so nothing is lost.",
  },
  {
    q: "Can I keep my phone number and booking software?",
    a: "Tell us what you use today. In the free audit, we check which tools and numbers can stay in place and flag any changes before quoting setup.",
  },
  {
    q: "What if nobody is free to approve a reply?",
    a: "Choose who gets the approval, such as the owner or front desk. In the missed-call example, unanswered drafts are flagged for a callback after ten minutes. We agree on the handoff with you during setup.",
  },
  {
    q: "What does it cost?",
    a: "The booking audit is free. Small workflows start at " + WORKFLOW_START_PRICE + ". You get a setup quote before you decide. Ongoing maintenance and routine changes are " + MONTHLY_MAINTENANCE_PRICE + " per month.",
  },
];
