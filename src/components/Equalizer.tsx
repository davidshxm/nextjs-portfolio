const heights = [14, 22, 10, 26, 16];
const delays = [0, 0.15, 0.3, 0.1, 0.25];
const colors = [
  "bg-sky-500",
  "bg-cyan-400",
  "bg-sky-400",
  "bg-cyan-500",
  "bg-sky-500",
];

/** Pure-CSS animated equalizer: 5 bars, no dependencies. */
export default function Equalizer({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-end gap-1 h-7 ${className}`}
      aria-hidden="true"
    >
      {heights.map((h, i) => (
        <span
          key={i}
          className={`eq-bar w-1.5 rounded-full ${colors[i]}`}
          style={{ height: `${h}px`, animationDelay: `${delays[i]}s` }}
        />
      ))}
    </div>
  );
}
