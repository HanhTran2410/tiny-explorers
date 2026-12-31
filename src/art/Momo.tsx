import type { PointerEvent, ReactNode } from 'react';
import type { BodyPart, Pose } from '../content';

type Pt = [number, number];
type PoseDef = {
  left: Pt;
  right: Pt;
  /** Elbow control points; without one the arm gets a small outward bend. */
  ctrlL?: Pt;
  ctrlR?: Pt;
  lift?: number;
  tuck?: boolean;
  eyes?: 'open' | 'closed' | 'sleepy';
  mouth?: 'smile' | 'open' | 'wide' | 'frown' | 'yawn';
  brows?: 'sad' | 'angry';
};

// Hand positions per pose (viewBox 200 x 270). Shoulders sit at (62,158) and (138,158).
const POSES: Record<Pose, PoseDef> = {
  stand: { left: [52, 206], right: [148, 206], mouth: 'smile' },
  happy: { left: [32, 172], right: [168, 172] },
  wave: { left: [52, 206], right: [170, 104] },
  clap: { left: [89, 176], right: [111, 176] },
  jump: { left: [34, 108], right: [166, 108], lift: 26, tuck: true },
  // hands make "binoculars" around the eyes
  see: { left: [80, 115], right: [120, 115], ctrlL: [30, 146], ctrlR: [170, 146] },
  // hand cupped behind the ear, sound waves coming in
  hear: { left: [52, 206], right: [160, 72], ctrlR: [192, 140] },
  // a flower held under the nose, eyes closed
  smell: { left: [52, 206], right: [130, 150], ctrlR: [180, 200], eyes: 'closed', mouth: 'smile' },
  // an apple at the open mouth
  eat: { left: [52, 206], right: [128, 152], ctrlR: [180, 200], mouth: 'wide' },
  // right hand up holding something (an umbrella), no waving marks
  hold: { left: [52, 206], right: [170, 104] },
  // feelings
  sad: { left: [60, 214], right: [140, 214], ctrlL: [50, 190], ctrlR: [150, 190], mouth: 'frown', brows: 'sad' },
  angry: { left: [60, 196], right: [140, 196], ctrlL: [8, 168], ctrlR: [192, 168], mouth: 'frown', brows: 'angry' },
  sleepy: { left: [52, 206], right: [148, 206], eyes: 'sleepy', mouth: 'yawn' },
  // paws together under the chin, eyes closed: making a wish
  wish: { left: [92, 168], right: [108, 168], eyes: 'closed', mouth: 'smile' },
  // blowing out candles: round open mouth, hands down
  blow: { left: [52, 206], right: [148, 206], mouth: 'yawn' },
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
  apple: '#e8564a',
  leaf: '#5cbf6e',
  petal: '#ff8fb8',
  teardrop: '#6cb8f0',
  angry: '#e8564a',
  zzz: '#7a8fd6',
};

/** Arm from shoulder to hand: through the given elbow control, or with a slight outward bend. */
function armPath([sx, sy]: Pt, [hx, hy]: Pt, side: 1 | -1, ctrl?: Pt) {
  let cx: number;
  let cy: number;
  if (ctrl) {
    [cx, cy] = ctrl;
  } else {
    const len = Math.hypot(hx - sx, hy - sy) || 1;
    // Perpendicular, pointing away from the body on each side.
    cx = (sx + hx) / 2 + (-(hy - sy) / len) * 10 * side;
    cy = (sy + hy) / 2 + ((hx - sx) / len) * 10 * side;
  }
  return `M${sx} ${sy} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${hx} ${hy}`;
}

