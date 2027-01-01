import type { HigherPicId } from '../content';
import { PipShape } from './Bedroom';
import { Member } from './Family';
import { Momo } from './Momo';

// "I Can Swing Higher Than My Brother": swings, a jump rope, a race and the winners' steps. Scenes are 200 x 270.

function Park() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#dff1ff" />
      <path d="M0 226 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#8fd18f" />
    </g>
  );
}

function SwingHigher() {
  return (
    <g>
      <Park />
      {/* the frame */}
      <g stroke="#e8564a" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M12 228 L34 30 L56 228 M144 228 L166 30 L188 228" />
        <path d="M34 30 H166" />
      </g>
      {/* Momo swings high: the ropes lean far out */}
      <g transform="rotate(30 72 30)">
        <path d="M60 30 V150 M84 30 V150" stroke="#8a5a34" strokeWidth="3" />
        <rect x="52" y="148" width="40" height="8" rx="3" fill="#8a5a34" />
        <g transform="translate(44 96) scale(0.28)">
          <Momo pose="happy" asGroup />
        </g>
      </g>
      {/* the little brother swings low */}
      <g transform="rotate(-6 132 30)">
        <path d="M120 30 V190 M144 30 V190" stroke="#8a5a34" strokeWidth="3" />
        <rect x="112" y="188" width="40" height="8" rx="3" fill="#8a5a34" />
        <g transform="translate(100 104) scale(0.32)">
          <Member who="baby" />
        </g>
      </g>
      <path d="M12 60 l6 -14 l6 14 M18 46 v30" stroke="#5cbf6e" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  );
}

function JumpRope() {
  return (
    <g>
      <Park />
      <path d="M48 176 Q24 20 100 18 Q176 20 152 176" stroke="#ff6f91" strokeWidth="5" fill="none" />
      <g transform="translate(34 60) scale(0.66)">
        <Momo pose="jump" asGroup />
      </g>
      <ellipse cx="100" cy="232" rx="34" ry="5" fill="#000" opacity="0.1" />
      <text x="170" y="60" textAnchor="middle" fontSize="28" fontWeight="900" fill="#f59a2e">10!</text>
    </g>
  );
}

function RaceRun() {
  return (
    <g>
      <Park />
      <path d="M0 200 H200 M0 214 H200" stroke="#fff" strokeWidth="3" strokeDasharray="10 6" />
      <g transform="translate(104 118) scale(0.42)">
        <Momo pose="jump" asGroup />
      </g>
      <g transform="translate(40 156) scale(0.5)">
        <PipShape />
      </g>
      <g transform="translate(-4 146) scale(0.3)">
        <Member who="baby" />
      </g>
      <g stroke="#9fb4c8" strokeWidth="4" strokeLinecap="round">
        <path d="M96 150 h-20 M98 164 h-26" />
      </g>
      <text x="100" y="50" textAnchor="middle" fontSize="20" fontWeight="900" fill="#e8564a">Ready, set, go!</text>
    </g>
  );
}

function Podium() {
  return (
    <g>
      <Park />
      <rect x="70" y="150" width="60" height="76" rx="4" fill="#f5c02e" />
      <rect x="14" y="180" width="56" height="46" rx="4" fill="#cfd6dd" />
      <rect x="130" y="196" width="56" height="30" rx="4" fill="#e0a868" />
      <g fontSize="22" fontWeight="900" fill="#fff" textAnchor="middle">
        <text x="100" y="196">1</text>
        <text x="42" y="212">2</text>
        <text x="158" y="220">3</text>
      </g>
      <g transform="translate(66 64) scale(0.36)">
        <Momo pose="jump" asGroup />
      </g>
      <g transform="translate(14 132) scale(0.46)">
        <PipShape />
      </g>
      <g transform="translate(126 126) scale(0.3)">
        <Member who="baby" />
      </g>
      <path d="M100 30 l5 11 l12 1 l-9 8 l3 12 l-11 -7 l-11 7 l3 -12 l-9 -8 l12 -1 Z" fill="#f5c02e" />
    </g>
  );
}

/** Level 3 playground scenes. */
export function HigherPic({ id, className = '' }: { id: HigherPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo higher-pic ${id} ${className}`} role="img" aria-label={id}>
      {id === 'swing-higher' ? <SwingHigher /> : id === 'jump-rope' ? <JumpRope /> : id === 'race-run' ? <RaceRun /> : <Podium />}
    </svg>
  );
}
