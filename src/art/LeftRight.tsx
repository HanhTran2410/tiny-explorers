import type { LRPicId, RoomThing } from '../content';
import { Toy } from './Bedroom';
import { Momo } from './Momo';

// "Left and Right": two toys on a low shelf, one on the left and one on the right (as the child sees them).
// Scenes are 200 x 270.
const WOOD = '#b98556';

function Shelf({ left, right }: { left: RoomThing; right: RoomThing }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff4e0" />
      <path d="M0 236 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
      {/* a picture on the wall marks the middle */}
      <rect x="82" y="34" width="36" height="30" rx="4" fill="#fff" stroke={WOOD} strokeWidth="4" />
      <path d="M88 58 l8 -12 l6 8 l4 -5 l8 9 Z" fill="#5cbf6e" />
      <rect x="10" y="168" width="180" height="14" rx="5" fill={WOOD} />
      <rect x="18" y="182" width="12" height="56" rx="3" fill={WOOD} />
      <rect x="170" y="182" width="12" height="56" rx="3" fill={WOOD} />
      <rect x="94" y="182" width="12" height="56" rx="3" fill={WOOD} opacity="0.7" />
      <Toy kind={left} x={54} y={170} k={1.25} />
      <Toy kind={right} x={146} y={170} k={1.25} />
    </g>
  );
}

function Scene({ id }: { id: LRPicId }) {
  if (id === 'lr-tidy')
    return (
      <g>
        <Shelf left="teddy" right="ball" />
        <g transform="translate(58 150) scale(0.42)">
          <Momo pose="clap" asGroup />
        </g>
      </g>
    );
  const [, left, right] = id.split('-') as [string, RoomThing, RoomThing];
  return <Shelf left={left} right={right} />;
}

/** Level 3 "Left and Right" scenes. */
export function LRPic({ id, className = '' }: { id: LRPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo lr-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
