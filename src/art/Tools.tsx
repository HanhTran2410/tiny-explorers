import type { ToolThing } from '../content';
import { HelmetShape } from './Jobs';

// "What Do Helpers Use?": each helper's hat (to sort into) and their tools, in a 100 x 100 box.
const RED = '#e8564a';
const GREY = '#9aa5b1';

function ToolShape({ kind }: { kind: ToolThing }) {
  switch (kind) {
    case 'fire-helmet':
      return <HelmetShape x={50} y={66} s={0.9} />;
    case 'chef-hat':
      return (
        <g>
          <circle cx="32" cy="38" r="18" fill="#fff" stroke="#d9d2c8" strokeWidth="3" />
          <circle cx="68" cy="38" r="18" fill="#fff" stroke="#d9d2c8" strokeWidth="3" />
          <circle cx="50" cy="28" r="22" fill="#fff" stroke="#d9d2c8" strokeWidth="3" />
          <rect x="26" y="42" width="48" height="40" rx="4" fill="#fff" stroke="#d9d2c8" strokeWidth="3" />
          <path d="M28 44 Q50 34 72 44" stroke="#fff" strokeWidth="8" />
          <rect x="26" y="70" width="48" height="6" fill="#ece5da" />
        </g>
      );
    case 'doctor-bag':
      return (
        <g>
          <path d="M36 30 V22 Q36 16 42 16 H58 Q64 16 64 22 V30" fill="none" stroke="#6b4331" strokeWidth="6" />
          <rect x="12" y="30" width="76" height="54" rx="10" fill="#7a4a34" />
          <rect x="40" y="44" width="20" height="26" fill="#fff" />
          <rect x="37" y="47" width="26" height="20" fill="#fff" />
          <rect x="46" y="48" width="8" height="18" fill={RED} />
          <rect x="41" y="53" width="18" height="8" fill={RED} />
        </g>
      );
    case 'hose':
      return (
        <g>
          <path d="M20 84 Q8 60 30 52 Q56 44 46 28 Q40 18 60 14" fill="none" stroke="#f5c02e" strokeWidth="12" strokeLinecap="round" />
          <path d="M58 6 L84 12 L80 26 L56 20 Z" fill={GREY} />
          <path d="M84 12 Q96 6 94 -2 M84 18 Q98 18 98 10 M82 24 Q94 30 96 22" stroke="#6cb8f0" strokeWidth="4" fill="none" strokeLinecap="round" transform="translate(0 6)" />
        </g>
      );
    case 'ladder':
      return (
        <g stroke="#c98b55" strokeWidth="7" strokeLinecap="round">
          <line x1="30" y1="10" x2="30" y2="92" />
          <line x1="70" y1="10" x2="70" y2="92" />
          {[24, 42, 60, 78].map((y) => (
            <line key={y} x1="30" y1={y} x2="70" y2={y} />
          ))}
        </g>
      );
    case 'pan':
      return (
        <g>
          <rect x="62" y="46" width="34" height="9" rx="4" fill="#6b4331" />
          <ellipse cx="38" cy="52" rx="32" ry="26" fill="#3a3f47" />
          <ellipse cx="38" cy="50" rx="26" ry="20" fill="#59606b" />
          <ellipse cx="36" cy="50" rx="14" ry="11" fill="#fff" />
          <circle cx="38" cy="50" r="6" fill="#f5c02e" />
        </g>
      );
    case 'stethoscope':
      return (
        <g fill="none" strokeLinecap="round">
          <path d="M30 12 V40 Q30 62 50 62 Q70 62 70 40 V12" stroke="#3a3f47" strokeWidth="6" />
          <path d="M50 62 V74 Q50 88 66 88" stroke="#3a3f47" strokeWidth="6" />
          <circle cx="74" cy="84" r="10" fill={GREY} stroke="#6b7480" strokeWidth="3" />
          <circle cx="30" cy="10" r="5" fill="#3a3f47" />
          <circle cx="70" cy="10" r="5" fill="#3a3f47" />
        </g>
      );
    case 'bandage':
      return (
        <g transform="rotate(-30 50 50)">
          <rect x="8" y="36" width="84" height="28" rx="14" fill="#f2c79b" />
          <rect x="36" y="36" width="28" height="28" fill="#e8b07c" />
          <g fill="#c98b55">
            <circle cx="20" cy="46" r="2" />
            <circle cx="20" cy="54" r="2" />
            <circle cx="80" cy="46" r="2" />
            <circle cx="80" cy="54" r="2" />
          </g>
        </g>
      );
  }
}

export function ToolIcon({ kind, className = 'thing-icon' }: { kind: ToolThing; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={kind}>
      <ToolShape kind={kind} />
    </svg>
  );
}