function Frame({ asGroup, className, label, children }: { asGroup: boolean; className: string; label: string; children: ReactNode }) {
  return asGroup ? (
    <g className={className}>{children}</g>
  ) : (
    <svg viewBox="0 0 200 270" className={className} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

type Props = {
  pose?: Pose;
  highlight?: BodyPart | null;
  onPartTap?: (part: BodyPart) => void;
  className?: string;
  /** Draw into a parent SVG (as a <g> in the 200 x 270 box) instead of as its own <svg>. */
  asGroup?: boolean;
};

/** Momo, the red panda who leads every lesson. Original character drawn for this app. */
export function Momo({ pose = 'stand', highlight = null, onPartTap, className = '', asGroup = false }: Props) {
  const def = POSES[pose];
  const lift = def.lift ?? 0;
  const mouth = def.mouth ?? 'open';
  const part = (p: BodyPart) => ({
    className: `part part-${p}${highlight === p ? ' glow' : ''}${onPartTap ? ' tappable' : ''}`,
    onPointerDown: onPartTap
      ? (e: PointerEvent) => {
          e.stopPropagation();
          onPartTap(p);
        }
      : undefined,
  });

  const hand = ([x, y]: Pt, side: 'l' | 'r') => {
    let shape;
    if (pose === 'clap' || pose === 'wish') shape = <ellipse cx={x} cy={y} rx="12" ry="20" fill={C.paw} />;
    else if (pose === 'see') shape = <circle cx={x} cy={y - 15} r="15" fill="none" stroke={C.paw} strokeWidth="8" />;
    else if (pose === 'hear' && side === 'r') shape = <ellipse cx={x} cy={y} rx="11" ry="16" fill={C.paw} />;
    else shape = <circle cx={x} cy={y} r="12" fill={C.paw} />;
    return (
      <g {...part('hands')}>
        <circle cx={x} cy={y} r="20" fill="transparent" />
        {shape}
      </g>
    );
  };

  return (
    <Frame asGroup={asGroup} className={`momo pose-${pose} ${className}`} label={`Momo ${pose}`}>
      {/* ground shadow: smaller when Momo is in the air */}
      <ellipse className="shadow" cx="100" cy="261" rx={lift ? 30 : 48} ry="6" fill="#000" opacity={lift ? 0.08 : 0.12} />

      {pose === 'jump' && (
        <g stroke={C.motion} strokeWidth="4" strokeLinecap="round">
          <line x1="78" y1="232" x2="78" y2="248" />
          <line x1="100" y1="236" x2="100" y2="254" />
          <line x1="122" y1="232" x2="122" y2="248" />
        </g>
      )}

      <g transform={`translate(0 ${-lift})`}>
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
          <circle cx="66" cy="124" r={pose === 'angry' ? 10 : 7} fill={pose === 'angry' ? C.angry : C.blush} opacity="0.6" />
          <circle cx="134" cy="124" r={pose === 'angry' ? 10 : 7} fill={pose === 'angry' ? C.angry : C.blush} opacity="0.6" />
          {def.brows && (
            <g stroke={C.eye} strokeWidth="4.5" strokeLinecap="round">
              {def.brows === 'sad' ? (
                <>
                  <line x1="70" y1="88" x2="88" y2="78" />
                  <line x1="112" y1="78" x2="130" y2="88" />
                </>
              ) : (
                <>
                  <line x1="70" y1="80" x2="90" y2="88" />
                  <line x1="110" y1="88" x2="130" y2="80" />
                </>
              )}
            </g>
          )}

          <g {...part('eyes')}>
            <rect x="62" y="84" width="76" height="28" fill="transparent" />
            {def.eyes === 'closed' ? (
              <g stroke={C.eye} strokeWidth="4" fill="none" strokeLinecap="round">
                <path d="M71 101 q9 -9 18 0" />
                <path d="M111 101 q9 -9 18 0" />
              </g>
            ) : def.eyes === 'sleepy' ? (
              <g stroke={C.eye} strokeWidth="4" fill="none" strokeLinecap="round">
                <path d="M71 100 q9 7 18 0" />
                <path d="M111 100 q9 7 18 0" />
              </g>
            ) : (
              <g className="blink">
                <circle cx="80" cy="100" r="9" fill={C.eye} />
                <circle cx="83" cy="97" r="3" fill="#fff" />
                <circle cx="120" cy="100" r="9" fill={C.eye} />
                <circle cx="123" cy="97" r="3" fill="#fff" />
              </g>
            )}
          </g>
          <g {...part('nose')}>
            <ellipse cx="100" cy="118" rx="12" ry="9" fill="transparent" />
            <ellipse cx="100" cy="118" rx="8" ry="6" fill={C.eye} />
          </g>
          <g {...part('mouth')}>
            <ellipse cx="100" cy="133" rx="15" ry="9" fill="transparent" />
            {mouth === 'smile' && <path d="M91 128 q9 9 18 0" stroke={C.eye} strokeWidth="3" fill="none" strokeLinecap="round" />}
            {mouth === 'open' && <path d="M90 127 q10 14 20 0 z" fill={C.eye} />}
            {mouth === 'wide' && <ellipse cx="98" cy="134" rx="9" ry="8" fill={C.eye} />}
            {mouth === 'frown' && <path d="M90 136 q10 -10 20 0" stroke={C.eye} strokeWidth="3.5" fill="none" strokeLinecap="round" />}
            {mouth === 'yawn' && <ellipse cx="100" cy="134" rx="6" ry="8" fill={C.eye} />}
          </g>

          {/* props held in the right hand sit under the hand */}
          {pose === 'smell' && (
            <g>
              <path d="M130 150 q2 -14 -8 -24" stroke={C.leaf} strokeWidth="4" fill="none" strokeLinecap="round" />
              <ellipse cx="138" cy="140" rx="8" ry="4" fill={C.leaf} transform="rotate(-30 138 140)" />
              {[0, 72, 144, 216, 288].map((a) => (
                <circle key={a} cx={120 + 11 * Math.cos(((a - 90) * Math.PI) / 180)} cy={124 + 11 * Math.sin(((a - 90) * Math.PI) / 180)} r="8" fill={C.petal} />
              ))}
              <circle cx="120" cy="124" r="6" fill={C.motion} />
            </g>
          )}
          {pose === 'eat' && (
            <g>
              <circle cx="122" cy="138" r="14" fill={C.apple} />
              <path d="M122 125 q1 -6 -2 -10" stroke={C.paw} strokeWidth="3" fill="none" strokeLinecap="round" />
              <ellipse cx="128" cy="119" rx="6" ry="3" fill={C.leaf} transform="rotate(-25 128 119)" />
            </g>
          )}

          {/* arms: the group carries the CSS animation around the shoulder */}
          <g className="arm arm-l">
            <path d={armPath(SHOULDER_L, def.left, 1, def.ctrlL)} stroke={C.limb} strokeWidth="17" strokeLinecap="round" fill="none" />
            {hand(def.left, 'l')}
          </g>
          <g className="arm arm-r">
            <path d={armPath(SHOULDER_R, def.right, -1, def.ctrlR)} stroke={C.limb} strokeWidth="17" strokeLinecap="round" fill="none" />
            {hand(def.right, 'r')}
          </g>

          {pose === 'clap' && (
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
          {pose === 'see' && (
            <g className="motion" stroke={C.motion} strokeWidth="4" strokeLinecap="round">
              <line x1="66" y1="74" x2="58" y2="64" />
              <line x1="100" y1="70" x2="100" y2="58" />
              <line x1="134" y1="74" x2="142" y2="64" />
            </g>
          )}
          {pose === 'hear' && (
            <g className="motion">
              <g stroke={C.motion} strokeWidth="4" strokeLinecap="round" fill="none">
                <path d="M178 52 q8 12 0 24" />
                <path d="M190 44 q12 20 0 40" />
              </g>
              {/* a music note */}
              <g fill={C.paw}>
                <ellipse cx="180" cy="30" rx="7" ry="5" transform="rotate(-20 180 30)" />
                <rect x="185" y="4" width="3.5" height="26" rx="1.5" />
                <path d="M188 4 q10 4 8 14 q-2 -6 -8 -6 z" />
              </g>
            </g>
          )}
          {pose === 'sad' && (
            <path className="tear-drop" d="M72 108 q-10 14 0 21 q10 -7 0 -21 z" fill={C.teardrop} />
          )}
          {pose === 'angry' && (
            <g className="motion" stroke={C.angry} strokeWidth="4" strokeLinecap="round" fill="none">
              <path d="M140 22 q8 2 8 10" />
              <path d="M164 22 q-8 2 -8 10" />
              <path d="M140 46 q8 -2 8 -10" />
              <path d="M164 46 q-8 -2 -8 -10" />
            </g>
          )}
          {pose === 'sleepy' && (
            <g className="motion zzz" fill={C.zzz} fontWeight="900" fontFamily="system-ui, sans-serif">
              <text x="142" y="58" fontSize="18">z</text>
              <text x="156" y="44" fontSize="24">z</text>
              <text x="172" y="28" fontSize="30">Z</text>
            </g>
          )}
          {pose === 'smell' && (
            <g className="motion" stroke={C.motion} strokeWidth="3" strokeLinecap="round" fill="none">
              <path d="M106 110 q-4 -5 0 -10 q4 -5 0 -10" />
              <path d="M140 108 q4 -5 0 -10 q-4 -5 0 -10" />
            </g>
          )}
        </g>
      </g>
    </Frame>
  );
}
