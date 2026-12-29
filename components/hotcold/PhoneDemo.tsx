import type { CSSProperties } from "react";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/** The owner's phone: a missed call in red, a booked job in blue. Plays once on load. */
export function PhoneDemo() {
  return (
    <figure className="hc-phone" aria-label="Example: a missed call becomes a booked job">
      <div className="hc-screen">
        <div className="hc-status">
          <span>2:19</span>
          <span>Your phone</span>
        </div>
        <div className="hc-missed" style={at(0.2)}>
          <strong>Missed call, 2:14 pm</strong>
          (973) 555-0148
        </div>
        <p className="hc-stamp" style={at(1)}>
          Text sent for you, 2:14 pm
        </p>
        <p className="hc-out" style={at(1.2)}>
          Sorry we missed you, we&apos;re on a job. Tell us what you need, or pick a time: <u>your booking link</u>.
          Reply STOP to opt out.
        </p>
        <p className="hc-in" style={at(2.3)}>
          Water heater is leaking in the garage
        </p>
        <p className="hc-in" style={at(3)}>
          Just booked 8 to 10 tomorrow
        </p>
        <div className="hc-booked" style={at(3.9)}>
          <strong>Booked, Wed 8 to 10</strong>
          Leaking water heater. On your calendar.
        </div>
      </div>
    </figure>
  );
}
