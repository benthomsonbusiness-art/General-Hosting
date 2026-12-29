import type { Faq } from "./approach.ts";

/** Every public price lives here. Change a number once and the whole site follows. */
export const SETUP_PRICE = "$750";
export const SETUP_HALF = "$375";
export const CARE_PRICE = "$99";
export const SWITCH_ON_PRICE = "$350";
export const CUSTOM_FROM_PRICE = "$1,500";
export const TOOL_COSTS = "$20 to $55";

export const PRICES = [CUSTOM_FROM_PRICE, SETUP_PRICE, SETUP_HALF, CARE_PRICE, SWITCH_ON_PRICE, TOOL_COSTS];

export type TimelineStep = { time: string; title: string; body: string; cold: boolean };

/** Red steps are the missed call. Blue steps are the job that comes back. */
export const TIMELINE: TimelineStep[] = [
  {
    time: "2:14",
    title: "The phone rings. You're under a sink.",
    body: "It rings the way it always has. If you pick up, nothing else happens.",
    cold: false,
  },
  {
    time: "2:14",
    title: "A text goes out in your name.",
    body: "You approve the wording once, before we switch it on. It never makes up a price or a time.",
    cold: false,
  },
  {
    time: "2:16",
    title: "They tell you what's wrong.",
    body: "Their reply lands on your phone, next to their number.",
    cold: true,
  },
  {
    time: "2:18",
    title: "They pick a time from your booking link.",
    body: "The link only offers times you left open on your calendar.",
    cold: true,
  },
  {
    time: "2:19",
    title: "It's on your calendar.",
    body: "Call them back if you want to. You don't have to.",
    cold: true,
  },
];

export const SETUP_ITEMS = [
  "Business phone app set up in your name",
  "Missed-call and after-hours texts",
  "Booking link tied to your calendar",
  "One web form with an instant reply",
  "Phone company paperwork, done with you",
  "Ten test calls while you watch",
  "First month of care",
];

export const OPTIONS: { name: string; price: string; unit: string; body: string }[] = [
  {
    name: "Already on Jobber, Housecall Pro or Quo?",
    price: SWITCH_ON_PRICE,
    unit: "once",
    body: "You may already be able to do this with what you pay for. We switch it on, test it with ten calls and leave you a one-page guide.",
  },
  {
    name: "Care, only if you want it",
    price: CARE_PRICE,
    unit: "a month",
    body: "Weekly checks, fixes when something stops, and a monthly count of the calls that got a text. Cancel any month.",
  },
  {
    name: "More than one location, or a long quote process",
    price: "From " + CUSTOM_FROM_PRICE,
    unit: "once",
    body: "You get a written scope and a fixed price before any work starts.",
  },
];

export const NOT_INCLUDED =
  "We don't answer your calls, run ads, send marketing blasts or build websites. Support is on business days, not evenings or weekends.";

export const FAQ: Faq[] = [
  {
    q: "Doesn't Jobber already do this?",
    a:
      "Yes, as a paid add-on. If you're on Jobber, use theirs and we'll set it up for a flat " +
      SWITCH_ON_PRICE +
      ". Our setup is for shops that don't want to change how they run.",
  },
  {
    q: "Couldn't I set this up myself?",
    a: "You could. You're paying us to do the phone company forms, connect the form and calendar, and test it until it works.",
  },
  {
    q: "What if it breaks at 7 at night?",
    a: "Your phone still rings and voicemail still works. You lose the automatic text until we fix it the next business day.",
  },
  {
    q: "Do I keep my number?",
    a: "That's the plan. We check it with your phone company before you pay anything.",
  },
  {
    q: "How long does it take?",
    a: "Setup is quick. The phone companies have to approve business texting first, which often takes days and can take weeks.",
  },
  {
    q: "What else will I pay?",
    a:
      "The phone and form tools cost about " +
      TOOL_COSTS +
      " a month. You pay those companies directly, and the accounts are yours.",
  },
];
