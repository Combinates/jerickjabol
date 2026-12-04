/**
 * Original "spirit blossom" scene: a moon behind a torii gate, layered hills, glowing lanterns
 * and a blossom branch. Three layers share one viewBox so they can drift at different depths.
 * Purely decorative; colours come from CSS variables so both themes work.
 */

const v = (token: string) => `rgb(var(--${token}))`;
const stop = (token: string, opacity = 1) => ({ stopColor: v(token), stopOpacity: opacity });

// Deterministic pseudo-random numbers so server and client render identical markup.
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

type Pt = [number, number];
const bez = (p0: Pt, p1: Pt, p2: Pt, t: number): Pt => [
  (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
  (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
];

const branches: { p: [Pt, Pt, Pt]; width: number; flowers: number }[] = [
  { p: [[1220, 24], [1010, 64], [770, 176]], width: 7, flowers: 16 },
  { p: [[1100, 50], [1066, 140], [990, 240]], width: 4, flowers: 10 },
  { p: [[930, 108], [900, 56], [836, 52]], width: 3, flowers: 7 },
];

const random = rng(42);
const flowers = branches.flatMap((b) =>
  Array.from({ length: b.flowers }, (_, i) => {
    const [x, y] = bez(...b.p, (i + 0.5) / b.flowers);
    return {
      x: x + (random() - 0.5) * 46,
      y: y + (random() - 0.2) * 46,
      s: 0.7 + random() * 0.7,
      r: random() * 72,
      alt: random() > 0.55,
    };
  }),
);

const stars = Array.from({ length: 40 }, () => ({
  x: random() * 1200,
  y: random() * 340,
  r: 0.6 + random() * 1.2,
}));

function Layer({ depth, children }: { depth: number; children: React.ReactNode }) {
  return (
    <div className="scene-layer absolute inset-0" style={{ "--depth": depth } as React.CSSProperties}>
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMaxYMid slice"
        className="h-full w-full"
        aria-hidden
        focusable="false"
      >
        {children}
      </svg>
    </div>
  );
}

export function HeroScene() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {/* Sky and moon: farthest, barely moves */}
      <Layer depth={4}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={stop("sky-1")} />
            <stop offset="0.6" style={stop("sky-2")} />
            <stop offset="1" style={stop("sky-3")} />
          </linearGradient>
          <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" style={stop("moon", 0.5)} />
            <stop offset="1" style={stop("moon", 0)} />
          </radialGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#sky)" />
        <g style={{ fill: v("star"), opacity: "var(--star-a)" }}>
          {stars.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} />
          ))}
        </g>
        <circle cx="840" cy="300" r="260" fill="url(#halo)" />
        <circle cx="840" cy="300" r="130" style={{ fill: v("moon") }} />
      </Layer>

      {/* Hills, torii and lanterns */}
      <Layer depth={10}>
        <path
          d="M0 520 C160 470 300 540 470 500 C640 460 760 520 920 490 C1040 468 1130 500 1200 480 L1200 800 L0 800Z"
          style={{ fill: v("hill-far"), opacity: 0.8 }}
        />
        <g style={{ fill: v("torii") }}>
          <path d="M696 262 Q840 294 984 262 L978 236 Q840 266 702 236Z" />
          <rect x="746" y="304" width="188" height="12" />
          <rect x="766" y="262" width="16" height="310" />
          <rect x="898" y="262" width="16" height="310" />
        </g>
        <path
          d="M0 610 C200 550 380 600 560 566 C720 536 900 556 1040 576 C1120 588 1160 568 1200 556 L1200 800 L0 800Z"
          style={{ fill: v("hill-mid") }}
        />
        <g style={{ fill: v("petal-1") }}>
          {[
            [420, 588],
            [470, 580],
            [522, 576],
            [1010, 586],
            [1064, 584],
          ].map(([x, y]) => (
            <g key={x}>
              <circle cx={x} cy={y} r="14" opacity="0.22" />
              <circle cx={x} cy={y} r="4" />
            </g>
          ))}
        </g>
      </Layer>

      {/* Blossom branch and foreground hill: nearest, moves most */}
      <Layer depth={22}>
        <g fill="none" strokeLinecap="round" style={{ stroke: v("branch") }}>
          {branches.map((b, i) => (
            <path
              key={i}
              strokeWidth={b.width}
              d={`M${b.p[0][0]} ${b.p[0][1]} Q${b.p[1][0]} ${b.p[1][1]} ${b.p[2][0]} ${b.p[2][1]}`}
            />
          ))}
        </g>
        {flowers.map((f, i) => (
          <g key={i} transform={`translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${f.r.toFixed(0)}) scale(${f.s.toFixed(2)})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse
                key={a}
                cx="0"
                cy="-7"
                rx="5"
                ry="9"
                transform={`rotate(${a})`}
                style={{ fill: v(f.alt ? "petal-2" : "petal-1") }}
              />
            ))}
            <circle r="2.4" style={{ fill: v("branch") }} />
          </g>
        ))}
        <path
          d="M0 716 C160 680 340 736 520 716 C700 696 900 744 1200 704 L1200 800 L0 800Z"
          style={{ fill: v("hill-near") }}
        />
      </Layer>
    </div>
  );
}
