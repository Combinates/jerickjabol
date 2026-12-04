/** Original five-petal blossom, used as the default avatar. */
export function BlossomMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      {[0, 72, 144, 216, 288].map((a, i) => (
        <ellipse
          key={a}
          cx="32"
          cy="19"
          rx="8.5"
          ry="14"
          transform={`rotate(${a} 32 32)`}
          style={{ fill: `rgb(var(--petal-${i % 2 === 0 ? 1 : 2}))` }}
        />
      ))}
      <circle cx="32" cy="32" r="4.5" style={{ fill: "rgb(var(--hill-near))" }} />
    </svg>
  );
}
