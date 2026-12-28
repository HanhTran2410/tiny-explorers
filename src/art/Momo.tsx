import type { PointerEvent } from 'react';
import type { BodyPart, Pose } from '../content';

type Pt = [number, number];
type PoseDef = { left: Pt; right: Pt; lift: number; tuck: boolean };

// Hand positions per pose (viewBox 200 x 270). Shoulders sit at (62,158) and (138,158).
const POSES: Record<Pose, PoseDef> = {
  stand: { left: [52, 206], right: [148, 206], lift: 0, tuck: false },
  happy: { left: [32, 172], right: [168, 172], lift: 0, tuck: false },
  wave: { left: [52, 206], right: [170, 104], lift: 0, tuck: false },
  clap: { left: [89, 176], right: [111, 176], lift: 0, tuck: false },
  jump: { left: [34, 108], right: [166, 108], lift: 26, tuck: true },
};

const SHOULDER_L: Pt = [62, 158];
const SHOULDER_R: Pt = [138, 158];

// Soft peach palette: limbs a clear brown so actions read against the body.
const C = {
  fur: '#f2a25f',
  furBody: '#ee9852',
  cream: '#fff3e3',
  belly: '#fde3c4',
  limb: '#8a5a44',
  paw: '#6b4331',
  earIn: '#9a6448',
  tail: '#ea9350',
  stripe: '#c27645',
  tear: '#d98a5a',
  eye: '#3a2418',
  blush: '#ff9f8c',
  motion: '#f7b32b',
};

/** Arm from shoulder to hand with a slight outward elbow bend. */
function armPath([sx, sy]: Pt, [hx, hy]: Pt, side: 1 | -1) {
  const mx = (sx + hx) / 2;
  const my = (sy + hy) / 2;
  const len = Math.hypot(hx - sx, hy - sy) || 1;
  // Perpendicular, pointing away from the body on each side.
  const px = (-(hy - sy) / len) * 10 * side;
  const py = ((hx - sx) / len) * 10 * side;
  return `M${sx} ${sy} Q${(mx + px).toFixed(1)} ${(my + py).toFixed(1)} ${hx} ${hy}`;
}

type Props = {
  pose?: Pose;
  highlight?: BodyPart | null;
  onPartTap?: (part: BodyPart) => void;
  className?: string;
};

