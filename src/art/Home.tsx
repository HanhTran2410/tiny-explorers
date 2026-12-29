import type { HomePicId } from '../content';

// Things at Momo's home, drawn in the same 200 x 270 box as Momo, standing on y = 262.
const WOOD = '#b07a4a';
const WOOD_DARK = '#8a5a34';
const INK = '#3a2418';

export const BALL_COLORS = { red: '#e8564a', blue: '#4f9be8', yellow: '#f5c02e' } as const;

export function Ball({ cx, cy, r, color }: { cx: number; cy: number; r: number; color: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={color} />
      <path d={`M${cx - r} ${cy} Q${cx} ${cy + r * 0.5} ${cx + r} ${cy}`} stroke="#fff" strokeWidth={r * 0.14} fill="none" opacity="0.8" />
      <ellipse cx={cx - r * 0.35} cy={cy - r * 0.4} rx={r * 0.18} ry={r * 0.28} fill="#fff" opacity="0.45" transform={`rotate(30 ${cx - r * 0.35} ${cy - r * 0.4})`} />
    </g>
  );
}

/** A teddy bear standing on (x, y), about 146 units tall at scale 1. */
export function Teddy({ x, y, s }: { x: number; y: number; s: number }) {
  const fur = '#b5793f';
  const light = '#e8c49a';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="-22" cy="-12" rx="16" ry="12" fill={fur} />
      <ellipse cx="22" cy="-12" rx="16" ry="12" fill={fur} />
      <ellipse cx="0" cy="-45" rx="38" ry="40" fill={fur} />
      <ellipse cx="0" cy="-40" rx="22" ry="24" fill={light} />
      <ellipse cx="-38" cy="-55" rx="12" ry="20" fill={fur} transform="rotate(20 -38 -55)" />
      <ellipse cx="38" cy="-55" rx="12" ry="20" fill={fur} transform="rotate(-20 38 -55)" />
      <circle cx="-26" cy="-132" r="12" fill={fur} />
      <circle cx="26" cy="-132" r="12" fill={fur} />
      <circle cx="-26" cy="-132" r="6" fill={light} />
      <circle cx="26" cy="-132" r="6" fill={light} />
      <circle cx="0" cy="-105" r="34" fill={fur} />
      <ellipse cx="0" cy="-95" rx="14" ry="10" fill={light} />
      <ellipse cx="0" cy="-99" rx="5" ry="4" fill={INK} />
      <circle cx="-12" cy="-112" r="4.5" fill={INK} />
      <circle cx="12" cy="-112" r="4.5" fill={INK} />
      <path d="M-6 -91 q6 5 12 0" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <g fill="#e8564a">
        <path d="M0 -74 L-14 -82 L-14 -66 Z" />
        <path d="M0 -74 L14 -82 L14 -66 Z" />
        <circle cx="0" cy="-74" r="5" />
      </g>
    </g>
  );
}

export function Bed() {
  return (
    <g>
      <rect x="22" y="140" width="16" height="118" rx="6" fill={WOOD} />
      <rect x="162" y="178" width="16" height="80" rx="6" fill={WOOD} />
      <rect x="30" y="212" width="140" height="12" fill={WOOD_DARK} />
      <rect x="32" y="190" width="136" height="24" rx="8" fill="#fff" stroke="#e6ddd4" strokeWidth="2" />
      <rect x="72" y="184" width="96" height="34" rx="10" fill="#4f9be8" />
      <path d="M80 196 h80 M80 206 h80" stroke="#8fc3f0" strokeWidth="3" />
      <ellipse cx="56" cy="186" rx="22" ry="12" fill="#fff" stroke="#e6ddd4" strokeWidth="2" />
    </g>
  );
}

export function Table() {
  return (
    <g>
      <rect x="22" y="150" width="156" height="14" rx="5" fill={WOOD} />
      <rect x="38" y="164" width="12" height="94" rx="4" fill={WOOD_DARK} />
      <rect x="150" y="164" width="12" height="94" rx="4" fill={WOOD_DARK} />
    </g>
  );
}

function House() {
  return (
    <g>
      <rect x="132" y="62" width="18" height="40" fill="#b0503f" />
      <rect x="34" y="122" width="132" height="136" fill="#ffe0a8" />
      <path d="M18 128 L100 52 L182 128 Z" fill="#e8564a" />
      <rect x="84" y="186" width="32" height="72" rx="6" fill={WOOD} />
      <circle cx="109" cy="224" r="3" fill="#f5c02e" />
      {[46, 124].map((x) => (
        <g key={x}>
          <rect x={x} y="146" width="30" height="30" rx="3" fill="#8fc3f0" stroke="#fff" strokeWidth="4" />
          <path d={`M${x + 15} 146 v30 M${x} 161 h30`} stroke="#fff" strokeWidth="3" />
        </g>
      ))}
    </g>
  );
}

/** One "My Home" picture by id: a thing, a coloured ball, or a ball / teddy placed on or under furniture. */
export function HomePic({ id, className = '' }: { id: HomePicId; className?: string }) {
  let body;
  switch (id) {
    case 'house':
      body = <House />;
      break;
    case 'bed':
      body = <Bed />;
      break;
    case 'table':
      body = <Table />;
      break;
    case 'teddy':
      body = <Teddy x={100} y={258} s={1.5} />;
      break;
    case 'ball-red':
    case 'ball-blue':
    case 'ball-yellow':
      body = <Ball cx={100} cy={196} r={60} color={BALL_COLORS[id.slice(5) as keyof typeof BALL_COLORS]} />;
      break;
    case 'ball-on-bed':
      body = (
        <>
          <Bed />
          <Ball cx={124} cy={164} r={20} color={BALL_COLORS.red} />
        </>
      );
      break;
    case 'ball-under-bed':
      body = (
        <>
          <Bed />
          <Ball cx={100} cy={240} r={17} color={BALL_COLORS.red} />
        </>
      );
      break;
    case 'teddy-on-table':
      body = (
        <>
          <Table />
          <Teddy x={100} y={150} s={0.62} />
        </>
      );
      break;
    case 'teddy-under-table':
      body = (
        <>
          <Table />
          <Teddy x={100} y={257} s={0.58} />
        </>
      );
      break;
  }
  return (
    <svg viewBox="0 0 200 270" className={`momo home-pic home-${id} ${className}`} role="img" aria-label={id}>
      <ellipse cx="100" cy="262" rx="84" ry="6" fill="#000" opacity="0.1" />
      {/* furniture is drawn a little larger so it fills the card like the other pictures */}
      {['bed', 'table', 'ball-on-bed', 'ball-under-bed', 'teddy-on-table', 'teddy-under-table'].includes(id) ? (
        <g transform="translate(100 262) scale(1.18) translate(-100 -262)">{body}</g>
      ) : (
        body
      )}
    </svg>
  );
}
