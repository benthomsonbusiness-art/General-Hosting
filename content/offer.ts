import type { Faq } from "./approach.ts";

/** Every public price lives here. Change a number once and the whole site follows. */
export const SETUP_PRICE = "$750";
export const SETUP_HALF = "$375";
export const CARE_PRICE = "$99";
export const SWITCH_ON_PRICE = "$350";
export const CUSTOM_FROM_PRICE = "$1,500";
export const TOOL_COSTS = "$20 to $55";

export const PRICES = [CUSTOM_FROM_PRICE, SETUP_PRICE, SETUP_HALF, CARE_PRICE, SWITCH_ON_PRICE, TOOL_COSTS];

/** The three steps on the homepage, in order: the missed call, the text, the booking. */
export const STEPS = [
  { title: "It rings.", body: "Same number, same phone. If you pick up, nothing else happens." },
  { title: "It texts.", body: "Your caller gets a text within a minute, in words you approved once." },
  { title: "It books.", body: "They choose from the hours you left open, and it's on your calendar." },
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
