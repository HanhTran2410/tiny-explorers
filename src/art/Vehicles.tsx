import { useId } from 'react';
import type { GoPicId, VehiclePicId } from '../content';
import { Momo } from './Momo';

// "Things That Go": simple side-view vehicles in the 200 x 270 box. Road, rails, sky or water say where each one goes.
const INK = '#3a2418';

function Wheel({ x, y, r = 14 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={INK} />
      <circle cx={x} cy={y} r={r * 0.45} fill="#cfd6dd" />
    </g>
  );
}

function Road() {
  return (
    <g>
      <rect x="0" y="236" width="200" height="34" fill="#b9c0c7" />
      <g fill="#fff">
        <rect x="14" y="251" width="30" height="5" rx="2" />
        <rect x="84" y="251" width="30" height="5" rx="2" />
        <rect x="154" y="251" width="30" height="5" rx="2" />
      </g>
    </g>
  );
}

export function Bus() {
  return (
    <g>
      <Road />
      <rect x="10" y="120" width="182" height="104" rx="16" fill="#f5c02e" />
      <rect x="10" y="196" width="182" height="12" fill="#e0a91f" />
      <g fill="#cfe9fb" stroke="#e0a91f" strokeWidth="3">
        <rect x="22" y="134" width="34" height="38" rx="6" />
        <rect x="62" y="134" width="34" height="38" rx="6" />
        <rect x="102" y="134" width="34" height="38" rx="6" />
        <rect x="146" y="134" width="36" height="52" rx="6" />
      </g>
      <circle cx="186" cy="204" r="5" fill="#fff6c8" />
      <Wheel x={50} y={226} r={16} />
      <Wheel x={152} y={226} r={16} />
    </g>
  );
}

function Car() {
  return (
    <g>
      <Road />
      <CarBody />
    </g>
  );
}

export function CarBody() {
  return (
    <g>
      <path d="M50 170 Q62 132 96 132 L122 132 Q146 132 158 170 Z" fill="#e8564a" />
      <rect x="26" y="166" width="152" height="50" rx="18" fill="#e8564a" />
      <path d="M66 168 Q74 144 96 144 L100 144 L100 168 Z M108 144 L120 144 Q138 144 144 168 L108 168 Z" fill="#cfe9fb" />
      <circle cx="172" cy="186" r="5" fill="#fff6c8" />
      <Wheel x={62} y={218} />
      <Wheel x={146} y={218} />
    </g>
  );
}

function Bike() {
  return (
    <g>
      <Road />
      <BikeBody />
    </g>
  );
}

export function BikeBody() {
  const frame = '#4f9be8';
  return (
    <g>
      <g fill="none" stroke={INK} strokeWidth="6">
        <circle cx="52" cy="196" r="34" />
        <circle cx="150" cy="196" r="34" />
      </g>
      <g fill="none" stroke={frame} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M52 196 L88 150 L134 150 L150 196 M88 150 L102 196 L134 150 M52 196 L102 196" />
        <path d="M134 150 L128 126 L146 122" />
        <path d="M88 150 L84 136" />
      </g>
      <rect x="70" y="128" width="28" height="9" rx="4" fill={INK} />
      <circle cx="102" cy="196" r="7" fill={frame} />
    </g>
  );
}

function Train() {
  return (
    <g>
      <rect x="0" y="246" width="200" height="8" fill="#8a5a34" />
      <g fill="#8a5a34">
        <rect x="14" y="240" width="10" height="20" />
        <rect x="64" y="240" width="10" height="20" />
        <rect x="114" y="240" width="10" height="20" />
        <rect x="164" y="240" width="10" height="20" />
      </g>
      <g fill="#e6e9ee">
        <circle cx="54" cy="84" r="12" />
        <circle cx="40" cy="62" r="16" />
        <circle cx="54" cy="38" r="12" />
      </g>
      <rect x="44" y="96" width="22" height="40" rx="4" fill={INK} />
      <rect x="20" y="130" width="110" height="88" rx="12" fill="#5cbf6e" />
      <rect x="110" y="104" width="76" height="114" rx="10" fill="#4aa85b" />
      <rect x="124" y="118" width="48" height="40" rx="6" fill="#cfe9fb" />
      <rect x="104" y="96" width="88" height="14" rx="6" fill="#e8564a" />
      <path d="M20 218 L4 236 L28 236 Z" fill="#e8564a" />
      <Wheel x={48} y={228} r={16} />
      <Wheel x={100} y={228} r={16} />
      <Wheel x={156} y={228} r={16} />
    </g>
  );
}

function Plane() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#dff1ff" />
      <g fill="#fff">
        <circle cx="44" cy="222" r="16" />
        <circle cx="66" cy="212" r="22" />
        <circle cx="90" cy="224" r="14" />
        <rect x="44" y="222" width="46" height="16" />
        <circle cx="150" cy="60" r="12" />
        <circle cx="166" cy="54" r="16" />
        <rect x="150" y="58" width="30" height="12" />
      </g>
      <path d="M96 138 L60 196 L84 196 L128 144 Z" fill="#4f9be8" />
      <path d="M96 128 L68 86 L86 86 L124 126 Z" fill="#4f9be8" />
      <rect x="20" y="118" width="168" height="34" rx="17" fill="#f4f6f8" stroke="#c6cdd4" strokeWidth="3" />
      <path d="M20 135 L8 98 L34 98 L48 120 Z" fill="#e8564a" />
      <g fill="#4f9be8">
        <circle cx="80" cy="132" r="5" />
        <circle cx="100" cy="132" r="5" />
        <circle cx="120" cy="132" r="5" />
        <circle cx="140" cy="132" r="5" />
      </g>
      <path d="M170 124 Q186 128 186 135 L166 135 Z" fill="#cfe9fb" />
    </g>
  );
}

