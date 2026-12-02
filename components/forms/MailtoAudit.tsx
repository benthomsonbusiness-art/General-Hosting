"use client";

import { useState } from "react";
import { PRACTICE_INTERESTS, PRACTICE_LABELS, type PracticeInterest } from "@/lib/inquiry-shared";

/** Email link for the booking audit. The choice starts on Not sure yet. Nothing is posted to the site. */
export function MailtoAudit({ email }: { email: string }) {
  const [practice, setPractice] = useState<PracticeInterest>("Not Sure Yet");
  const href = `mailto:${email}?subject=${encodeURIComponent("Booking audit request")}&body=${encodeURIComponent(
    `What do you need? ${PRACTICE_LABELS[practice]}`,
  )}`;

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
      <a href={href} className="btn btn-primary mt-8">
        Email {email}
      </a>
    </div>
  );
}
