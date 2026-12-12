/**
 * Procedural architectural illustration for the hero: the corner of a dark
 * tower seen from street level, with one band of burgundy-lit floors, the only colour on the first screen.
 * Pure SVG (no image weight), deterministic, server-rendered.
 */

type Pt = readonly [number, number];

const W = 900;
const H = 1000;
const CORNER_X = 520;
const VP_L: Pt = [-1100, 1250]; // vanishing point, left face
const VP_R: Pt = [2600, 1250]; // vanishing point, right face
const FLOORS = 14;
const FLOOR_H = 64;
const TOP = 150;
const COLS_L = 7;
const COLS_R = 9;
const LIT_FLOORS = new Set([8, 9]);

const floorY = (i: number) => TOP + i * FLOOR_H;

function along(i: number, vp: Pt, t: number): Pt {
  const y0 = floorY(i);
  return [CORNER_X + t * (vp[0] - CORNER_X), y0 + t * (vp[1] - y0)];
}

/** Parameter t on a face for column j, foreshortened toward the vanishing point */
function colT(j: number, vp: Pt, edgeX: number, cols: number) {
  const tEdge = (edgeX - CORNER_X) / (vp[0] - CORNER_X);
  const s = j / cols;
  return tEdge * (s / (s + (1 - s) * 1.35));
}

const fmt = (p: Pt) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;

function face(vp: Pt, edgeX: number, cols: number) {
  const windows: { d: string; lit: number; key: string }[] = [];
  for (let i = 0; i < FLOORS; i++) {
    for (let j = 0; j < cols; j++) {
      const t0 = colT(j, vp, edgeX, cols);
      const t1 = colT(j + 1, vp, edgeX, cols);
      // inset each pane slightly to read as glazing between mullions
      const a = along(i, vp, t0 + (t1 - t0) * 0.08);
      const b = along(i, vp, t1 - (t1 - t0) * 0.08);
      const c: Pt = [b[0], b[1] + FLOOR_H * 0.82];
      const d: Pt = [a[0], a[1] + FLOOR_H * 0.82];
      // deterministic variation in which panes glow
      const seed = (i * 31 + j * 17 + cols) % 7;
      const lit = LIT_FLOORS.has(i) && seed !== 3 ? (seed % 3 === 0 ? 0.55 : 0.95) : 0;
      windows.push({ d: `M${fmt(a)}L${fmt(b)}L${fmt(c)}L${fmt(d)}Z`, lit, key: `${i}-${j}` });
    }
  }
  const outline = [
    along(0, vp, 0),
    along(0, vp, colT(cols, vp, edgeX, cols)),
    [edgeX, H + 40] as Pt,
    [CORNER_X, H + 40] as Pt,
  ];
  return { windows, outline: `M${outline.map(fmt).join("L")}Z` };
}

const left = face(VP_L, 40, COLS_L);
const right = face(VP_R, W + 20, COLS_R);

export function HeroArchitecture({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="ha-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b1b1b" />
          <stop offset="0.55" stopColor="#0d0d0d" />
          <stop offset="1" stopColor="#080808" />
        </linearGradient>
        <linearGradient id="ha-left" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#151515" />
          <stop offset="1" stopColor="#0a0a0a" />
        </linearGradient>
        <linearGradient id="ha-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1a1a" />
          <stop offset="1" stopColor="#0c0c0c" />
        </linearGradient>
      </defs>

      <rect width={W} height={H} fill="url(#ha-sky)" />

      {/* Faces */}
      <path d={left.outline} fill="url(#ha-left)" />
      <path d={right.outline} fill="url(#ha-right)" />

      {/* Glazing */}
      <g>
        {left.windows.map((w) => (
          <path
            key={`l${w.key}`}
            d={w.d}
            fill={w.lit ? "#8b001e" : "#0b0b0b"}
            fillOpacity={w.lit ? w.lit : 1}
            stroke={w.lit ? "#c00c36" : "#1d1d1d"}
            strokeOpacity={w.lit ? 0.5 : 1}
            strokeWidth="0.8"
          />
        ))}
        {right.windows.map((w) => (
          <path
            key={`r${w.key}`}
            d={w.d}
            fill={w.lit ? "#8b001e" : "#101010"}
            fillOpacity={w.lit ? w.lit : 1}
            stroke={w.lit ? "#c00c36" : "#222"}
            strokeOpacity={w.lit ? 0.55 : 1}
            strokeWidth="0.8"
          />
        ))}
      </g>

      {/* Corner edge highlight */}
      <line x1={CORNER_X} y1={TOP} x2={CORNER_X} y2={H} stroke="#3a3a3a" strokeWidth="1.2" />
    </svg>
  );
}
