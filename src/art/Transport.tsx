import type { TransportThing } from '../content';
import { BikeBody, CarBody } from './Vehicles';

// "On the Road, on the Water, in the Sky": small vehicles to sort, make patterns with and count.
function Shape({ kind }: { kind: TransportThing }) {
  switch (kind) {
    case 'sailboat':
      return (
        <g>
          <path d="M50 10 V70" stroke="#8a5a34" strokeWidth="4" />
          <path d="M54 14 L86 62 H54 Z" fill="#fff" stroke="#c6cdd4" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M46 24 L22 62 H46 Z" fill="#e8564a" />
          <path d="M10 70 H90 L78 88 H22 Z" fill="#4f9be8" />
          <path d="M6 92 Q18 86 30 92 Q42 98 54 92 Q66 86 78 92 Q88 97 96 92" stroke="#6cb8f0" strokeWidth="3" fill="none" />
        </g>
      );
    case 'canoe':
      return (
        <g>
          <path d="M6 58 Q50 84 94 58 Q86 76 50 78 Q14 76 6 58 Z" fill="#f59a2e" stroke="#c97a22" strokeWidth="2.5" />
          <path d="M30 30 L66 72" stroke="#8a5a34" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="68" cy="74" rx="8" ry="4" fill="#8a5a34" transform="rotate(48 68 74)" />
          <path d="M6 88 Q18 82 30 88 Q42 94 54 88 Q66 82 78 88 Q88 93 96 88" stroke="#6cb8f0" strokeWidth="3" fill="none" />
        </g>
      );
    case 'plane-mini':
      return (
        <g>
          <path d="M44 50 L24 20 H34 L62 50 Z" fill="#4f9be8" />
          <path d="M44 50 L24 80 H34 L62 50 Z" fill="#3a78c4" />
          <rect x="8" y="42" width="84" height="16" rx="8" fill="#f4f6f8" stroke="#c6cdd4" strokeWidth="2.5" />
          <path d="M8 50 L4 30 H14 L22 44 Z" fill="#e8564a" />
          <g fill="#4f9be8">
            <circle cx="60" cy="50" r="3" />
            <circle cx="70" cy="50" r="3" />
            <circle cx="80" cy="50" r="3" />
          </g>
        </g>
      );
    case 'air-balloon':
      return (
        <g>
          <path d="M50 8 C20 8 16 40 30 56 L42 70 H58 L70 56 C84 40 80 8 50 8 Z" fill="#e8564a" />
          <path d="M50 8 C40 8 36 40 44 70 H56 C64 40 60 8 50 8 Z" fill="#f5c02e" />
          <path d="M42 70 L44 80 M58 70 L56 80" stroke="#8a5a34" strokeWidth="2" />
          <rect x="40" y="80" width="20" height="14" rx="3" fill="#c9965b" stroke="#8a5a34" strokeWidth="2" />
        </g>
      );
    case 'car-mini':
      return (
        <g transform="translate(-10 -56) scale(0.6)">
          <CarBody />
        </g>
      );
    case 'bike-mini':
      return (
        <g transform="translate(-6 -48) scale(0.56)">
          <BikeBody />
        </g>
      );
  }
}

export function TransportIcon({ kind, className = 'thing-icon' }: { kind: TransportThing; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={kind}>
      <Shape kind={kind} />
    </svg>
  );
}
