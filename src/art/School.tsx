import type { SchoolPicId } from '../content';

// "At School": the school building and school things, each drawn in a 100 x 100 box.
type Thing = Exclude<SchoolPicId, 'school'>;

function Pencil({ x = 0, y = 0, rot = 0, color = '#f5c02e' }: { x?: number; y?: number; rot?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot} 50 50)`}>
      <rect x="18" y="42" width="56" height="16" fill={color} stroke="#d9a82a" strokeWidth="2" />
      <rect x="10" y="42" width="10" height="16" rx="3" fill="#ff8fb8" />
      <rect x="18" y="42" width="5" height="16" fill="#c9c9c9" />
      <path d="M74 42 L90 50 L74 58 Z" fill="#f4d9b0" />
      <path d="M85 47.5 L90 50 L85 52.5 Z" fill="#3a2418" />
    </g>
  );
}

function Crayon({ x, color }: { x: number; color: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="0" y="30" width="18" height="60" rx="3" fill={color} />
      <path d="M0 30 L9 10 L18 30 Z" fill={color} />
      <rect x="0" y="46" width="18" height="22" fill="#fff" opacity="0.35" />
    </g>
  );
}

function ThingShape({ kind }: { kind: Thing }) {
  switch (kind) {
    case 'bag':
      return (
        <g>
          <path d="M34 20 Q34 6 50 6 Q66 6 66 20" stroke="#3a78c4" strokeWidth="6" fill="none" />
          <rect x="16" y="18" width="68" height="76" rx="16" fill="#4f9be8" />
          <rect x="26" y="52" width="48" height="32" rx="8" fill="#3a78c4" />
          <path d="M16 36 Q50 48 84 36" stroke="#3a78c4" strokeWidth="4" fill="none" />
          <circle cx="50" cy="44" r="4" fill="#f5c02e" />
        </g>
      );
    case 'book':
      return (
        <g>
          <path d="M50 26 Q30 14 6 20 L6 84 Q30 78 50 90 Z" fill="#fff" stroke="#e8564a" strokeWidth="4" strokeLinejoin="round" />
          <path d="M50 26 Q70 14 94 20 L94 84 Q70 78 50 90 Z" fill="#fff" stroke="#e8564a" strokeWidth="4" strokeLinejoin="round" />
          <path d="M14 36 Q30 32 42 38 M14 48 Q30 44 42 50 M14 60 Q30 56 42 62 M58 38 Q70 32 86 36 M58 50 Q70 44 86 48 M58 62 Q70 56 86 60" stroke="#c9b8a8" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'pencil':
      return (
        <g transform="translate(50 50) scale(1.3) translate(-50 -50)">
          <Pencil rot={-35} />
        </g>
      );
    case 'crayons':
      return (
        <g>
          <Crayon x={14} color="#e8564a" />
          <Crayon x={41} color="#4f9be8" />
          <Crayon x={68} color="#5cbf6e" />
        </g>
      );
  }
}

/** For counting: one pencil or one book in its own SVG. */
export function SchoolIcon({ kind }: { kind: 'pencil' | 'book' }) {
  return (
    <svg viewBox="0 0 100 100" aria-label={kind}>
      <ThingShape kind={kind} />
    </svg>
  );
}

function School() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#dff1ff" />
      <ellipse cx="100" cy="262" rx="96" ry="14" fill="#bfe3a5" />
      {/* flag */}
      <line x1="100" y1="22" x2="100" y2="70" stroke="#8a5a34" strokeWidth="4" />
      <path d="M100 24 L130 32 L100 42 Z" fill="#e8564a" />
      <rect x="16" y="112" width="168" height="144" fill="#f6c9a8" />
      <path d="M6 118 L100 66 L194 118 Z" fill="#5c8fd6" />
      {/* clock */}
      <circle cx="100" cy="100" r="15" fill="#fff" stroke="#3a2418" strokeWidth="3" />
      <path d="M100 92 V100 H107" stroke="#3a2418" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* windows */}
      {[30, 70, 110, 150].map((x) => (
        <rect key={x} x={x} y="130" width="22" height="24" rx="3" fill="#8fc3f0" stroke="#fff" strokeWidth="3" />
      ))}
      {[30, 150].map((x) => (
        <rect key={x} x={x} y="176" width="22" height="24" rx="3" fill="#8fc3f0" stroke="#fff" strokeWidth="3" />
      ))}
      {/* door */}
      <path d="M78 256 V196 Q100 176 122 196 V256 Z" fill="#b07a4a" />
      <line x1="100" y1="188" x2="100" y2="256" stroke="#8a5a34" strokeWidth="3" />
    </g>
  );
}

/** One "At School" picture: the school, or a school thing in the middle of the box. */
export function SchoolPic({ id, className = '' }: { id: SchoolPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo school-pic school-${id} ${className}`} role="img" aria-label={id}>
      {id === 'school' ? (
        <School />
      ) : (
        <g transform="translate(28 63) scale(1.44)">
          <ThingShape kind={id} />
        </g>
      )}
    </svg>
  );
}
