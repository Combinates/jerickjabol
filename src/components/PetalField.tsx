// Slow ambient petals across the whole page. Hidden when the visitor prefers reduced motion.
const petals = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  size: 10 + ((i * 7) % 9),
  duration: `${15 + ((i * 5) % 11)}s`,
  delay: `-${(i * 3.3).toFixed(1)}s`,
}));

export function PetalField() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {petals.map((p, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="petal"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: p.duration,
            animationDelay: p.delay,
            color: "rgb(var(--petal-1) / 0.75)",
          }}
        >
          <path fill="currentColor" d="M12 2C17 7 18 14 12 22C6 14 7 7 12 2Z" />
        </svg>
      ))}
    </div>
  );
}
