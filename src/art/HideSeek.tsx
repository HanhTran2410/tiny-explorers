import type { HidePicId } from '../content';
import { PipShape } from './Bedroom';
import { Momo } from './Momo';

// "Hide and Seek": Momo hides behind, next to or in front of a tree while Pip counts to ten.
// Scenes are 200 x 270. The tree is the same in every picture so only Momo's place changes.
const GREEN = '#5cbf6e';
const DARK = '#3f9a52';

function Park() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#dff1ff" />
      <path d="M0 214 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#bfe3a5" />
    </g>
  );
}

/** A tree with its trunk centred on x; the crown is drawn by Crown so Momo can sit between them. */
function Trunk({ x, w = 44 }: { x: number; w?: number }) {
  return <path d={`M${x - w / 2} 244 L${x - w / 2 + 6} 96 H${x + w / 2 - 6} L${x + w / 2} 244 Z`} fill="#8a5a34" />;
}

function Crown({ x }: { x: number }) {
  return (
    <g fill={GREEN} transform="translate(0 -16)">
      <circle cx={x} cy="66" r="46" />
      <circle cx={x - 40} cy="100" r="32" />
      <circle cx={x + 40} cy="100" r="32" />
      <circle cx={x} cy="112" r="34" />
      <circle cx={x - 18} cy="78" r="6" fill={DARK} />
      <circle cx={x + 22} cy="98" r="6" fill={DARK} />
    </g>
  );
}

/** Pip, with the feet at (x, y); facing left unless right is set. */
function PipAt({ x, y, k = 0.6, right = false, eyesShut = false }: { x: number; y: number; k?: number; right?: boolean; eyesShut?: boolean }) {
  const sx = right ? k : -k;
  return (
    <g transform={`translate(${x - sx * 60} ${y - 108 * k}) scale(${sx} ${k})`}>
      <PipShape />
      {eyesShut && <path d="M60 50 Q82 34 100 56 Q84 62 60 50 Z" fill="#3a78c4" />}
    </g>
  );
}

function Scene({ id }: { id: HidePicId }) {
  switch (id) {
    case 'count-ten':
      return (
        <g>
          <Park />
          <Trunk x={120} />
          <Crown x={120} />
          <PipAt x={86} y={226} k={0.75} right eyesShut />
          <g fontFamily="inherit" fontWeight="800" fill="#f59a2e" textAnchor="middle">
            <text x="34" y="186" fontSize="22">1</text>
            <text x="44" y="154" fontSize="22">2</text>
            <text x="30" y="124" fontSize="22">3</text>
            <text x="164" y="196" fontSize="30">10</text>
          </g>
        </g>
      );
    case 'behind-tree':
      // Momo is drawn first, then the trunk and crown hide most of the body: only an ear, an eye and the tail show.
      return (
        <g>
          <Park />
          <g transform="translate(62 60) scale(0.72)">
            <Momo pose="stand" asGroup />
          </g>
          <Trunk x={100} w={76} />
          <Crown x={100} />
          <PipAt x={30} y={240} k={0.5} right />
        </g>
      );
    case 'next-to-tree':
      return (
        <g>
          <Park />
          <Trunk x={56} />
          <Crown x={56} />
          <g transform="translate(78 64) scale(0.68)">
            <Momo pose="happy" asGroup />
          </g>
        </g>
      );
    case 'in-front-tree':
      return (
        <g>
          <Park />
          <Trunk x={100} />
          <Crown x={100} />
          <g transform="translate(30 84) scale(0.66)">
            <Momo pose="wave" asGroup />
          </g>
        </g>
      );
    case 'found-you':
      return (
        <g>
          <Park />
          <Trunk x={40} />
          <Crown x={40} />
          <g transform="translate(36 70) scale(0.66)">
            <Momo pose="jump" asGroup />
          </g>
          <PipAt x={166} y={236} k={0.6} />
          <path d="M150 70 l6 12 l13 2 l-9 9 l2 13 l-12 -6 l-12 6 l2 -13 l-9 -9 l13 -2 Z" fill="#f5c02e" />
        </g>
      );
  }
}

/** One "Hide and Seek" picture by id. */
export function HidePic({ id, className = '' }: { id: HidePicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo hide-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
