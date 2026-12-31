import type { SchoolDayPicId } from '../content';
import { PipShape } from './Bedroom';
import { Member } from './Family';
import { Momo } from './Momo';

// "My Day at School": singing in class, nap time and going home. Scenes are 200 x 270.
function Room({ wall }: { wall: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={wall} />
      <path d="M0 230 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
    </g>
  );
}

function Note({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g fill={color}>
      <ellipse cx={x} cy={y} rx="7" ry="5" transform={`rotate(-20 ${x} ${y})`} />
      <rect x={x + 5} y={y - 26} width="3" height="26" />
      <path d={`M${x + 8} ${y - 26} q10 4 8 14 q-2 -8 -8 -8 Z`} />
    </g>
  );
}

function Scene({ id }: { id: SchoolDayPicId }) {
  switch (id) {
    case 'class-sing':
      return (
        <g>
          <Room wall="#fff3dc" />
          <rect x="30" y="20" width="140" height="56" rx="6" fill="#3f6b52" stroke="#8a5a34" strokeWidth="5" />
          <text x="100" y="56" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff">A B C</text>
          <g transform="translate(-12 86) scale(0.62)">
            <Momo pose="happy" asGroup />
          </g>
          <g transform="translate(196 170) scale(-0.56 0.56)">
            <PipShape />
          </g>
          <Note x={118} y={118} color="#e8564a" />
          <Note x={150} y={100} color="#4f9be8" />
          <Note x={20} y={110} color="#5cbf6e" />
        </g>
      );
    case 'nap-time':
      return (
        <g>
          <Room wall="#e9e4fb" />
          <rect x="10" y="200" width="180" height="22" rx="10" fill="#8fc3f0" />
          <ellipse cx="50" cy="190" rx="26" ry="12" fill="#fff" />
          <g transform="translate(16 222) rotate(-90) scale(0.5)">
            <Momo pose="sleepy" asGroup />
          </g>
          <path d="M80 160 H190 V206 H80 Z" fill="#ffb3c7" />
          <path d="M80 160 H190" stroke="#ff8fb8" strokeWidth="6" />
          <text x="150" y="120" fontSize="22" fontWeight="800" fill="#7a8fd6">z z Z</text>
        </g>
      );
    case 'go-home':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#ffe2c4" />
          <path d="M0 226 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#a8dc8c" />
          <rect x="120" y="60" width="74" height="100" fill="#f5c02e" />
          <path d="M112 64 L157 30 L202 64 Z" fill="#e8564a" />
          <rect x="146" y="116" width="22" height="44" fill="#8a5a34" />
          <g transform="translate(-34 24) scale(0.78)">
            <Member who="mom" />
          </g>
          <g transform="translate(58 112) scale(0.5)">
            <Momo pose="wave" asGroup />
          </g>
        </g>
      );
  }
}

/** One "My Day at School" picture by id. */
export function SchoolDayPic({ id, className = '' }: { id: SchoolDayPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo schoolday-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
