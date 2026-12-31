import type { TrafficPicId, TrafficThing } from '../content';
import { Momo } from './Momo';
import { CarBody } from './Vehicles';

// "Stop and Go": traffic lights, a car that stops or goes, and Momo crossing the road.
type Lamp = 'red' | 'yellow' | 'green';
const LIT: Record<Lamp, string> = { red: '#ff4d3d', yellow: '#ffc928', green: '#3ccf6a' };
const DIM: Record<Lamp, string> = { red: '#6b2b26', yellow: '#6b5420', green: '#25502f' };
const LAMPS: Lamp[] = ['red', 'yellow', 'green'];

/** A traffic light with one lamp on, in a 100 x 100 box. */
function LightShape({ on }: { on: Lamp }) {
  return (
    <g>
      <rect x="30" y="2" width="40" height="96" rx="12" fill="#3a3f47" />
      {LAMPS.map((l, i) => (
        <g key={l}>
          {l === on && <circle cx="50" cy={20 + i * 30} r="16" fill={LIT[l]} opacity="0.35" />}
          <circle cx="50" cy={20 + i * 30} r="11" fill={l === on ? LIT[l] : DIM[l]} />
        </g>
      ))}
    </g>
  );
}

/** A traffic light to sort, put in order, or find in a pattern. */
export function TrafficIcon({ kind, className = 'thing-icon' }: { kind: TrafficThing; className?: string }) {
  return (
    <svg viewBox="20 0 60 100" className={className} aria-label={kind}>
      <LightShape on={kind.split('-')[0] as Lamp} />
    </svg>
  );
}

function Street() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#dff1ff" />
      <path d="M0 196 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#7d838c" />
      <rect x="0" y="186" width="200" height="12" fill="#c9ced6" />
      <g stroke="#fff" strokeWidth="5" strokeDasharray="18 14">
        <path d="M0 238 H200" />
      </g>
    </g>
  );
}

/** The light on its pole at the left, and the car stopped, slowing or going. */
function Road({ on }: { on: Lamp }) {
  return (
    <g>
      <Street />
      <rect x="34" y="104" width="8" height="90" fill="#5b616a" />
      <g transform="translate(-2 20) scale(0.8 0.9)">
        <LightShape on={on} />
      </g>
      {on === 'red' && <rect x="62" y="200" width="6" height="56" fill="#fff" />}
      {/* the car faces the light: red stops it at the line, green lets it drive past */}
      <g transform={`translate(${on === 'red' ? 194 : on === 'yellow' ? 200 : 150} 106) scale(-0.62 0.62)`}>
        <CarBody />
      </g>
      {on === 'green' && (
        <g stroke="#fff" strokeWidth="4" strokeLinecap="round">
          <path d="M152 210 H176 M158 222 H186 M150 234 H174" />
        </g>
      )}
    </g>
  );
}

/** Momo on the zebra crossing, with the little green man lit. */
function Cross() {
  return (
    <g>
      <Street />
      <g fill="#fff">
        {[14, 52, 90, 128, 166].map((x) => (
          <rect key={x} x={x} y="206" width="22" height="58" rx="3" />
        ))}
      </g>
      <rect x="168" y="96" width="6" height="92" fill="#5b616a" />
      <rect x="156" y="52" width="30" height="48" rx="6" fill="#3a3f47" />
      <g fill={LIT.green}>
        <circle cx="171" cy="64" r="4" />
        <path d="M166 70 H176 L178 84 L174 84 L174 94 L168 94 L168 84 L164 84 Z" />
      </g>
      <g transform="translate(24 80) scale(0.68)">
        <Momo pose="wave" asGroup />
      </g>
    </g>
  );
}

/** One "Stop and Go" picture by id. */
export function TrafficPic({ id, className = '' }: { id: TrafficPicId; className?: string }) {
  const body = {
    'light-red': <Road on="red" />,
    'light-yellow': <Road on="yellow" />,
    'light-green': <Road on="green" />,
    'cross-road': <Cross />,
  }[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo traffic-pic ${id} ${className}`} role="img" aria-label={id}>
      {body}
    </svg>
  );
}
