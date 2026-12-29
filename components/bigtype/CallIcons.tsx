const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function MissedIcon() {
  return (
    <svg {...base} strokeWidth="2.4">
      <path d="M16 3l5 5M21 3l-5 5M21 16.5v2.6a2 2 0 0 1-2.2 2A18 18 0 0 1 3 5.2 2 2 0 0 1 5 3h2.6a1.5 1.5 0 0 1 1.5 1.2l.6 2.6a1.5 1.5 0 0 1-.4 1.4L8 9.5a14.5 14.5 0 0 0 6.5 6.5l1.3-1.3a1.5 1.5 0 0 1 1.4-.4l2.6.6a1.5 1.5 0 0 1 1.2 1.6z" />
    </svg>
  );
}

export function BookedIcon() {
  return (
    <svg {...base} strokeWidth="3.2">
      <path d="M5 12.5l5 5L19.5 7" />
    </svg>
  );
}
