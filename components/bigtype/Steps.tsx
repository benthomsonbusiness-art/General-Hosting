import { STEPS } from "@/content/offer";
import { MissedIcon } from "./CallIcons";

/** One small piece of the product beside each step. All of it is example content. */
const PANELS = [
  <div key="rings" className="big-panel big-panel-rings">
    <div>
      <i>
        <MissedIcon />
      </i>
      <span>
        <b>(973) 555-0148</b>
        Missed call, 2:14 pm
      </span>
    </div>
  </div>,
  <div key="texts" className="big-panel big-panel-texts">
    <span className="big-out">Sorry we missed you, we&apos;re on a job. What do you need done? Reply STOP to opt out.</span>
    <span className="big-in">Water heater is leaking in the garage</span>
    <span className="big-out">We can help. Pick a time that works: your booking link</span>
  </div>,
  <div key="books" className="big-panel big-panel-books">
    <strong>
      Wed
      <br />8 to 10
    </strong>
    <span>Water heater leak, 14 Elm Street</span>
  </div>,
];

export function Steps() {
  return (
    <section id="how" data-surface="light" className="big-steps" aria-label="How it works">
      <div className="wrap">
        <ol>
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <div>
                <h2>{step.title}</h2>
                <p>{step.body}</p>
              </div>
              {PANELS[index]}
            </li>
          ))}
        </ol>
        <p className="big-note">Example call. Real replies depend on the customer.</p>
      </div>
    </section>
  );
}
