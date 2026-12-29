const PEACH = "#FFB4A3";
const LIME = "#D3F36B";

/* Temporant mark on a 200 grid: a seven-bar voice waveform (a phone call becoming a
   booking). It starts peach, the missed call, and ends lime, the booked job. */
const BARS = [40, 70, 110, 150, 110, 70, 40];

export function BrandMark({ className }: { className?: string }) {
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
          fill={i < 4 ? PEACH : LIME}
        />
      ))}
    </svg>
  );
}

export function BrandWordmark({ className = "" }: { className?: string }) {
  return <span className={`big-wordmark ${className}`}>temporant</span>;
}
