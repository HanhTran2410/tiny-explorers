import type { BugPicId, BugThing } from '../content';
import { ButterflyShape, LeafShape } from './Garden';
import { Momo } from './Momo';

// "From Caterpillar to Butterfly": eggs on a leaf, a hungry caterpillar, a cocoon and a butterfly.
// Scenes are 200 x 270; icons are 100 x 100.
const INK = '#3a2418';
const SKY = '#eef8ff';
const BRANCH = '#8a5a34';

/** A caterpillar facing right; (x, y) is the middle of its body, k its scale. */
export function CaterpillarShape({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {[-36, -24, -12, 0, 12].map((cx, i) => (
        <circle key={cx} cx={cx} cy={i % 2 ? -3 : 0} r="10" fill={i % 2 ? '#7cc95a' : '#5fb446'} stroke="#3f8f2e" strokeWidth="2" />
      ))}
      <circle cx="28" cy="-6" r="13" fill="#9ad66f" stroke="#3f8f2e" strokeWidth="2" />
      <circle cx="33" cy="-9" r="2.6" fill={INK} />
      <path d="M28 2 q4 3 8 0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M24 -18 q-4 -10 -8 -12 M32 -18 q2 -10 6 -13" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="16" cy="-30" r="2.6" fill="#e8564a" />
      <circle cx="38" cy="-31" r="2.6" fill="#e8564a" />
    </g>
  );
}

function CocoonShape({ x, y, k = 1, open = false }: { x: number; y: number; k?: number; open?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <line x1="0" y1="-48" x2="0" y2="-34" stroke="#c9a36b" strokeWidth="3" />
      {open ? (
        <path d="M-14 -30 Q-20 10 0 36 Q20 10 14 -30 L8 -8 L2 -26 L-4 -6 Z" fill="#c9a36b" stroke="#9c7642" strokeWidth="2" strokeLinejoin="round" />
      ) : (
        <>
          <path d="M0 -36 Q22 -20 16 12 Q10 36 0 40 Q-10 36 -16 12 Q-22 -20 0 -36 Z" fill="#c9a36b" stroke="#9c7642" strokeWidth="2" />
          <path d="M-14 -12 Q0 -6 14 -12 M-15 6 Q0 12 15 6 M-10 24 Q0 28 10 24" stroke="#9c7642" strokeWidth="2" fill="none" />
        </>
      )}
    </g>
  );
}

function Eggs({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} fill="#fff6d0" stroke="#d9c27a" strokeWidth="1.6">
      {[[-12, 0], [0, -4], [12, 0], [-6, 10], [6, 10]].map(([cx, cy]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="5" ry="6" />
      ))}
    </g>
  );
}

export function LadybugShape({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle cx="0" cy="-26" r="12" fill={INK} />
      <ellipse cx="0" cy="4" rx="30" ry="32" fill="#e8564a" stroke={INK} strokeWidth="3" />
      <line x1="0" y1="-28" x2="0" y2="36" stroke={INK} strokeWidth="3" />
      <g fill={INK}>
        <circle cx="-14" cy="-6" r="6" />
        <circle cx="14" cy="-6" r="6" />
        <circle cx="-16" cy="16" r="5" />
        <circle cx="16" cy="16" r="5" />
      </g>
      <circle cx="-5" cy="-30" r="2.4" fill="#fff" />
      <circle cx="5" cy="-30" r="2.4" fill="#fff" />
    </g>
  );
}

function Branch() {
  return <path d="M8 40 Q80 30 192 48" stroke={BRANCH} strokeWidth="10" fill="none" strokeLinecap="round" />;
}

/** A leaf with bites taken out of its edge. */
function BittenLeaf() {
  return (
    <g>
      <g transform="translate(118 96) scale(0.9)">
        <LeafShape />
      </g>
      <g fill={SKY}>
        <circle cx="168" cy="52" r="10" />
        <circle cx="158" cy="40" r="8" />
        <circle cx="166" cy="96" r="9" />
      </g>
    </g>
  );
}

function MomoLooks({ pose }: { pose: 'see' | 'clap' | 'happy' }) {
  return (
    <g transform="translate(-14 130) scale(0.5)">
      <Momo pose={pose} asGroup />
    </g>
  );
}

function Scene({ id }: { id: BugPicId }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={SKY} />
      <ellipse cx="100" cy="258" rx="98" ry="14" fill="#bfe3a5" />
      {id === 'bug-eggs' && (
        <>
          <g transform="translate(118 96) scale(0.9)">
            <LeafShape />
          </g>
          <Eggs x={120} y={92} k={1.3} />
        </>
      )}
      {id === 'caterpillar-eat' && (
        <>
          <BittenLeaf />
          <CaterpillarShape x={118} y={86} k={1.1} />
        </>
      )}
      {id === 'cocoon-hang' && (
        <>
          <Branch />
          <CocoonShape x={124} y={88} k={1.2} />
        </>
      )}
      {id === 'butterfly-out' && (
        <>
          <Branch />
          <CocoonShape x={60} y={88} k={0.9} open />
          <g transform="translate(140 110) scale(0.62)">
            <ButterflyShape />
          </g>
        </>
      )}
      <MomoLooks pose={id === 'butterfly-out' ? 'clap' : id === 'cocoon-hang' ? 'happy' : 'see'} />
    </g>
  );
}

/** Level 2 "From Caterpillar to Butterfly" scenes. */
export function BugPic({ id, className = '' }: { id: BugPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo bug-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}

/** Icons for the "missing" and count activities. */
export function BugIcon({ kind, className = 'thing-icon' }: { kind: BugThing; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={kind}>
      {kind === 'caterpillar' && <CaterpillarShape x={54} y={62} k={0.95} />}
      {kind === 'ladybug' && <LadybugShape x={50} y={52} k={1.2} />}
      {kind === 'cocoon' && <CocoonShape x={50} y={54} k={1.05} />}
    </svg>
  );
}
