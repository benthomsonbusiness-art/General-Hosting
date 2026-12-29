/** Copy for the one-off pages. Short and plain on purpose: pictures and the workflows carry the rest. */

export const HOME = {
  metaDescription:
    "Miss a call on a job and your customer gets a text right away with a link to book. Missed-call text-back for plumbing, heating and home service shops.",
  problems: [
    { q: "Calls missed while you're coaching a class or with a client", workflowId: "missed-call-text-back" },
    { q: "Website leads that wait hours for an answer", workflowId: "web-lead-booking" },
    { q: "Classes, calls and appointments people forget", workflowId: "appointment-reminders" },
  ],
  how: {
    steps: [
      { title: "Rules", body: "Checks your schedule and what you offer." },
      { title: "AI", body: "Writes a short reply with real open times." },
      { title: "Human in the loop", body: "You approve from your phone in one tap." },
      { title: "Booked", body: "The spot lands on your calendar." },
    ],
    own: "It runs in your own accounts. Everything we set up belongs to you.",
  },
};

export const CTA = {
  headline: "Tell us where bookings slip.",
};

export const SERVICES_HUB = {
  metaDescription:
    "Explore three booking workflows Temporant can build in n8n or Zapier for gyms, studios, and service businesses: missed calls, web leads, and reminders.",
  dek: "We build booking and follow-up workflows in n8n or Zapier around the tools your business uses.",
};

export const INDUSTRIES_HUB = {
  metaDescription:
    "Booking tools for gyms, fitness studios, recruiting teams, event companies, landscaping and home services: missed call text-back and class reminders.",
  dek: "Built for gyms, studios and service businesses.",
};

export const WORKFLOWS_PAGE = {
  metaDescription:
    "See example booking and follow-up workflows for missed calls, web inquiries, and appointment reminders. Your team approves messages before sending.",
  title: "See how each one works",
  dek: "Examples of workflows we can build in n8n or Zapier. Your team approves messages before sending.",
  listHeading: "The three workflows",
  open: "Open this workflow",
  stubs: {
    ai: "Not sure: goes to your team, nothing sent",
    human: "Not approved: nothing sent",
  },
  internalOnly: "Only you see this, so no approval needed.",
  fits: "Fits:",
  service: "Service:",
  decides: {
    heading: "Human in the loop",
    expires: "If nobody answers:",
    closing: "Nothing goes out until you approve it.",
  },
  steps: {
    heading: "Step by step",
    check: "Guardrail:",
    alternatives: "Other tools to check:",
    uses: "Uses:",
  },
  exits: {
    manual: "If the AI isn't sure, your team handles it directly.",
    rejected: "If you skip it, nothing is sent.",
    expired: "If nobody approves in time, nothing is sent.",
  },
  closing: "Want this for your business?",
  previous: "Previous",
  next: "Next",
  all: "All three",
};

export const APPROACH_PAGE = {
  metaDescription:
    "How setup works: we look at how you book today, write the texts with you, run two weeks of practice tests and hand everything over to your team.",
  dek: "We look at how you book today, write the texts with you, test it for two weeks, then hand it over.",
};

export const ABOUT = {
  metaDescription:
    "Temporant is based in Morristown, New Jersey and helps gyms, studios and service businesses book more clients with simple texts you approve first.",
  dek: "We help gyms, studios and service businesses book more of the people who reach out.",
  approach:
    "Every missed call and new inquiry deserves a quick, real answer. We build workflows in n8n or Zapier that use your schedule to draft replies. Your team approves each text before it goes out.",
  where: "Based in Morristown, New Jersey. Working with gyms and service businesses in person and remotely.",
};

export const CONTACT = {
  metaDescription:
    "Get a free 15-minute call check from Temporant. We count last week's missed calls with you and say plainly if missed-call text-back is not worth it.",
  dek: "Fifteen minutes, free. If you miss fewer than about five calls a week, we'll tell you to keep your money.",
  next: [
    "We go through last week's call log with you and count what got missed.",
    "We check whether the tools you already pay for can text people back.",
    "You get a straight answer on whether setup is worth it, and what it costs.",
  ],
};

export const PRICING = {
  metaDescription:
    "What missed-call text-back costs with Temporant: one setup price, half to start and half after it works, optional monthly care, and what is not included.",
};

export const SEARCH_PAGE = {
  metaDescription:
    "Search Temporant for missed call text-back, instant booking for website leads, class and appointment reminders, industries and how setup works.",
};

export const TESTIMONIALS_PAGE = {
  metaDescription:
    "Read how Blessinger Entertainment uses Temporant to handle booking and calendar scheduling, with examples of the software a booking workflow can use.",
  dek: "What clients say.",
  empty: "Client stories will appear here soon. Request an audit to walk through how it works.",
};

export const HOW_IT_WORKS = {
  metaDescription:
    "See how Temporant audits, builds, and tests your custom booking workflow in n8n or Zapier, then hands it over to your team with an ongoing care option.",
  statement: "We check how you book today, build and test the workflow in n8n or Zapier, then hand it over to your team.",
};
