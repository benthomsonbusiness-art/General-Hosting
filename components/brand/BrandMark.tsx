const RED = "#E5404A";
const BLUE = "#4C97EA";

/* Temporant mark on a 200 grid: a seven-bar voice waveform (a phone call becoming a
   booking). It starts red, the missed call, and ends blue, the booked job. */
const BARS = [40, 70, 110, 150, 110, 70, 40];

/** "light" draws every bar white, for the red header. */
export function BrandMark({ className, tone = "color" }: { className?: string; tone?: "color" | "light" }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      {BARS.map((h, i) => (
        <rect
          key={i}
          x={22 + i * 23}
          y={100 - h / 2}
          width="16"
          height={h}
          rx="8"
          fill={tone === "light" ? "#fff" : i < 4 ? RED : BLUE}
        />
      ))}
    </svg>
  );
}

export function BrandWordmark({ className = "" }: { className?: string }) {
  return <span className={`hc-wordmark ${className}`}>temporant</span>;
}