function Boat() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#eef8ff" />
      <path d="M0 214 L200 214 L200 246 Q200 270 176 270 L24 270 Q0 270 0 246 Z" fill="#8fc3f0" />
      <path d="M102 40 L102 176 L168 176 Z" fill="#fff" stroke="#d9dee4" strokeWidth="3" />
      <path d="M96 62 L96 176 L44 176 Z" fill="#f5c02e" />
      <rect x="96" y="34" width="7" height="150" fill="#8a5a34" />
      <path d="M22 182 L178 182 L156 226 L44 226 Z" fill="#e8564a" />
      <rect x="36" y="196" width="128" height="6" fill="#fff" opacity="0.7" />
      <path d="M0 226 Q25 216 50 226 T100 226 T150 226 T200 226" stroke="#5aa6e6" strokeWidth="5" fill="none" />
    </g>
  );
}

/** One "Things That Go" picture by id. */
export function VehiclePic({ id, className = '' }: { id: VehiclePicId; className?: string }) {
  const body = { bus: <Bus />, car: <Car />, bike: <Bike />, train: <Train />, plane: <Plane />, boat: <Boat /> }[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo vehicle-pic vehicle-${id} ${className}`} role="img" aria-label={id}>
      {body}
    </svg>
  );
}

/** For counting: one car or one bike, cropped tight and without the road. */
export function VehicleIcon({ kind }: { kind: 'car' | 'bike' }) {
  return kind === 'car' ? (
    <svg viewBox="20 124 164 112" aria-label="car">
      <CarBody />
    </svg>
  ) : (
    <svg viewBox="12 114 178 122" aria-label="bike">
      <BikeBody />
    </svg>
  );
}

/** Momo's head and shoulders, placed at (x, y) and s units wide, for looking out of a window. */
function MomoHead({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <svg x={x} y={y} width={s} height={s} viewBox="36 44 128 128" overflow="hidden">
      <Momo pose="stand" asGroup />
    </svg>
  );
}

/** Momo looking out of a window: the head is clipped to the window and the frame drawn again on top. */
export function InWindow({ id, win, head, frame }: { id: string; win: [number, number, number, number]; head: [number, number, number]; frame: string }) {
  const [x, y, w, h] = win;
  return (
    <g>
      <clipPath id={`win-${id}`}>
        <rect x={x} y={y} width={w} height={h} rx="6" />
      </clipPath>
      <g clipPath={`url(#win-${id})`}>
        <MomoHead x={head[0]} y={head[1]} s={head[2]} />
      </g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill="none" stroke={frame} strokeWidth="3" />
    </g>
  );
}

/** Sky, sun, clouds and hills behind a vehicle, so every puzzle piece has something to see. */
export function Outdoors({ hills = '#a8dc8c' }: { hills?: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="240" rx="24" fill="#e3f3ff" />
      <circle cx="164" cy="42" r="20" fill="#f5c02e" />
      <g fill="#fff">
        <circle cx="40" cy="50" r="14" />
        <circle cx="60" cy="42" r="19" />
        <circle cx="80" cy="52" r="12" />
        <rect x="40" y="50" width="40" height="14" />
        <circle cx="118" cy="88" r="10" />
        <circle cx="132" cy="82" r="14" />
        <rect x="118" y="88" width="26" height="10" />
      </g>
      <ellipse cx="40" cy="236" rx="90" ry="48" fill={hills} />
      <ellipse cx="170" cy="240" rx="80" ry="40" fill="#8fcd77" />
    </g>
  );
}

/** Level 2 "by bus": Momo in the bus, car, train or boat, or walking on the road. */
export function GoPic({ id, className = '' }: { id: GoPicId; className?: string }) {
  // The same picture is drawn several times at once (puzzle pieces), so clip ids must be unique.
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const body = {
    'go-bus': (
      <>
        <Outdoors />
        <Bus />
        <InWindow id={`${uid}bus`} win={[102, 134, 34, 38]} head={[96, 132, 46]} frame="#e0a91f" />
      </>
    ),
    'go-car': (
      <>
        <Outdoors />
        <Car />
        <clipPath id={`win-${uid}car`}>
          <path d="M108 144 L120 144 Q138 144 144 168 L108 168 Z" />
        </clipPath>
        <g clipPath={`url(#win-${uid}car)`}>
          <MomoHead x={102} y={140} s={40} />
        </g>
      </>
    ),
    'go-train': (
      <>
        <Outdoors />
        <Train />
        <InWindow id={`${uid}train`} win={[124, 118, 48, 40]} head={[124, 114, 50]} frame="#4aa85b" />
      </>
    ),
    'go-boat': (
      <>
        <Boat />
        <clipPath id={`deck-${uid}`}>
          <rect x="0" y="0" width="200" height="183" />
        </clipPath>
        <g clipPath={`url(#deck-${uid})`}>
          <svg x="104" y="118" width="78" height="82" viewBox="20 44 160 170">
            <Momo pose="wave" asGroup />
          </svg>
        </g>
      </>
    ),
    'go-walk': (
      <>
        <Outdoors />
        <Road />
        <svg x="32" y="54" width="136" height="184" viewBox="0 0 200 270">
          <Momo pose="wave" asGroup />
        </svg>
      </>
    ),
  }[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo vehicle-pic go-pic ${id} ${className}`} role="img" aria-label={id}>
      {body}
    </svg>
  );
}
