import type { PointerEvent } from 'react';
import type { BodyPart, Pose } from '../content';

// Arm angles in degrees around each shoulder: [left, right]. 0 = hanging straight down.
const ARMS: Record<Pose, [number, number]> = {
  stand: [18, -18],
  happy: [60, -60],
  wave: [18, -150],
  clap: [-68, 68],
  jump: [150, -150],
};

const FUR = '#e0703f';
const FUR_DARK = '#d9643a';
const BROWN = '#4a2618';
const DARK = '#2b1810';
const CREAM = '#fff4e6';

type Props = {
  pose?: Pose;
  highlight?: BodyPart | null;
  onPartTap?: (part: BodyPart) => void;
  className?: string;
};

/** Momo, the red panda who leads every lesson. Original character drawn for this app. */
export function Momo({ pose = 'stand', highlight = null, onPartTap, className = '' }: Props) {
  const [left, right] = ARMS[pose];
  const part = (p: BodyPart) => ({
    className: `part part-${p}${highlight === p ? ' glow' : ''}${onPartTap ? ' tappable' : ''}`,
    onPointerDown: onPartTap
      ? (e: PointerEvent) => {
          e.stopPropagation();
          onPartTap(p);
        }
      : undefined,
  });

  return (
    <svg viewBox="0 0 200 270" className={`momo pose-${pose} ${className}`} role="img" aria-label="Momo">
      <g className="momo-body">
        {/* tail */}
        <g transform="rotate(35 150 210)">
          <ellipse cx="150" cy="210" rx="16" ry="42" fill="#c85a30" />
          <line x1="137" y1="200" x2="163" y2="200" stroke="#6b321d" strokeWidth="7" />
          <line x1="137" y1="222" x2="163" y2="222" stroke="#6b321d" strokeWidth="7" />
        </g>

        {/* legs and feet */}
        <rect x="74" y="212" width="20" height="36" rx="10" fill={BROWN} />
        <rect x="106" y="212" width="20" height="36" rx="10" fill={BROWN} />
        <g {...part('feet')}>
          <rect x="56" y="234" width="88" height="34" fill="transparent" />
          <ellipse cx="82" cy="250" rx="15" ry="9" fill={DARK} />
          <ellipse cx="118" cy="250" rx="15" ry="9" fill={DARK} />
        </g>

        {/* body */}
        <ellipse cx="100" cy="185" rx="46" ry="50" fill={FUR_DARK} />
        <ellipse cx="100" cy="196" rx="28" ry="34" fill="#5c2d1c" />

        {/* ears */}
        <g {...part('ears')}>
          <circle cx="56" cy="58" r="28" fill="transparent" />
          <circle cx="144" cy="58" r="28" fill="transparent" />
          <circle cx="56" cy="58" r="20" fill={FUR} stroke={CREAM} strokeWidth="5" />
          <circle cx="56" cy="58" r="9" fill="#5c2d1c" />
          <circle cx="144" cy="58" r="20" fill={FUR} stroke={CREAM} strokeWidth="5" />
          <circle cx="144" cy="58" r="9" fill="#5c2d1c" />
        </g>

        {/* head */}
        <circle cx="100" cy="102" r="56" fill={FUR} />
        <ellipse cx="80" cy="78" rx="9" ry="6" fill={CREAM} />
        <ellipse cx="120" cy="78" rx="9" ry="6" fill={CREAM} />
        <ellipse cx="100" cy="126" rx="30" ry="20" fill={CREAM} />
        <path d="M76 108 q-6 16 4 28" stroke="#8a3b20" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M124 108 q6 16 -4 28" stroke="#8a3b20" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="66" cy="124" r="7" fill="#ff9b8a" opacity="0.6" />
        <circle cx="134" cy="124" r="7" fill="#ff9b8a" opacity="0.6" />

        <g {...part('eyes')}>
          <rect x="60" y="82" width="80" height="34" fill="transparent" />
          <g className="blink">
            <circle cx="80" cy="100" r="9" fill={DARK} />
            <circle cx="83" cy="97" r="3" fill="#fff" />
            <circle cx="120" cy="100" r="9" fill={DARK} />
            <circle cx="123" cy="97" r="3" fill="#fff" />
          </g>
        </g>
        <ellipse cx="100" cy="118" rx="8" ry="6" fill={DARK} />
        <path d="M91 128 q9 9 18 0" stroke={DARK} strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* arms: outer group sets the pose, inner group carries the animation */}
        <g transform={`rotate(${left} 64 158)`}>
          <g className="arm arm-l">
            <rect x="55" y="158" width="18" height="48" rx="9" fill={BROWN} />
            <g {...part('hands')}>
              <circle cx="64" cy="206" r="20" fill="transparent" />
              <circle cx="64" cy="206" r="12" fill={DARK} />
            </g>
          </g>
        </g>
        <g transform={`rotate(${right} 136 158)`}>
          <g className="arm arm-r">
            <rect x="127" y="158" width="18" height="48" rx="9" fill={BROWN} />
            <g {...part('hands')}>
              <circle cx="136" cy="206" r="20" fill="transparent" />
              <circle cx="136" cy="206" r="12" fill={DARK} />
            </g>
          </g>
        </g>
        {pose === 'clap' && (
          <g className="clap-marks" stroke="#f5a623" strokeWidth="4" strokeLinecap="round">
            <line x1="100" y1="160" x2="100" y2="148" />
            <line x1="82" y1="166" x2="72" y2="158" />
            <line x1="118" y1="166" x2="128" y2="158" />
          </g>
        )}
      </g>
    </svg>
  );
}
