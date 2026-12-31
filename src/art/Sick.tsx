import type { SickPicId } from '../content';
import { Momo } from './Momo';

// "I Have a Cold": a cold, a tummy ache, medicine on a spoon and resting in bed. Scenes are 200 x 270.
// Momo sits at translate(20 40) scale(0.8), so a point (px, py) on Momo lands at (20 + 0.8 px, 40 + 0.8 py).
const RED = '#e8564a';

function Room({ wall }: { wall: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={wall} />
      <path d="M0 236 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
    </g>
  );
}

function Scene({ id }: { id: SickPicId }) {
  switch (id) {
    case 'have-cold':
      return (
        <g>
          <Room wall="#eaf2ff" />
          <g transform="translate(20 40) scale(0.8)">
            <Momo pose="sad" asGroup />
            <ellipse cx="100" cy="117" rx="9" ry="7" fill={RED} opacity="0.75" />
          </g>
          <text x="100" y="40" textAnchor="middle" fontSize="24" fontWeight="800" fill="#4f9be8">Achoo!</text>
          <g fill="#9fc8ea">
            <circle cx="140" cy="118" r="4" />
            <circle cx="152" cy="132" r="3" />
            <circle cx="160" cy="112" r="3.5" />
          </g>
        </g>
      );
    case 'tummy-ache':
      return (
        <g>
          <Room wall="#fff1e6" />
          <g transform="translate(20 40) scale(0.8)">
            <Momo pose="sad" asGroup />
          </g>
          <g stroke={RED} strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M28 176 l-10 -6 l10 -6 l-10 -6" />
            <path d="M172 176 l10 -6 l-10 -6 l10 -6" />
          </g>
          <text x="100" y="40" textAnchor="middle" fontSize="22" fontWeight="800" fill={RED}>Ouch!</text>
        </g>
      );
    case 'take-medicine':
      return (
        <g>
          <Room wall="#f3fbea" />
          <g transform="translate(20 40) scale(0.8)">
            <Momo pose="hold" asGroup />
            <line x1="170" y1="106" x2="124" y2="128" stroke="#9aa3ad" strokeWidth="6" strokeLinecap="round" />
            <ellipse cx="118" cy="131" rx="13" ry="8" fill="#c9d1d9" />
            <ellipse cx="118" cy="129" rx="9" ry="5" fill="#ff8fb8" />
          </g>
          <g>
            <rect x="152" y="196" width="30" height="40" rx="6" fill="#ff8fb8" />
            <rect x="158" y="184" width="18" height="14" rx="3" fill="#fff" stroke="#d0d0d0" strokeWidth="2" />
            <rect x="156" y="208" width="22" height="14" rx="2" fill="#fff" />
            <path d="M167 211 v8 M163 215 h8" stroke={RED} strokeWidth="2.6" />
          </g>
        </g>
      );
    case 'rest-bed':
      return (
        <g>
          <Room wall="#e9e4fb" />
          <rect x="22" y="96" width="156" height="150" rx="16" fill="#a8744a" />
          <rect x="30" y="104" width="140" height="40" rx="10" fill="#c08a5c" />
          <ellipse cx="100" cy="150" rx="52" ry="14" fill="#fff" />
          <g transform="translate(40 52) scale(0.6)">
            <Momo pose="sleepy" asGroup />
          </g>
          <path d="M16 172 Q100 160 184 172 V240 Q184 248 176 248 H24 Q16 248 16 240 Z" fill="#8fc3f0" />
          <path d="M16 176 Q100 164 184 176" stroke="#fff" strokeWidth="6" fill="none" />
        </g>
      );
  }
}

/** Level 2 "I Have a Cold" scenes. */
export function SickPic({ id, className = '' }: { id: SickPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo sick-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
