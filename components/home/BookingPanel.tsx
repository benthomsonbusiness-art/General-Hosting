import { CalendarCheck, Check, Clock } from "lucide-react";

const EXAMPLE_EVENTS = [
  { day: "Thu", time: "11:00 a.m.", title: "Event inquiry call", confirmed: false },
  { day: "Fri", time: "2:30 p.m.", title: "Reception planning call", confirmed: true },
  { day: "Sat", time: "4:00 p.m.", title: "Event setup", confirmed: true },
];

export function BookingPanel() {
  return (
    <figure className="home-case-calendar" data-surface="dark">
      <figcaption>
        <span><CalendarCheck size={20} aria-hidden /> Example event schedule</span>
        <span>Illustrative entries</span>
      </figcaption>
      <ul>
        {EXAMPLE_EVENTS.map(({ day, time, title, confirmed }) => (
          <li key={day}>
            <span className="home-case-day">{day}</span>
            <span className="min-w-0">
              <span className="block font-semibold text-ivory">{title}</span>
              <span className="block text-sm text-muted">{time}</span>
            </span>
            <span className="home-case-status" data-confirmed={confirmed ? "" : undefined}>
              {confirmed ? <Check size={14} aria-hidden /> : <Clock size={14} aria-hidden />}
              {confirmed ? "Confirmed" : "Pending"}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
