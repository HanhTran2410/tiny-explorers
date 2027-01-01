import { useId } from 'react';
import type { TripPicId } from '../content';
import { Member } from './Family';
import { Momo } from './Momo';
import { Bus, InWindow, Outdoors } from './Vehicles';

// "We Take the Bus to Visit Grandpa": the bus stop, people on the bus, Grandpa at his door. Scenes are 200 x 270.
const FACES = ['#f4c7a1', '#c98b5a', '#8a5a3c', '#f0b48a'];

/** A passenger's head in a bus window. */
function Head({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="11" fill={FACES[n % FACES.length]} />
      <path d={`M${x - 11} ${y - 2} Q${x} ${y - 18} ${x + 11} ${y - 2}`} fill={n % 2 ? '#3a2418' : '#f5c02e'} />
      <circle cx={x - 4} cy={y + 1} r="1.6" fill="#3a2418" />
      <circle cx={x + 4} cy={y + 1} r="1.6" fill="#3a2418" />
      <path d={`M${x - 3} ${y + 5} q3 3 6 0`} stroke="#3a2418" strokeWidth="1.4" fill="none" />
    </g>
  );
}

function BusStop() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#e3f3ff" />
      <path d="M0 226 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#b9c0c7" />
      <rect x="160" y="70" width="6" height="160" fill="#7b8794" />
      <circle cx="163" cy="62" r="22" fill="#4f9be8" stroke="#fff" strokeWidth="4" />
      <text x="163" y="69" textAnchor="middle" fontSize="16" fontWeight="900" fill="#fff">BUS</text>
      <rect x="96" y="196" width="60" height="8" rx="3" fill="#b98556" />
      <rect x="100" y="204" width="6" height="22" fill="#8a5a34" />
      <rect x="146" y="204" width="6" height="22" fill="#8a5a34" />
      <g transform="translate(-6 40) scale(0.74)">
        <Member who="mom" />
      </g>
      <g transform="translate(84 124) scale(0.44)">
        <Momo pose="hold" asGroup />
      </g>
    </g>
  );
}

function BusPeople({ uid }: { uid: string }) {
  return (
    <g>
      <Outdoors />
      <Bus />
      <Head x={39} y={156} n={0} />
      <Head x={79} y={156} n={1} />
      <InWindow id={`${uid}trip`} win={[102, 134, 34, 38]} head={[96, 132, 46]} frame="#e0a91f" />
      <Head x={164} y={162} n={2} />
      {/* one more person steps on, one steps off */}
      <g fill="#fff" stroke="#4f9be8" strokeWidth="3">
        <circle cx="30" cy="100" r="16" />
        <circle cx="170" cy="100" r="16" />
      </g>
      <text x="30" y="107" textAnchor="middle" fontSize="18" fontWeight="900" fill="#5cbf6e">+</text>
      <text x="170" y="107" textAnchor="middle" fontSize="18" fontWeight="900" fill="#e8564a">−</text>
    </g>
  );
}

function GrandpaHouse() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#e3f3ff" />
      <path d="M0 226 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#8fd18f" />
      <path d="M20 96 L100 36 L180 96 Z" fill="#e8564a" />
      <rect x="32" y="94" width="136" height="132" fill="#fff3e3" />
      <rect x="44" y="112" width="30" height="28" rx="4" fill="#cfe9fb" stroke="#b98556" strokeWidth="3" />
      <rect x="108" y="130" width="46" height="96" rx="4" fill="#b98556" />
      <circle cx="146" cy="180" r="3" fill="#f5c02e" />
      <g transform="translate(70 82) scale(0.56)">
        <Member who="grandpa" />
      </g>
      <g transform="translate(6 148) scale(0.34)">
        <Momo pose="wave" asGroup />
      </g>
      <path d="M86 70 C86 62 76 62 76 70 C76 76 86 80 86 84 C86 80 96 76 96 70 C96 62 86 62 86 70 Z" fill="#ff6f91" />
    </g>
  );
}

/** Level 3 bus trip scenes. */
export function TripPic({ id, className = '' }: { id: TripPicId; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg viewBox="0 0 200 270" className={`momo trip-pic ${id} ${className}`} role="img" aria-label={id}>
      {id === 'bus-stop' ? <BusStop /> : id === 'bus-people' ? <BusPeople uid={uid} /> : <GrandpaHouse />}
    </svg>
  );
}
