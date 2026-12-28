import type { ShapeKind } from '../content';

function starPath(cx: number, cy: number, outer: number, inner: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
}

const STAR = starPath(50, 54, 44, 19);
const HEART = 'M50 88 C12 62 8 32 28 20 C40 13 50 22 50 32 C50 22 60 13 72 20 C92 32 88 62 50 88Z';

export function Shape({ shape, color, size = 'big' }: { shape: ShapeKind; color: string; size?: 'big' | 'small' }) {
  const common = { fill: color, stroke: 'rgba(0,0,0,0.18)', strokeWidth: 4, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 100 100" className="shape" aria-label={size === 'small' ? `small ${shape}` : shape}>
      <g transform={size === 'small' ? 'translate(50 50) scale(0.5) translate(-50 -50)' : undefined}>
      {shape === 'circle' && <circle cx="50" cy="50" r="40" {...common} />}
      {shape === 'square' && <rect x="12" y="12" width="76" height="76" rx="10" {...common} />}
      {shape === 'triangle' && <path d="M50 10 L92 86 L8 86 Z" {...common} />}
      {shape === 'star' && <path d={STAR} {...common} />}
      {shape === 'heart' && <path d={HEART} {...common} />}
      </g>
    </svg>
  );
}

export function Balloon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 100 150" className="balloon" aria-label="balloon">
      <path d="M50 104 q-6 20 4 44" stroke="#8a7a6a" strokeWidth="2.5" fill="none" />
      <ellipse cx="50" cy="52" rx="38" ry="46" fill={color} />
      <path d="M44 97 L56 97 L50 106 Z" fill={color} />
      <ellipse cx="36" cy="34" rx="9" ry="14" fill="#fff" opacity="0.45" transform="rotate(-20 36 34)" />
    </svg>
  );
}

export function Eye() {
  return (
    <svg viewBox="0 0 100 100" className="eye-obj" aria-label="eye">
      <ellipse cx="50" cy="50" rx="44" ry="32" fill="#fff" stroke="#2b1810" strokeWidth="5" />
      <circle cx="50" cy="50" r="20" fill="#6b3a1f" />
      <circle cx="50" cy="50" r="10" fill="#2b1810" />
      <circle cx="57" cy="43" r="5" fill="#fff" />
    </svg>
  );
}

export function Apple() {
  return (
    <svg viewBox="0 0 100 100" className="apple" aria-label="apple">
      <path d="M50 28 C30 14 8 26 10 52 C12 78 32 96 50 88 C68 96 88 78 90 52 C92 26 70 14 50 28Z" fill="#e8564a" />
      <path d="M50 28 q2 -12 -4 -20" stroke="#6b4331" strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="62" cy="14" rx="12" ry="6" fill="#5cbf6e" transform="rotate(-25 62 14)" />
      <ellipse cx="30" cy="44" rx="6" ry="11" fill="#fff" opacity="0.4" transform="rotate(20 30 44)" />
    </svg>
  );
}

export function Flower({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 100 100" className="flower" aria-label="flower">
      <path d="M50 58 L50 98" stroke="#5cbf6e" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="62" cy="82" rx="12" ry="6" fill="#5cbf6e" transform="rotate(-30 62 82)" />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={50 + 18 * Math.cos(((a - 90) * Math.PI) / 180)} cy={38 + 18 * Math.sin(((a - 90) * Math.PI) / 180)} r="14" fill={color} />
      ))}
      <circle cx="50" cy="38" r="11" fill="#f7b32b" />
    </svg>
  );
}