/** Momo, the red panda who leads every lesson. Original character drawn for this app. */
export function Momo({ pose = 'stand', highlight = null, onPartTap, className = '' }: Props) {
  const def = POSES[pose];
  const part = (p: BodyPart) => ({
    className: `part part-${p}${highlight === p ? ' glow' : ''}${onPartTap ? ' tappable' : ''}`,
    onPointerDown: onPartTap
      ? (e: PointerEvent) => {
          e.stopPropagation();
          onPartTap(p);
        }
      : undefined,
  });
  const clap = pose === 'clap';

  const hand = ([x, y]: Pt) => (
    <g {...part('hands')}>
      <circle cx={x} cy={y} r="20" fill="transparent" />
      {clap ? <ellipse cx={x} cy={y} rx="12" ry="20" fill={C.paw} /> : <circle cx={x} cy={y} r="12" fill={C.paw} />}
    </g>
  );

  return (
    <svg viewBox="0 0 200 270" className={`momo pose-${pose} ${className}`} role="img" aria-label={`Momo ${pose}`}>
      {/* ground shadow: smaller when Momo is in the air */}
      <ellipse className="shadow" cx="100" cy="261" rx={def.lift ? 30 : 48} ry="6" fill="#000" opacity={def.lift ? 0.08 : 0.12} />

      {pose === 'jump' && (
        <g stroke={C.motion} strokeWidth="4" strokeLinecap="round">
          <line x1="78" y1="232" x2="78" y2="248" />
          <line x1="100" y1="236" x2="100" y2="254" />
          <line x1="122" y1="232" x2="122" y2="248" />
        </g>
      )}

      <g transform={`translate(0 ${-def.lift})`}>
        <g className="momo-body">
          {/* tail */}
          <g transform="rotate(35 150 210)">
            <ellipse cx="150" cy="210" rx="16" ry="42" fill={C.tail} />
            <line x1="137" y1="200" x2="163" y2="200" stroke={C.stripe} strokeWidth="7" />
            <line x1="137" y1="222" x2="163" y2="222" stroke={C.stripe} strokeWidth="7" />
          </g>

          {/* legs and feet */}
          {def.tuck ? (
            <g fill="none" stroke={C.limb} strokeWidth="18" strokeLinecap="round">
              <path d="M84 214 q-16 8 -8 22" />
              <path d="M116 214 q16 8 8 22" />
            </g>
          ) : (
            <>
              <rect x="74" y="212" width="20" height="36" rx="10" fill={C.limb} />
              <rect x="106" y="212" width="20" height="36" rx="10" fill={C.limb} />
            </>
          )}
          <g {...part('feet')}>
            <rect x="52" y="226" width="96" height="40" fill="transparent" />
            <ellipse cx={def.tuck ? 72 : 82} cy={def.tuck ? 240 : 250} rx="15" ry="9" fill={C.paw} />
            <ellipse cx={def.tuck ? 128 : 118} cy={def.tuck ? 240 : 250} rx="15" ry="9" fill={C.paw} />
          </g>

          {/* body */}
          <ellipse cx="100" cy="185" rx="46" ry="50" fill={C.furBody} />
          <ellipse cx="100" cy="196" rx="28" ry="33" fill={C.belly} />

          {/* ears */}
          <g {...part('ears')}>
            <circle cx="56" cy="58" r="28" fill="transparent" />
            <circle cx="144" cy="58" r="28" fill="transparent" />
            <circle cx="56" cy="58" r="20" fill={C.fur} stroke={C.cream} strokeWidth="5" />
            <circle cx="56" cy="58" r="9" fill={C.earIn} />
            <circle cx="144" cy="58" r="20" fill={C.fur} stroke={C.cream} strokeWidth="5" />
            <circle cx="144" cy="58" r="9" fill={C.earIn} />
          </g>

          {/* head */}
          <circle cx="100" cy="102" r="56" fill={C.fur} />
          <ellipse cx="80" cy="78" rx="9" ry="6" fill={C.cream} />
          <ellipse cx="120" cy="78" rx="9" ry="6" fill={C.cream} />
          <ellipse cx="100" cy="126" rx="30" ry="20" fill={C.cream} />
          <path d="M76 108 q-6 16 4 28" stroke={C.tear} strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M124 108 q6 16 -4 28" stroke={C.tear} strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="66" cy="124" r="7" fill={C.blush} opacity="0.6" />
          <circle cx="134" cy="124" r="7" fill={C.blush} opacity="0.6" />

          <g {...part('eyes')}>
            <rect x="60" y="82" width="80" height="34" fill="transparent" />
            <g className="blink">
              <circle cx="80" cy="100" r="9" fill={C.eye} />
              <circle cx="83" cy="97" r="3" fill="#fff" />
              <circle cx="120" cy="100" r="9" fill={C.eye} />
              <circle cx="123" cy="97" r="3" fill="#fff" />
            </g>
          </g>
          <ellipse cx="100" cy="118" rx="8" ry="6" fill={C.eye} />
          {pose === 'stand' ? (
            <path d="M91 128 q9 9 18 0" stroke={C.eye} strokeWidth="3" fill="none" strokeLinecap="round" />
          ) : (
            // open happy mouth for actions
            <path d="M90 127 q10 14 20 0 z" fill={C.eye} />
          )}

          {/* arms: the group carries the CSS animation around the shoulder */}
          <g className="arm arm-l">
            <path d={armPath(SHOULDER_L, def.left, 1)} stroke={C.limb} strokeWidth="17" strokeLinecap="round" fill="none" />
            {hand(def.left)}
          </g>
          <g className="arm arm-r">
            <path d={armPath(SHOULDER_R, def.right, -1)} stroke={C.limb} strokeWidth="17" strokeLinecap="round" fill="none" />
            {hand(def.right)}
          </g>

          {clap && (
            <g className="motion" stroke={C.motion} strokeWidth="5" strokeLinecap="round">
              <line x1="70" y1="160" x2="56" y2="148" />
              <line x1="66" y1="178" x2="48" y2="178" />
              <line x1="70" y1="196" x2="56" y2="208" />
              <line x1="130" y1="160" x2="144" y2="148" />
              <line x1="134" y1="178" x2="152" y2="178" />
              <line x1="130" y1="196" x2="144" y2="208" />
            </g>
          )}
          {pose === 'wave' && (
            <g className="motion" stroke={C.motion} strokeWidth="4" strokeLinecap="round" fill="none">
              <path d="M186 90 q9 16 0 32" />
              <path d="M152 90 q-9 16 0 32" />
            </g>
          )}
        </g>
      </g>
    </svg>
  );
}
