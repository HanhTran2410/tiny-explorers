import type { ReactElement } from 'react';
import type { JobPicId, Pose } from '../content';
import { Momo } from './Momo';

// "Jobs & Helpers": Momo dressed up as a helper, with a hat and a tool that say the job. 200 x 270 box.
// Momo is drawn at 0.8 like the weather scenes, so the head top sits near y 92 and the centre at x 100.
const INK = '#3a2418';
const RED = '#e8564a';
const BLUE = '#4f9be8';
const YELLOW = '#f5c02e';
const S = 0.8;
const X0 = 20;
const Y0 = 54;

function Dressed({ pose, bg, children, under }: { pose: Pose; bg: string; children: ReactElement; under?: ReactElement }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={bg} />
      <ellipse cx="100" cy="262" rx="80" ry="8" fill="#000" opacity="0.06" />
      {under}
      <g transform={`translate(${X0} ${Y0}) scale(${S})`}>
        <Momo pose={pose} asGroup />
      </g>
      {children}
    </g>
  );
}

/** A carrot pointing down, top centre at (x, y). */
export function CarrotShape({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-4 0 Q-14 -22 -6 -30 M0 0 Q0 -26 6 -32 M4 0 Q16 -20 12 -28" stroke="#5cbf6e" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M-14 0 L14 0 Q12 40 0 70 Q-12 40 -14 0 Z" fill="#f59a2e" />
      <path d="M-8 18 L0 18 M-4 34 L6 34 M-2 50 L4 50" stroke="#d97b1c" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** A red fire helmet, centred on (x, y) at the brim. */
export function HelmetShape({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-36 0 Q-36 -42 0 -42 Q36 -42 36 0 Z" fill={RED} />
      <path d="M0 -42 L0 0" stroke="#c43f34" strokeWidth="6" />
      <path d="M-10 -30 L10 -30 L10 -12 L0 -6 L-10 -12 Z" fill={YELLOW} />
      <path d="M-50 0 L50 0 Q46 10 30 10 L-30 10 Q-46 10 -50 0 Z" fill="#c43f34" />
    </g>
  );
}

function Doctor() {
  return (
    <Dressed pose="stand" bg="#eef8ff">
      <g>
        {/* white cap with a red cross */}
        <path d="M70 96 Q70 66 100 66 Q130 66 130 96 Z" fill="#fff" stroke="#c6cdd4" strokeWidth="2.5" />
        <rect x="95" y="72" width="10" height="20" fill={RED} />
        <rect x="90" y="77" width="20" height="10" fill={RED} />
        {/* stethoscope round the neck */}
        <path d="M80 176 Q78 206 92 212 M120 176 Q122 206 108 212 M100 212 L100 226" stroke={INK} strokeWidth="3.5" fill="none" />
        <circle cx="100" cy="230" r="7" fill="#9aa5b1" stroke={INK} strokeWidth="2.5" />
        {/* doctor bag in the right hand */}
        <rect x="128" y="214" width="46" height="34" rx="6" fill="#8a5a34" />
        <path d="M140 214 Q140 204 151 204 Q162 204 162 214" stroke="#6b4331" strokeWidth="4" fill="none" />
        <rect x="146" y="223" width="10" height="16" fill="#fff" />
        <rect x="143" y="226" width="16" height="10" fill="#fff" />
      </g>
    </Dressed>
  );
}

function Firefighter() {
  return (
    <Dressed pose="hold" bg="#fff1e8">
      <g>
        <HelmetShape x={100} y={96} s={0.86} />
        {/* hose in the raised hand, water spraying up and away */}
        <path d="M156 138 Q170 180 150 258" stroke="#6b4331" strokeWidth="7" fill="none" strokeLinecap="round" />
        <rect x="148" y="122" width="16" height="22" rx="4" fill="#9aa5b1" />
        <g stroke={BLUE} strokeWidth="5" strokeLinecap="round" opacity="0.85">
          <path d="M158 118 Q170 70 196 50" fill="none" />
          <path d="M152 116 Q156 64 176 34" fill="none" />
        </g>
        <g fill={BLUE} opacity="0.85">
          <circle cx="190" cy="36" r="4" />
          <circle cx="182" cy="22" r="3" />
          <circle cx="168" cy="22" r="3" />
        </g>
      </g>
    </Dressed>
  );
}

function Chef() {
  return (
    <Dressed pose="stand" bg="#fff8ec">
      <g>
        {/* tall chef hat */}
        <rect x="76" y="76" width="48" height="20" fill="#fff" stroke="#d9dee4" strokeWidth="2.5" />
        <g fill="#fff" stroke="#d9dee4" strokeWidth="2.5">
          <circle cx="80" cy="60" r="18" />
          <circle cx="120" cy="60" r="18" />
          <circle cx="100" cy="48" r="22" />
        </g>
        <rect x="78" y="62" width="44" height="20" fill="#fff" />
        {/* frying pan in the right hand with an egg */}
        <rect x="132" y="212" width="40" height="8" rx="4" fill={INK} transform="rotate(-20 132 216)" />
        <ellipse cx="170" cy="196" rx="26" ry="10" fill="#4a3a33" />
        <ellipse cx="170" cy="193" rx="14" ry="6" fill="#fff" />
        <circle cx="172" cy="192" r="4" fill={YELLOW} />
      </g>
    </Dressed>
  );
}

function Farmer() {
  return (
    <Dressed pose="hold" bg="#f3f9e6" under={<rect x="0" y="232" width="200" height="38" rx="0" fill="#c9a26b" />}>
      <g>
        {/* straw hat */}
        <path d="M72 94 Q72 60 100 60 Q128 60 128 94 Z" fill="#f1cf7a" stroke="#c9a24a" strokeWidth="2.5" />
        <path d="M73 86 Q100 92 127 86 L128 94 L72 94 Z" fill={RED} />
        <ellipse cx="100" cy="95" rx="58" ry="10" fill="#f1cf7a" stroke="#c9a24a" strokeWidth="2.5" />
        {/* a carrot held up */}
        <CarrotShape x={158} y={92} s={0.8} />
        {/* carrots growing in the soil */}
        <g stroke="#5cbf6e" strokeWidth="5" strokeLinecap="round">
          <path d="M22 240 L16 226 M26 240 L28 224 M30 240 L38 228" />
          <path d="M176 240 L170 226 M180 240 L182 224 M184 240 L192 228" />
        </g>
      </g>
    </Dressed>
  );
}

function Teacher() {
  return (
    <Dressed
      pose="wave"
      bg="#fff8ec"
      under={
        <g>
          <rect x="6" y="24" width="188" height="64" rx="6" fill="#3f7a5a" stroke="#8a5a34" strokeWidth="6" />
          <text x="100" y="72" textAnchor="middle" fontSize="40" fontWeight="700" fill="#fff" fontFamily="system-ui, sans-serif">
            A B C
          </text>
        </g>
      }
    >
      <g>
        {/* round glasses */}
        <g fill="none" stroke={INK} strokeWidth="3">
          <circle cx="86" cy="140" r="11" />
          <circle cx="114" cy="140" r="11" />
          <path d="M97 140 L103 140" />
        </g>
        {/* a book in the left hand */}
        <rect x="34" y="200" width="40" height="30" rx="3" fill={BLUE} />
        <rect x="38" y="204" width="32" height="22" rx="2" fill="#fff" />
        <path d="M54 204 L54 226" stroke={BLUE} strokeWidth="3" />
      </g>
    </Dressed>
  );
}

const SCENES: Record<JobPicId, () => ReactElement> = { doctor: Doctor, firefighter: Firefighter, chef: Chef, farmer: Farmer, teacher: Teacher };

/** One "Jobs & Helpers" picture by id. */
export function JobPic({ id, className = '' }: { id: JobPicId; className?: string }) {
  const Body = SCENES[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo job-pic job-${id} ${className}`} role="img" aria-label={id}>
      <Body />
    </svg>
  );
}

/** For counting: one carrot or one fire helmet in its own SVG. */
export function JobIcon({ kind }: { kind: 'carrot' | 'helmet' }) {
  return kind === 'carrot' ? (
    <svg viewBox="-40 -38 80 112" aria-label="carrot">
      <CarrotShape x={0} y={0} />
    </svg>
  ) : (
    <svg viewBox="-54 -48 108 64" aria-label="helmet">
      <HelmetShape x={0} y={0} />
    </svg>
  );
}
