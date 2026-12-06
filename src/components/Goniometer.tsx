import type { CSSProperties } from 'react';

/** "090°" — the reading as a goniometer prints it, three digits. */
const reading = (angle: number) => `${String(Math.round(angle)).padStart(3, '0')}°`;

const R = 54;
const CX = 60;
const CY = 60;
const at = (deg: number, r: number) => {
  const rad = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(rad), CY - r * Math.sin(rad)] as const;
};
const f = (n: number) => Math.round(n * 100) / 100;

/** Fine ticks every 10°, longer ones every 30°, along the half circle. */
const TICKS = Array.from({ length: 19 }, (_, i) => i * 10).map((deg) => {
  const long = deg % 30 === 0;
  const [x1, y1] = at(deg, R);
  const [x2, y2] = at(deg, R - (long ? 9 : 5));
  return `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`;
});

interface GoniometerProps {
  /** The moving arm's angle, 0–180. */
  angle: number;
  className?: string;
  /** Show every 30° numeral along the scale (the large first-screen instance). */
  numerals?: boolean;
}

/**
 * The one ornament: a goniometer — the clear half-circle protractor a physiotherapist lays along a
 * joint. A fixed arm along 0°, a pivot, and a moving arm at `angle`, with the swept range washed in
 * the accent. Drawn in currentColor; the moving arm and wash take the accent (CSS). The arm sweeps
 * from 0° to its angle when the drawing arrives (`data-reveal`; static without `html.js-reveal`).
 * Always decorative: the text beside it says what it means.
 */
export function Goniometer({ angle, className, numerals }: GoniometerProps) {
  const a = Math.max(0, Math.min(180, angle));
  const [ex, ey] = at(a, R - 12);
  const sweep = `M${CX} ${CY}L${CX + R - 12} ${CY}A${R - 12} ${R - 12} 0 0 0 ${f(ex)} ${f(ey)}Z`;
  return (
    <svg
      className={`gonio${className ? ` ${className}` : ''}`}
      viewBox={numerals ? '-6 -8 132 76' : '2 2 116 64'}
      aria-hidden="true"
      focusable="false"
      style={{ '--angle': `${-a}deg` } as CSSProperties}
      data-reveal=""
    >
      <path className="gonio__scale" d={`M${CX - R} ${CY}A${R} ${R} 0 0 1 ${CX + R} ${CY}`} />
      <path className="gonio__ticks" d={TICKS.join('')} />
      {numerals &&
        [0, 30, 60, 90, 120, 150, 180].map((deg) => {
          const [x, y] = at(deg, R + 7);
          return (
            <text key={deg} className="gonio__num" x={f(x)} y={f(y + 1.6)} textAnchor="middle">
              {deg}
            </text>
          );
        })}
      <path className="gonio__sweep" d={sweep} />
      <path className="gonio__fixed" d={`M${CX - 4} ${CY}H${CX + R + 2}`} />
      <g className="gonio__arm">
        <path d={`M${CX - 4} ${CY}H${CX + R + 2}`} />
      </g>
      <circle className="gonio__pivot" cx={CX} cy={CY} r="3.2" />
    </svg>
  );
}

/**
 * Every section's label: a small goniometer reading the section's angle (each a step further round
 * than the last, 30° → 180°), the reading in figures and the owner's label.
 */
export function SectionLabel({ angle, text, tone }: { angle: number; text: string; tone?: 'navy' }) {
  return (
    <p className={`section-label${tone ? ` section-label--${tone}` : ''}`}>
      <Goniometer angle={angle} className="gonio--label" />
      <span className="section-label__reading" aria-hidden="true">
        {reading(angle)}
      </span>
      {text.trim() && <span className="section-label__text">{text.trim()}</span>}
    </p>
  );
}
