import type { ReactElement } from 'react';
import type { PartyPicId } from '../content';
import { Momo } from './Momo';

// "Festivals & Fun": a birthday cake, a gift, a star lantern, fireworks, and Momo at a party. 200 x 270 box.
const INK = '#3a2418';
const RED = '#e8564a';
const BLUE = '#4f9be8';
const YELLOW = '#f5c02e';
const PINK = '#ff8fb8';

/** One candle with its flame, bottom centre at (x, y). */
export function CandleShape({ x, y, color = BLUE }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-5" y="-40" width="10" height="40" rx="3" fill={color} />
      <path d="M-5 -30 L5 -36 M-5 -18 L5 -24 M-5 -6 L5 -12" stroke="#fff" strokeWidth="2.5" opacity="0.8" />
      <path d="M0 -62 Q10 -50 0 -44 Q-10 -50 0 -62 Z" fill="#f7a44a" />
      <path d="M0 -56 Q4 -50 0 -47 Q-4 -50 0 -56 Z" fill="#fff3b0" />
    </g>
  );
}

function Cake() {
  const candles = [BLUE, '#5cbf6e', RED, YELLOW];
  return (
    <g transform="translate(100 250) scale(1.2) translate(-100 -250)">
      <ellipse cx="100" cy="250" rx="86" ry="14" fill="#e6e9ee" />
      <rect x="30" y="176" width="140" height="70" rx="10" fill="#f6d1a6" />
      <path d="M30 186 Q30 176 40 176 L160 176 Q170 176 170 186 L170 198 Q156 212 142 198 Q128 212 114 198 Q100 212 86 198 Q72 212 58 198 Q44 212 30 198 Z" fill="#fff" />
      <rect x="30" y="222" width="140" height="8" fill={PINK} />
      <g fill={RED}>
        <circle cx="54" cy="212" r="4" />
        <circle cx="100" cy="214" r="4" />
        <circle cx="146" cy="212" r="4" />
      </g>
      {candles.map((c, i) => (
        <CandleShape key={c} x={58 + i * 28} y={178} color={c} />
      ))}
    </g>
  );
}

/** A wrapped gift box, centred on (0, 0), about 100 wide. */
export function GiftShape() {
  return (
    <g>
      <rect x="-50" y="-30" width="100" height="70" rx="6" fill={BLUE} />
      <rect x="-56" y="-46" width="112" height="22" rx="6" fill="#6aaef0" />
      <rect x="-8" y="-46" width="16" height="86" fill={YELLOW} />
      <path d="M0 -46 Q-36 -84 -38 -58 Q-38 -44 0 -46 Z M0 -46 Q36 -84 38 -58 Q38 -44 0 -46 Z" fill={YELLOW} stroke="#d9a82a" strokeWidth="2.5" />
    </g>
  );
}

function Gift() {
  return (
    <g>
      <ellipse cx="100" cy="250" rx="70" ry="10" fill="#000" opacity="0.06" />
      <g transform="translate(100 196) scale(1.3)">
        <GiftShape />
      </g>
      <g fill={YELLOW}>
        <path d="M40 70 l4 10 l10 2 l-8 6 l2 10 l-8 -6 l-8 6 l2 -10 l-8 -6 l10 -2 Z" />
        <path d="M160 50 l3 8 l8 1 l-6 5 l2 8 l-7 -5 l-7 5 l2 -8 l-6 -5 l8 -1 Z" />
      </g>
    </g>
  );
}

/** A five-point star lantern on a stick, star centred on (0, 0). */
export function LanternShape({ glow = true }: { glow?: boolean }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? 56 : 24;
    return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  return (
    <g>
      {glow && (
        <g stroke="#ffe28a" strokeWidth="4" strokeLinecap="round">
          {Array.from({ length: 10 }, (_, i) => {
            const t = -Math.PI / 2 + Math.PI / 10 + (i * Math.PI) / 5;
            return <line key={i} x1={44 * Math.cos(t)} y1={44 * Math.sin(t)} x2={64 * Math.cos(t)} y2={64 * Math.sin(t)} />;
          })}
        </g>
      )}
      <polygon points={pts} fill={RED} stroke="#c43f34" strokeWidth="3" strokeLinejoin="round" />
      <circle r="12" fill="#ffd95c" />
      <path d="M-20 40 L-14 64 M0 46 L0 72 M20 40 L14 64" stroke={YELLOW} strokeWidth="4" strokeLinecap="round" />
      <path d="M30 -30 L86 -90" stroke="#8a5a34" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

function Lantern() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#2f3a66" />
      <circle cx="44" cy="46" r="22" fill="#fff3b0" />
      <circle cx="54" cy="40" r="18" fill="#2f3a66" />
      <g fill="#fff3b0">
        <circle cx="150" cy="40" r="2.5" />
        <circle cx="176" cy="74" r="2" />
        <circle cx="30" cy="120" r="2" />
        <circle cx="172" cy="214" r="2.5" />
      </g>
      <g transform="translate(92 160)">
        <LanternShape />
      </g>
    </g>
  );
}

