"use client";

import { useState } from "react";

const dollars = (value: number) => "$" + Math.round(value).toLocaleString("en-US");

/** The visitor's own estimate. Every number on it comes from the sliders. */
export function MissedCallMath() {
  const [missed, setMissed] = useState(8);
  const [won, setWon] = useState(1);
  const [worth, setWorth] = useState(340);
  const cap = Math.min(10, missed);
  const jobs = Math.min(won, cap);

  return (
    <section data-surface="light" className="big-math" aria-labelledby="math-title">
      <div className="wrap big-split">
        <div>
          <h2 id="math-title" className="big-h2">
            Do your own math.
          </h2>
          <p className="big-lead">Put in your numbers. This is your estimate, not our promise.</p>
        </div>
        <div className="big-sliders">
          <label>
            <span>Calls you miss in a week</span>
            <b>{missed}</b>
            <input type="range" min={1} max={30} value={missed} onChange={(e) => setMissed(Number(e.target.value))} />
          </label>
          <label>
            <span>Jobs you&apos;d win back from those</span>
            <b>{jobs}</b>
            <input type="range" min={0} max={cap} value={jobs} onChange={(e) => setWon(Number(e.target.value))} />
          </label>
          <label>
            <span>What a job is worth</span>
            <b>{dollars(worth)}</b>
            <input
              type="range"
              min={100}
              max={2000}
              step={20}
              value={worth}
              aria-valuetext={dollars(worth)}
              onChange={(e) => setWorth(Number(e.target.value))}
            />
          </label>
          <output aria-live="polite">
            <strong>{dollars((jobs * worth * 52) / 12)}</strong> a month
          </output>
        </div>
      </div>
    </section>
  );
}
