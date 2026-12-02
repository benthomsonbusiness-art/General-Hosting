"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import {
  PRACTICE_INTERESTS,
  PRACTICE_LABELS,
  practiceFromQuery,
  type PracticeInterest,
} from "@/lib/inquiry-shared";

const BUSINESS_NAMES: Record<string, string> = {
  gyms: "Gym or fitness studio",
  recruiting: "Recruiting and staffing",
  events: "Events and entertainment",
  landscaping: "Lawn and landscaping",
  plumbing: "Plumbing and home services",
  appointments: "Studio or local service",
};

function starterNote(trade: string | null, missed: string | null): string {
  const cleanType = trade ? (BUSINESS_NAMES[trade.toLowerCase()] ?? trade.slice(0, 40)) : "";
  const count = missed ? Number.parseInt(missed, 10) : Number.NaN;
  const parts: string[] = [];
  if (cleanType) parts.push(`Business: ${cleanType}.`);
  if (Number.isFinite(count) && count > 0 && count <= 200) {
    parts.push(`Roughly ${count} missed calls or slow web leads a week.`);
  }
  return parts.join(" ");
}

/** Email link for the booking audit. A blank visit starts on Not sure yet. Calculator query params prefill the choice and the note. Nothing is posted to the site. */
export function MailtoAudit({ email }: { email: string }) {
  return (
    <Suspense fallback={<MailtoFields email={email} initialPractice="Not Sure Yet" initialNote="" />}>
      <MailtoFromQuery email={email} />
    </Suspense>
  );
}

function MailtoFromQuery({ email }: { email: string }) {
  const params = useSearchParams();
  const practice = practiceFromQuery(params.get("practice"));
  const note = starterNote(params.get("trade"), params.get("missed"));
  return <MailtoFields key={`${practice}-${note}`} email={email} initialPractice={practice} initialNote={note} />;
}

function MailtoFields({
  email,
  initialPractice,
  initialNote,
}: {
  email: string;
  initialPractice: PracticeInterest;
  initialNote: string;
}) {
  const [practice, setPractice] = useState<PracticeInterest>(initialPractice);
  const body = [`What do you need? ${PRACTICE_LABELS[practice]}`, initialNote].filter(Boolean).join("\n\n");
  const href = `mailto:${email}?subject=${encodeURIComponent("Booking audit request")}&body=${encodeURIComponent(body)}`;

  return (
    <div className="max-w-[40rem]">
      <h2 className="h2">Email {email}</h2>
      <p className="mt-4 text-[15px] text-slate">Ben reads every note. Write {email} and he will reply personally.</p>
      <label htmlFor="practice" className="mb-2 mt-8 block text-[15px] font-semibold">
        What do you need?
      </label>
      <select
        id="practice"
        name="practice"
        value={practice}
        className="field max-w-[28rem]"
        onChange={(event) => setPractice(event.target.value as PracticeInterest)}
      >
        {PRACTICE_INTERESTS.map((interest) => (
          <option key={interest} value={interest}>
            {PRACTICE_LABELS[interest]}
          </option>
        ))}
      </select>
      {initialNote ? <p className="mt-4 text-[15px] text-slate">{initialNote}</p> : null}
      <a href={href} className="btn btn-primary mt-8">
        Email {email}
      </a>
    </div>
  );
}
