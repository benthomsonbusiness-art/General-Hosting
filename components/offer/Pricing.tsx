import { offer } from "@/content/offer";

export function formatUsd(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export function feeLabel(price: number, period?: string): string {
  if (price === 0) return "Free";
  const amount = formatUsd(price);
  return period ? `${amount} / ${period}` : amount;
}

export const OFFER_STAGES = [
  {
    id: "workflow-audit" as const,
    name: offer.audit.label,
    price: feeLabel(offer.audit.price),
    note: "Promotion. We identify where the business could use help. You can walk away.",
  },
  {
    id: "build-and-deploy" as const,
    name: offer.setup.label,
    price: feeLabel(offer.setup.price),
    note: "We set it up in your tools and test it with your office.",
  },
  {
    id: "retained-operations" as const,
    name: offer.care.label,
    price: feeLabel(offer.care.price, offer.care.period),
    note: "We keep it running and make changes you ask for.",
  },
];

export const PRICING_NOTES = [
  "The audit is a look at missed calls, web leads, and reminders, and a short list of what to fix first.",
  "Setup includes two weeks of practice runs. Nothing goes to customers. You see what a text would have said.",
  "Twilio, Claude, and the calendar are paid in your accounts.",
  "No other fees.",
];

export function costAnswer(): string {
  return `The audit is ${feeLabel(offer.audit.price).toLowerCase()}. Setup is ${feeLabel(offer.setup.price)}. Ongoing care is ${feeLabel(offer.care.price, offer.care.period)}. These are the only fees. You can stop after the audit.`;
}

export function PricingList({ columns = "md:grid-cols-3" }: { columns?: string }) {
  return (
    <ol className={`grid gap-4 ${columns}`}>
      {OFFER_STAGES.map((stage, index) => (
        <li key={stage.id} className="scope-card">
          <p className="font-mono text-[12px] text-muted">0{index + 1}</p>
          <h3 className="scope-name">{stage.name}</h3>
          <p className="mt-2 font-mono text-[1.35rem] font-semibold text-ivory">{stage.price}</p>
          <p className="scope-line">{stage.note}</p>
        </li>
      ))}
    </ol>
  );
}

export function PricingNotes() {
  return (
    <ul className="mt-8 grid max-w-[44rem] gap-3 text-[15px] text-muted">
      {PRICING_NOTES.map((note) => (
        <li key={note}>{note}</li>
      ))}
    </ul>
  );
}