function Burst({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g stroke={color} strokeWidth="4" strokeLinecap="round">
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return <line key={i} x1={x + r * 0.35 * Math.cos(a)} y1={y + r * 0.35 * Math.sin(a)} x2={x + r * Math.cos(a)} y2={y + r * Math.sin(a)} />;
      })}
      <circle cx={x} cy={y} r="4" fill={color} stroke="none" />
    </g>
  );
}

function Fireworks() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#2f3a66" />
      <Burst x={60} y={70} r={42} color={YELLOW} />
      <Burst x={146} y={96} r={36} color={PINK} />
      <Burst x={96} y={160} r={30} color="#7fd18b" />
      <path d="M0 236 L30 220 L56 232 L84 214 L120 230 L150 216 L200 234 L200 246 Q200 270 176 270 L24 270 Q0 270 0 246 Z" fill="#1f2747" />
    </g>
  );
}

/** A party balloon on a string, centred on (x, y). */
function Balloon({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <path d={`M${x} ${y + 26} Q${x - 8} ${y + 60} ${x + 2} ${y + 96}`} stroke={INK} strokeWidth="1.5" fill="none" />
      <ellipse cx={x} cy={y} rx="20" ry="25" fill={color} />
      <path d={`M${x - 4} ${y + 25} L${x + 4} ${y + 25} L${x} ${y + 31} Z`} fill={color} />
      <ellipse cx={x - 7} cy={y - 9} rx="5" ry="7" fill="#fff" opacity="0.5" />
    </g>
  );
}

function Party() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff4f8" />
      <Balloon x={28} y={58} color={RED} />
      <Balloon x={172} y={52} color={BLUE} />
      <Balloon x={160} y={120} color={YELLOW} />
      <g transform="translate(20 54) scale(0.8)">
        <Momo pose="happy" asGroup />
      </g>
      {/* party hat */}
      <path d="M78 96 L100 40 L122 96 Z" fill={PINK} />
      <path d="M86 76 L114 76 M92 60 L108 60" stroke={YELLOW} strokeWidth="5" />
      <circle cx="100" cy="40" r="7" fill={YELLOW} />
      {/* confetti */}
      <g>
        <rect x="40" y="128" width="8" height="5" fill={YELLOW} transform="rotate(30 44 130)" />
        <rect x="150" y="186" width="8" height="5" fill={PINK} transform="rotate(-20 154 188)" />
        <rect x="30" y="200" width="8" height="5" fill={BLUE} transform="rotate(10 34 202)" />
        <rect x="132" y="30" width="8" height="5" fill="#5cbf6e" transform="rotate(-30 136 32)" />
      </g>
    </g>
  );
}

const SCENES: Record<PartyPicId, () => ReactElement> = { cake: Cake, gift: Gift, lantern: Lantern, fireworks: Fireworks, party: Party };

/** One "Festivals & Fun" picture by id. */
export function PartyPic({ id, className = '' }: { id: PartyPicId; className?: string }) {
  const Body = SCENES[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo party-pic party-${id} ${className}`} role="img" aria-label={id}>
      <Body />
    </svg>
  );
}

/** For counting: one candle, one gift or one star lantern in its own SVG. */
export function PartyIcon({ kind, n = 0 }: { kind: 'candle' | 'gift' | 'lantern'; n?: number }) {
  if (kind === 'candle')
    return (
      <svg viewBox="-20 -66 40 70" aria-label="candle">
        <CandleShape x={0} y={0} color={[BLUE, '#5cbf6e', RED, YELLOW, PINK][n % 5]} />
      </svg>
    );
  if (kind === 'gift')
    return (
      <svg viewBox="-60 -90 120 134" aria-label="gift">
        <GiftShape />
      </svg>
    );
  return (
    <svg viewBox="-60 -96 152 172" aria-label="star lantern">
      <LanternShape glow={false} />
    </svg>
  );
}
