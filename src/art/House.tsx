import type { HousePicId, HouseThing } from '../content';
import { CareIcon } from './Care';
import { Bed } from './Home';
import { Momo } from './Momo';

// "Rooms in My House": Momo in the bedroom, kitchen and living room, and room icons to sort things into.
// Room icons are drawn in a 100 x 100 box.

function PotShape() {
  return (
    <g>
      <rect x="8" y="70" width="84" height="26" rx="4" fill="#9aa5b1" />
      <circle cx="30" cy="83" r="6" fill="#3a3f47" />
      <circle cx="70" cy="83" r="6" fill="#3a3f47" />
      <path d="M22 40 H78 L74 68 Q74 72 70 72 H30 Q26 72 26 68 Z" fill="#e8564a" />
      <rect x="18" y="34" width="64" height="8" rx="4" fill="#c43f34" />
      <path d="M14 46 H22 M78 46 H86" stroke="#c43f34" strokeWidth="5" strokeLinecap="round" />
      <path d="M40 26 q-6 -8 0 -16 M56 26 q-6 -8 0 -16" stroke="#b8c0c9" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}

function TubShape() {
  return (
    <g>
      <path d="M78 46 V18 Q78 8 68 8 Q60 8 60 16" stroke="#9aa5b1" strokeWidth="5" fill="none" strokeLinecap="round" />
      <g fill="#fff" stroke="#bfe0f5" strokeWidth="2">
        <circle cx="28" cy="46" r="9" />
        <circle cx="44" cy="40" r="11" />
        <circle cx="60" cy="46" r="8" />
      </g>
      <path d="M6 50 H94 V62 Q94 88 68 88 H32 Q6 88 6 62 Z" fill="#fff" stroke="#9fc8ea" strokeWidth="3" />
      <path d="M22 88 L18 96 M78 88 L82 96" stroke="#9aa5b1" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function BedShape() {
  return (
    <g transform="translate(-4 -78) scale(0.54)">
      <Bed />
    </g>
  );
}

function SofaShape() {
  return (
    <g>
      <rect x="14" y="30" width="72" height="34" rx="12" fill="#4f9be8" />
      <rect x="6" y="50" width="88" height="30" rx="12" fill="#3a78c4" />
      <rect x="4" y="44" width="16" height="40" rx="8" fill="#4f9be8" />
      <rect x="80" y="44" width="16" height="40" rx="8" fill="#4f9be8" />
      <path d="M14 84 V94 M86 84 V94" stroke="#6b4331" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

/** A room icon to sort into, or a bathroom thing to sort. */
export function HouseIcon({ kind }: { kind: HouseThing }) {
  if (kind === 'toothbrush' || kind === 'rubber-duck')
    return <CareIcon kind={kind} className="thing-icon" />;
  const Body = { pot: PotShape, tub: TubShape, 'bed-icon': BedShape, sofa: SofaShape }[kind];
  return (
    <svg viewBox="0 0 100 100" className="thing-icon" aria-label={kind}>
      <Body />
    </svg>
  );
}

function Room({ wall }: { wall: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={wall} />
      <path d="M0 222 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
    </g>
  );
}

function Scene({ id }: { id: HousePicId }) {
  switch (id) {
    case 'in-bedroom':
      return (
        <g>
          <Room wall="#e9e4fb" />
          <path d="M150 30 a22 22 0 1 0 22 30 a18 18 0 1 1 -22 -30 Z" fill="#f5c02e" />
          <g transform="translate(40 40) scale(0.8)">
            <Bed />
          </g>
          <g transform="translate(-10 84) scale(0.62)">
            <Momo pose="sleepy" asGroup />
          </g>
        </g>
      );
    case 'in-kitchen':
      return (
        <g>
          <Room wall="#e9f4f1" />
          <g transform="translate(104 104) scale(0.9)">
            <PotShape />
          </g>
          <rect x="104" y="190" width="90" height="34" fill="#c9d4dc" />
          <g transform="translate(-8 70) scale(0.72)">
            <Momo pose="happy" asGroup />
          </g>
        </g>
      );
    case 'in-living':
      return (
        <g>
          <Room wall="#fff3dc" />
          <rect x="10" y="186" width="74" height="36" rx="4" fill="#b07a4f" />
          <rect x="16" y="196" width="62" height="4" rx="2" fill="#8a5a36" />
          <rect x="44" y="176" width="8" height="12" fill="#3a3f47" />
          <rect x="12" y="124" width="72" height="54" rx="6" fill="#3a3f47" />
          <rect x="18" y="130" width="60" height="42" rx="3" fill="#8fc8f5" />
          <circle cx="36" cy="146" r="7" fill="#f5c02e" />
          <path d="M18 172 L44 152 L62 164 L78 156 V172 Z" fill="#5cbf6e" />
          <g transform="translate(92 136) scale(1.06)">
            <rect x="14" y="30" width="72" height="34" rx="12" fill="#4f9be8" />
          </g>
          <g transform="translate(88 82) scale(0.5)">
            <Momo pose="happy" asGroup />
          </g>
          <g transform="translate(92 136) scale(1.06)">
            <rect x="6" y="50" width="88" height="30" rx="12" fill="#3a78c4" />
            <rect x="4" y="44" width="16" height="40" rx="8" fill="#4f9be8" />
            <rect x="80" y="44" width="16" height="40" rx="8" fill="#4f9be8" />
            <path d="M14 84 V94 M86 84 V94" stroke="#6b4331" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>
      );
  }
}

/** One "Rooms in My House" picture by id. */
export function HousePic({ id, className = '' }: { id: HousePicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo house-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
