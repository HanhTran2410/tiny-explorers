import type { WeatherPicId, WeatherThing } from '../content';
import { Momo } from './Momo';
import { KiteShape } from './Playground';

// "Clothes & Weather": Momo in sunny, rainy and snowy scenes, and the clothes on their own.
// Scenes are 200 x 270 like every picture; Momo is drawn at 0.8 so there is sky above.
const SCALE = 0.8;
const TOP = 54;

const YELLOW = '#f5c02e';
const RED = '#e8564a';
const BLUE = '#4f9be8';

type Item = 'hat' | 'umbrella' | 'boot' | 'boots' | 'coat' | 'scarf' | 'sunglasses' | 'sun' | 'rain' | 'snow';
const INK = '#3a2418';

function Boot({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M0 22 h24 v44 h14 q10 0 10 12 v8 h-48 Z" fill={YELLOW} stroke="#d9a82a" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="-1" y="82" width="50" height="7" rx="3" fill="#8a5a34" />
      <rect x="0" y="22" width="24" height="7" fill="#ffd95c" />
    </g>
  );
}

/** A piece of clothing (or the umbrella) in a 100 x 100 box. */
function ItemShape({ kind }: { kind: Item }) {
  switch (kind) {
    case 'hat':
      return (
        <g>
          <path d="M24 68 Q24 26 50 26 Q76 26 76 68 Z" fill={YELLOW} stroke="#d9a82a" strokeWidth="2.5" />
          <path d="M25 58 Q50 64 75 58 L76 68 L24 68 Z" fill={RED} />
          <ellipse cx="50" cy="70" rx="48" ry="12" fill={YELLOW} stroke="#d9a82a" strokeWidth="2.5" />
        </g>
      );
    case 'umbrella':
      return (
        <g>
          <path d="M50 46 L50 86 q0 9 -9 9 q-7 0 -7 -7" stroke="#6b4331" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M4 48 A46 38 0 0 1 96 48 Q84.5 41 73 48 Q61.5 41 50 48 Q38.5 41 27 48 Q15.5 41 4 48 Z" fill={RED} />
          <path d="M50 10 Q34 26 27 48 M50 10 Q66 26 73 48" stroke="#c43f34" strokeWidth="2.5" fill="none" />
          <circle cx="50" cy="9" r="4" fill="#6b4331" />
        </g>
      );
    case 'boot':
      return <Boot x={26} />;
    case 'boots':
      return (
        <g transform="translate(0 6) scale(0.9)">
          <Boot x={2} />
          <Boot x={56} />
        </g>
      );
    case 'scarf':
      return (
        <g>
          <path d="M14 26 Q50 42 86 26 L86 46 Q50 62 14 46 Z" fill={RED} stroke="#c43f34" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M58 46 L80 44 L78 88 L58 88 Z" fill={RED} stroke="#c43f34" strokeWidth="2.5" strokeLinejoin="round" />
          <g stroke="#fff" strokeWidth="4">
            <path d="M30 32 Q30 42 30 52 M70 32 Q70 42 70 52" />
            <path d="M59 62 L79 61 M59 74 L78 74" />
          </g>
          <path d="M61 88 v8 M66 88 v8 M71 88 v8 M76 88 v8" stroke="#c43f34" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case 'sunglasses':
      return (
        <g>
          <path d="M14 44 L4 34 M86 44 L96 34" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <path d="M42 48 Q50 40 58 48" stroke={INK} strokeWidth="4" fill="none" />
          <rect x="10" y="40" width="34" height="28" rx="11" fill="#2f3b52" stroke={INK} strokeWidth="3" />
          <rect x="56" y="40" width="34" height="28" rx="11" fill="#2f3b52" stroke={INK} strokeWidth="3" />
          <path d="M17 50 L25 45 M63 50 L71 45" stroke="#9fb8e0" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    case 'sun':
      return (
        <g>
          <g stroke="#f7b32b" strokeWidth="6" strokeLinecap="round">
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i * Math.PI) / 4;
              return <line key={i} x1={50 + 32 * Math.cos(a)} y1={50 + 32 * Math.sin(a)} x2={50 + 44 * Math.cos(a)} y2={50 + 44 * Math.sin(a)} />;
            })}
          </g>
          <circle cx="50" cy="50" r="25" fill="#f7c63b" />
        </g>
      );
    case 'rain':
      return (
        <g>
          <g fill="#9fb0c2">
            <circle cx="30" cy="42" r="16" />
            <circle cx="52" cy="32" r="21" />
            <circle cx="74" cy="44" r="15" />
            <rect x="30" y="40" width="44" height="19" />
          </g>
          <g stroke={BLUE} strokeWidth="5" strokeLinecap="round">
            <line x1="32" y1="68" x2="28" y2="82" />
            <line x1="52" y1="70" x2="48" y2="86" />
            <line x1="72" y1="68" x2="68" y2="82" />
          </g>
        </g>
      );
    case 'snow':
      return (
        <g stroke="#6f9bd0" strokeWidth="6" strokeLinecap="round">
          {[0, 60, 120].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 50 50)`}>
              <line x1="50" y1="10" x2="50" y2="90" />
              <path d="M40 18 L50 28 L60 18 M40 82 L50 72 L60 82" fill="none" strokeWidth="4.5" />
            </g>
          ))}
        </g>
      );
    case 'coat':
      return (
        <g>
          <path d="M32 14 L50 24 L68 14 L90 32 L80 50 L72 44 L72 94 L28 94 L28 44 L20 50 L10 32 Z" fill={BLUE} stroke="#3a78c4" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M50 24 L50 94" stroke="#3a78c4" strokeWidth="2.5" />
          <path d="M32 14 L50 24 L42 36 Z M68 14 L50 24 L58 36 Z" fill="#8fc3f0" />
          {[46, 62, 78].map((y) => (
            <circle key={y} cx="56" cy={y} r="3.5" fill={YELLOW} />
          ))}
        </g>
      );
  }
}

/** Level 2 sort: one piece of clothing, or the sun / rain / snow sign of a group. */
export function WeatherThingIcon({ kind }: { kind: WeatherThing }) {
  return (
    <svg viewBox="0 0 100 100" className="thing-icon" aria-label={kind}>
      <ItemShape kind={kind} />
    </svg>
  );
}

/** For counting: one umbrella or one boot in its own SVG. */
export function WeatherIcon({ kind }: { kind: 'umbrella' | 'boot' }) {
  return (
    <svg viewBox="0 0 100 100" aria-label={kind}>
      <ItemShape kind={kind} />
    </svg>
  );
}

function Sky({ color }: { color: string }) {
  return <rect x="0" y="0" width="200" height="270" rx="24" fill={color} />;
}

function Sunny() {
  return (
    <>
      <Sky color="#dff1ff" />
      <ellipse cx="100" cy="262" rx="96" ry="14" fill="#bfe3a5" />
      <g stroke="#f7b32b" strokeWidth="5" strokeLinecap="round">
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return <line key={i} x1={160 + 30 * Math.cos(a)} y1={40 + 30 * Math.sin(a)} x2={160 + 40 * Math.cos(a)} y2={40 + 40 * Math.sin(a)} />;
        })}
      </g>
      <circle cx="160" cy="40" r="22" fill="#f7c63b" />
      <g transform={`translate(20 ${TOP}) scale(${SCALE})`}>
        <Momo pose="happy" asGroup />
      </g>
      {/* sun hat on Momo's head */}
      <path d="M72 92 Q72 58 100 58 Q128 58 128 92 Z" fill={YELLOW} stroke="#d9a82a" strokeWidth="2" />
      <path d="M73 84 Q100 90 127 84 L128 92 L72 92 Z" fill={RED} />
      <ellipse cx="100" cy="93" rx="60" ry="11" fill={YELLOW} stroke="#d9a82a" strokeWidth="2" />
    </>
  );
}

function Rainy() {
  const x0 = 4; // Momo stands a little left so the umbrella fits
  return (
    <>
      <Sky color="#d3dde8" />
      <ellipse cx="84" cy="262" rx="64" ry="8" fill="#9cc7ee" />
      <g fill="#9fb0c2">
        <circle cx="36" cy="40" r="18" />
        <circle cx="58" cy="30" r="22" />
        <circle cx="80" cy="40" r="17" />
        <rect x="36" y="38" width="44" height="20" />
      </g>
      <g stroke={BLUE} strokeWidth="4" strokeLinecap="round">
        {[
          [26, 66],
          [46, 74],
          [66, 66],
          [16, 88],
          [192, 74],
          [186, 104],
        ].map(([x, y]) => (
          <line key={`${x}-${y}`} x1={x} y1={y} x2={x - 3} y2={y + 12} />
        ))}
      </g>
      <g transform={`translate(${x0} ${TOP}) scale(${SCALE})`}>
        <Momo pose="hold" asGroup />
      </g>
      {/* umbrella held in Momo's raised right hand (170,104 in Momo's box) */}
      <line x1="140" y1="140" x2="140" y2="56" stroke="#6b4331" strokeWidth="4" />
      <path d="M88 58 A52 38 0 0 1 192 58 Q179 50 166 58 Q153 50 140 58 Q127 50 114 58 Q101 50 88 58 Z" fill={RED} />
      <path d="M140 20 Q122 36 114 58 M140 20 Q158 36 166 58" stroke="#c43f34" strokeWidth="2.5" fill="none" />
      {/* rain boots over Momo's feet */}
      {[x0 + 82 * SCALE, x0 + 118 * SCALE].map((cx) => (
        <g key={cx}>
          <rect x={cx - 13} y="232" width="26" height="28" rx="5" fill={YELLOW} stroke="#d9a82a" strokeWidth="2" />
          <rect x={cx - 14} y="256" width="28" height="6" rx="3" fill="#8a5a34" />
        </g>
      ))}
    </>
  );
}

function Snowy() {
  const flakes = [
    [24, 30],
    [60, 18],
    [150, 26],
    [184, 52],
    [20, 80],
    [176, 110],
    [30, 150],
    [182, 170],
    [16, 210],
  ];
  return (
    <>
      <Sky color="#e3eefa" />
      <ellipse cx="100" cy="262" rx="98" ry="16" fill="#fff" />
      {flakes.map(([x, y]) => (
        <g key={`${x}-${y}`} stroke="#9bb7d4" strokeWidth="2.5" strokeLinecap="round">
          <line x1={x - 7} y1={y} x2={x + 7} y2={y} />
          <line x1={x - 3.5} y1={y - 6} x2={x + 3.5} y2={y + 6} />
          <line x1={x + 3.5} y1={y - 6} x2={x - 3.5} y2={y + 6} />
        </g>
      ))}
      <g transform={`translate(20 ${TOP}) scale(${SCALE})`}>
        <Momo pose="stand" asGroup />
      </g>
      {/* woolly hat */}
      <path d="M56 110 Q56 70 100 70 Q144 70 144 110 Z" fill="#4f7fe0" />
      <rect x="52" y="100" width="96" height="14" rx="7" fill="#8fb3f5" />
      <circle cx="100" cy="66" r="11" fill="#fff" stroke="#c9d6e6" strokeWidth="2" />
      {/* scarf */}
      <rect x="64" y="168" width="72" height="15" rx="7" fill={RED} />
      <rect x="112" y="176" width="15" height="36" rx="5" fill={RED} />
      <path d="M113 212 v6 M118 212 v6 M123 212 v6" stroke={RED} strokeWidth="2.5" />
    </>
  );
}


function Windy() {
  const leaves = [
    [30, 100, -30],
    [178, 150, 40],
    [64, 40, 20],
    [186, 222, -20],
    [20, 190, 60],
  ];
  return (
    <>
      <Sky color="#e6f2fb" />
      <ellipse cx="100" cy="262" rx="96" ry="14" fill="#bfe3a5" />
      <g fill="#fff">
        <circle cx="38" cy="30" r="14" />
        <circle cx="58" cy="24" r="17" />
        <circle cx="76" cy="32" r="12" />
        <rect x="38" y="30" width="38" height="14" />
      </g>
      {/* gusts of wind */}
      <g stroke="#8fb9e3" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M8 70 Q50 60 86 72 Q104 78 98 90 Q90 98 82 90" />
        <path d="M110 120 Q150 110 190 118" />
        <path d="M4 136 Q30 128 56 136" />
      </g>
      {leaves.map(([x, y, r]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M-10 0 Q0 -8 10 0 Q0 8 -10 0 Z" fill="#7cc36a" />
          <path d="M-9 0 L9 0" stroke="#4f9a44" strokeWidth="1.5" />
        </g>
      ))}
      <g transform="translate(0 90) scale(0.66)">
        <Momo pose="wave" asGroup />
      </g>
      {/* the kite pulls hard to the right in the wind */}
      <path d="M112 158 Q140 120 156 90" stroke={INK} strokeWidth="2" fill="none" />
      <g transform="rotate(24 156 60)">
        <KiteShape x={156} y={-2} s={0.9} />
      </g>
    </>
  );
}

/** One "It Is Sunny" picture: a weather scene with Momo, or one piece of clothing. */
export function WeatherPic({ id, className = '' }: { id: WeatherPicId; className?: string }) {
  let body;
  if (id === 'sunny') body = <Sunny />;
  else if (id === 'rainy') body = <Rainy />;
  else if (id === 'snowy') body = <Snowy />;
  else if (id === 'windy') body = <Windy />;
  else
    body = (
      <g transform="translate(28 63) scale(1.44)">
        <ItemShape kind={id} />
      </g>
    );
  return (
    <svg viewBox="0 0 200 270" className={`momo weather-pic weather-${id} ${className}`} role="img" aria-label={id}>
      {body}
    </svg>
  );
}
