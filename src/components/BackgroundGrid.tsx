// Aligned to the 80px .bg-grid columns (multiples of 80)
const streaks = [
  { left: 240, duration: 17, delay: 0 },
  { left: 560, duration: 23, delay: 8, className: "hidden sm:block" },
  { left: 880, duration: 19, delay: 14, className: "hidden lg:block" },
  { left: 1200, duration: 26, delay: 4, className: "hidden xl:block" },
];

/**
 * Ambient layer behind all content: a faint blueprint grid with rare
 * "signals" travelling down its vertical lines. Pure CSS; signals are
 * removed under prefers-reduced-motion.
 */
export function BackgroundGrid() {
  return (
    <div aria-hidden className="bg-grid pointer-events-none fixed inset-0 z-0">
      <div className="motion-reduce:hidden">
        {streaks.map((streak) => (
          <span
            key={streak.left}
            className={`absolute top-0 h-20 w-px bg-gradient-to-b from-transparent to-accent/40 ${streak.className ?? ""}`}
            style={{
              left: streak.left,
              animation: `streak ${streak.duration}s linear ${streak.delay}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
