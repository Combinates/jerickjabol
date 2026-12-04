import Image from "next/image";

const v = (token: string) => `rgb(var(--${token}))`;
const stop = (token: string, opacity = 1) => ({ stopColor: v(token), stopOpacity: opacity });

/** Generated placeholder preview (three motifs) shown until a real screenshot is set via `image`. */
export function ProjectArt({
  title,
  image,
  variant,
  sizes,
}: {
  title: string;
  image?: string;
  variant: number;
  sizes: string;
}) {
  if (image) {
    return <Image src={image} alt={`Preview of ${title}`} fill sizes={sizes} className="object-cover" />;
  }

  const motif = variant % 3;
  const id = `art-${variant}`;

  return (
    <svg
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label={`Placeholder preview for ${title}`}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={stop("sky-1")} />
          <stop offset="0.65" style={stop("sky-2")} />
          <stop offset="1" style={stop("sky-3")} />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#${id})`} />

      {motif === 0 && (
        <g>
          <circle cx="440" cy="150" r="78" style={{ fill: v("moon") }} opacity="0.95" />
          <g style={{ fill: v("torii") }}>
            <path d="M366 120 Q440 138 514 120 L510 104 Q440 122 370 104Z" />
            <rect x="392" y="146" width="96" height="8" />
            <rect x="402" y="120" width="10" height="190" />
            <rect x="468" y="120" width="10" height="190" />
          </g>
        </g>
      )}

      {motif === 1 && (
        <g>
          <path d="M660 40 Q520 60 380 130" fill="none" strokeWidth="6" strokeLinecap="round" style={{ stroke: v("branch") }} />
          {[
            [600, 58],
            [548, 76],
            [500, 92],
            [450, 112],
            [410, 126],
            [572, 100],
            [486, 130],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${i * 31})`}>
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse key={a} cx="0" cy="-6" rx="4.5" ry="8" transform={`rotate(${a})`} style={{ fill: v(i % 2 ? "petal-2" : "petal-1") }} />
              ))}
            </g>
          ))}
        </g>
      )}

      {motif === 2 && (
        <g>
          <circle cx="170" cy="120" r="56" style={{ fill: v("moon") }} opacity="0.9" />
          {[
            [330, 270],
            [380, 262],
            [432, 268],
            [486, 258],
          ].map(([x, y]) => (
            <g key={x} style={{ fill: v("petal-1") }}>
              <circle cx={x} cy={y} r="18" opacity="0.25" />
              <circle cx={x} cy={y} r="5" />
            </g>
          ))}
        </g>
      )}

      <path d="M0 300 C140 262 300 316 460 290 C560 274 610 292 640 284 L640 400 L0 400Z" style={{ fill: v("hill-mid") }} />
      <path d="M0 350 C180 322 340 368 640 336 L640 400 L0 400Z" style={{ fill: v("hill-near") }} />
    </svg>
  );
}
