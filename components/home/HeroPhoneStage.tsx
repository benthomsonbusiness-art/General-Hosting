"use client";

import { ArrowRight, CalendarCheck, Check, MessageSquare, PhoneMissed, RotateCcw } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

const SCENES = [
  { name: "Missed call", time: "6:15 p.m.", action: "See the drafted reply" },
  { name: "Draft ready", time: "6:16 p.m.", action: "Approve sample reply" },
  { name: "Caller replies", time: "6:17 p.m.", action: "See the booked class" },
  { name: "Booked", time: "6:18 p.m.", action: "Replay demo" },
] as const;

const SIGNAL = [8, 13, 10, 23, 34, 16, 25, 42, 30, 18, 32, 48, 28, 39, 20, 12, 30, 24, 14, 19, 10, 14, 6, 8];

const SCHEDULE = [
  { time: "6:00 a.m.", name: "Strength intro", status: "Booked" },
  { time: "12:00 p.m.", name: "Open gym", status: "Open" },
  { time: "5:30 p.m.", name: "Small group", status: "Open" },
];

export function HeroPhoneStage() {
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const scene = SCENES[step];
  const booked = step === SCENES.length - 1;
  const Icon = [PhoneMissed, MessageSquare, MessageSquare, CalendarCheck][step];

  useLayoutEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    heading.current?.focus();
  }, [step]);

  function advance() {
    moved.current = true;
    setStep((current) => (current + 1) % SCENES.length);
  }

  return (
    <section
      id="missed-call-demo"
      tabIndex={-1}
      aria-labelledby="missed-call-demo-title"
      className="hero-phone home-demo"
      data-booked={booked ? "" : undefined}
    >
      <div className="home-demo-header">
        <h2 id="missed-call-demo-title">From missed call to booked class</h2>
        <p>Interactive example. No text is sent.</p>
      </div>

      <ol className="home-demo-progress" aria-label="Demo progress">
        {SCENES.map(({ name }, index) => (
          <li
            key={name}
            aria-current={index === step ? "step" : undefined}
            data-complete={index < step ? "" : undefined}
          >
            <span className="home-demo-marker" aria-hidden>
              {index < step ? <Check size={12} strokeWidth={2.5} /> : index + 1}
            </span>
            <span>{name}</span>
          </li>
        ))}
      </ol>

      <div key={step} className="home-demo-scene">
        <div className="home-demo-scene-bar">
          <Icon size={18} strokeWidth={1.75} aria-hidden />
          <h3 ref={heading} tabIndex={-1}>
            <span className="sr-only">Step {step + 1} of {SCENES.length}. </span>
            {scene.name}
          </h3>
          <span className="home-demo-time">{scene.time}</span>
        </div>

        {step === 0 ? (
          <div className="home-demo-message">
            <div className="home-demo-signal" aria-hidden>
              {SIGNAL.map((height, index) => (
                <span key={index} style={{ height }} />
              ))}
            </div>
            <p>“Hey, I’d like to try a strength class. Do you have any morning spots this week?”</p>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="home-demo-message">
            <div className="home-demo-slots" aria-label="Open class times tomorrow">
              <span>6:00 a.m.</span>
              <span>5:30 p.m.</span>
            </div>
            <p>“Sorry we missed you. We have intro spots tomorrow at 6 a.m. or 5:30 p.m. Which works?”</p>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="home-demo-message">
            <p className="home-demo-reply">“6 a.m. works. See you tomorrow.”</p>
            <p className="text-muted">The caller chose an open time after your approval.</p>
          </div>
        ) : null}

        {booked ? (
          <div className="home-demo-calendar">
            <p className="home-demo-calendar-label">Tomorrow’s class schedule</p>
            <ul>
              {SCHEDULE.map(({ time, name, status }) => (
                <li key={time} data-confirmed={status === "Booked" ? "" : undefined}>
                  <span>{time}</span>
                  <span>{name}</span>
                  <span>{status === "Booked" ? <Check size={13} aria-hidden /> : null}{status}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <button type="button" className="home-demo-action" onClick={advance}>
        {scene.action}
        {booked ? <RotateCcw size={17} aria-hidden /> : <ArrowRight size={17} aria-hidden />}
      </button>
    </section>
  );
}
