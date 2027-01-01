import type { PlantPicId } from '../content';
import { FlowerHead } from './Garden';
import { Momo } from './Momo';

// "The Seed Needs Water and Sun to Grow": a plant in a pot with water, with sun, without them, and in bloom.
// Scenes are 200 x 270.
const GREEN = '#5cbf6e';
const DARK_GREEN = '#3f9a52';

function Room({ wall = '#fff8ec' }: { wall?: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={wall} />
      <path d="M0 236 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
    </g>
  );
}

/** A clay pot with a plant, standing on (x, 236). state: fresh, dry (drooping, brown) or pale (no sun). */
function PotPlant({ x, state = 'fresh', tall = false }: { x: number; state?: 'fresh' | 'dry' | 'pale'; tall?: boolean }) {
  const leaf = state === 'dry' ? '#b9a06a' : state === 'pale' ? '#c9dcae' : GREEN;
  const stem = state === 'dry' ? '#9a8350' : state === 'pale' ? '#b5c99a' : DARK_GREEN;
  const top = tall ? 100 : 160;
  return (
    <g>
      {state === 'dry' ? (
        <path d={`M${x} 200 Q${x - 4} 130 ${x + 30} 150`} stroke={stem} strokeWidth="5" fill="none" />
      ) : (
        <path d={`M${x} 200 Q${x - 2} ${(top + 200) / 2} ${x} ${top}`} stroke={stem} strokeWidth="6" fill="none" />
      )}
      {state === 'dry' ? (
        <g fill={leaf}>
          <path d={`M${x} 166 Q${x - 22} 172 ${x - 30} 190 Q${x - 8} 184 ${x} 172 Z`} />
          <path d={`M${x + 28} 150 Q${x + 42} 164 ${x + 38} 184 Q${x + 26} 170 ${x + 26} 154 Z`} />
        </g>
      ) : (
        <g fill={leaf}>
          <path d={`M${x} ${top + 30} Q${x - 28} ${top + 32} ${x - 36} ${top + 8} Q${x - 8} ${top + 6} ${x} ${top + 26} Z`} />
          <path d={`M${x} ${top + 20} Q${x + 26} ${top + 14} ${x + 34} ${top - 10} Q${x + 8} ${top - 8} ${x} ${top + 16} Z`} />
        </g>
      )}
      {tall && state === 'fresh' && <FlowerHead x={x} y={top - 20} r={22} />}
      <path d={`M${x - 30} 196 H${x + 30} L${x + 22} 236 H${x - 22} Z`} fill="#d9774a" />
      <rect x={x - 34} y="190" width="68" height="12" rx="4" fill="#c4663c" />
    </g>
  );
}

function Sun({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="18" fill="#f5c02e" />
      <g stroke="#f5c02e" strokeWidth="4" strokeLinecap="round">
        <path d={`M${x} ${y - 26} v-8 M${x} ${y + 26} v8 M${x - 26} ${y} h-8 M${x + 26} ${y} h8 M${x - 19} ${y - 19} l-6 -6 M${x + 19} ${y + 19} l6 6 M${x + 19} ${y - 19} l6 -6 M${x - 19} ${y + 19} l-6 6`} />
      </g>
    </g>
  );
}

function Scene({ id }: { id: PlantPicId }) {
  switch (id) {
    case 'plant-water':
      return (
        <g>
          <Room />
          <PotPlant x={140} />
          <g transform="translate(-2 78) scale(0.62)">
            <Momo pose="hold" asGroup />
          </g>
          {/* the watering can in Momo's raised paw, pouring on the plant */}
          <g transform="translate(92 120) rotate(20)">
            <rect x="0" y="0" width="34" height="26" rx="6" fill="#4f9be8" />
            <path d="M34 8 L56 -4 L58 2 L36 16 Z" fill="#4f9be8" />
            <path d="M6 0 Q17 -14 28 0" stroke="#3a78c4" strokeWidth="4" fill="none" />
          </g>
          <g fill="#8fc8f5">
            <circle cx="152" cy="132" r="3" />
            <circle cx="146" cy="146" r="3" />
            <circle cx="156" cy="152" r="3" />
            <circle cx="150" cy="166" r="3" />
          </g>
        </g>
      );
    case 'plant-sun':
      return (
        <g>
          <Room />
          <rect x="30" y="24" width="140" height="120" rx="8" fill="#cfe9fb" stroke="#b98556" strokeWidth="6" />
          <path d="M100 24 V144 M30 84 H170" stroke="#b98556" strokeWidth="4" />
          <Sun x={134} y={56} />
          <g stroke="#ffe27a" strokeWidth="6" opacity="0.6" strokeLinecap="round">
            <path d="M120 96 L108 168 M140 100 L120 170" />
          </g>
          <rect x="20" y="186" width="160" height="10" rx="4" fill="#b98556" />
          <g transform="translate(0 -10)">
            <PotPlant x={100} />
          </g>
        </g>
      );
    case 'plant-dry':
      return (
        <g>
          <Room wall="#fbeee0" />
          <PotPlant x={100} state="dry" />
          <path d="M60 246 q10 -6 20 0 M120 250 q10 -6 20 0" stroke="#c9a57a" strokeWidth="3" fill="none" />
          <text x="100" y="60" textAnchor="middle" fontSize="20" fontWeight="800" fill="#b9742e">No water ...</text>
        </g>
      );
    case 'plant-dark':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#4a4f66" />
          <path d="M0 236 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#6b6257" />
          <PotPlant x={100} state="pale" />
          <text x="100" y="60" textAnchor="middle" fontSize="20" fontWeight="800" fill="#d8dcf0">No sun ...</text>
        </g>
      );
    case 'plant-grow':
      return (
        <g>
          <Room />
          <Sun x={166} y={40} />
          <PotPlant x={132} tall />
          <g transform="translate(-4 86) scale(0.6)">
            <Momo pose="happy" asGroup />
          </g>
        </g>
      );
  }
}

/** Level 3 plant scenes. */
export function PlantPic({ id, className = '' }: { id: PlantPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo plant-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
