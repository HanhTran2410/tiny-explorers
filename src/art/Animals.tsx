import type { ReactElement } from 'react';
import type { AnimalPicId, GroupPicId, PetKind } from '../content';

// "Animals": friendly front-facing animals (side view for the duck, fish and bird), in the 200 x 270 box.
const INK = '#3a2418';

function Eye({ x, y, r = 6 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={INK} />
      <circle cx={x + r * 0.35} cy={y - r * 0.35} r={r * 0.35} fill="#fff" />
    </g>
  );
}

export function Dog() {
  const fur = '#c98b52';
  const light = '#f1d3a8';
  const dark = '#8a5a34';
  return (
    <g>
      <path d="M140 232 Q172 220 166 186" stroke={fur} strokeWidth="13" fill="none" strokeLinecap="round" />
      <ellipse cx="100" cy="205" rx="48" ry="52" fill={fur} />
      <ellipse cx="100" cy="215" rx="28" ry="34" fill={light} />
      <rect x="74" y="218" width="18" height="40" rx="9" fill={fur} />
      <rect x="108" y="218" width="18" height="40" rx="9" fill={fur} />
      <ellipse cx="83" cy="258" rx="13" ry="7" fill={light} />
      <ellipse cx="117" cy="258" rx="13" ry="7" fill={light} />
      <ellipse cx="58" cy="128" rx="16" ry="34" fill={dark} transform="rotate(15 58 128)" />
      <ellipse cx="142" cy="128" rx="16" ry="34" fill={dark} transform="rotate(-15 142 128)" />
      <circle cx="100" cy="120" r="46" fill={fur} />
      <ellipse cx="118" cy="108" rx="15" ry="13" fill="#a86c3a" />
      <ellipse cx="100" cy="142" rx="25" ry="18" fill={light} />
      <ellipse cx="100" cy="158" rx="7" ry="9" fill="#ff7f8f" />
      <path d="M88 146 Q100 154 112 146" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="100" cy="132" rx="9" ry="7" fill={INK} />
      <Eye x={84} y={110} />
      <Eye x={117} y={110} />
    </g>
  );
}

export function Cat() {
  const fur = '#9aa5b1';
  const light = '#e6eaee';
  return (
    <g>
      <path d="M136 240 Q190 236 176 186 Q172 170 160 176" stroke={fur} strokeWidth="12" fill="none" strokeLinecap="round" />
      <ellipse cx="100" cy="208" rx="42" ry="50" fill={fur} />
      <ellipse cx="100" cy="218" rx="24" ry="32" fill={light} />
      <ellipse cx="84" cy="256" rx="13" ry="8" fill={light} />
      <ellipse cx="116" cy="256" rx="13" ry="8" fill={light} />
      <path d="M60 104 L66 58 L96 84 Z" fill={fur} />
      <path d="M140 104 L134 58 L104 84 Z" fill={fur} />
      <path d="M66 96 L69 70 L86 86 Z" fill="#ffb3c1" />
      <path d="M134 96 L131 70 L114 86 Z" fill="#ffb3c1" />
      <circle cx="100" cy="120" r="42" fill={fur} />
      <ellipse cx="100" cy="136" rx="20" ry="14" fill={light} />
      <ellipse cx="84" cy="114" rx="7" ry="10" fill="#5cbf6e" />
      <ellipse cx="116" cy="114" rx="7" ry="10" fill="#5cbf6e" />
      <ellipse cx="84" cy="114" rx="2.5" ry="8" fill={INK} />
      <ellipse cx="116" cy="114" rx="2.5" ry="8" fill={INK} />
      <path d="M95 128 L105 128 L100 134 Z" fill="#ff8fa3" />
      <path d="M100 134 Q94 142 88 138 M100 134 Q106 142 112 138" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <g stroke={INK} strokeWidth="2" strokeLinecap="round">
        <line x1="78" y1="132" x2="50" y2="126" />
        <line x1="78" y1="138" x2="50" y2="140" />
        <line x1="122" y1="132" x2="150" y2="126" />
        <line x1="122" y1="138" x2="150" y2="140" />
      </g>
    </g>
  );
}

export function Cow() {
  return (
    <g>
      <ellipse cx="100" cy="214" rx="58" ry="44" fill="#fff" stroke="#d9d2cb" strokeWidth="3" />
      <ellipse cx="72" cy="214" rx="16" ry="12" fill={INK} />
      <ellipse cx="132" cy="226" rx="12" ry="10" fill={INK} />
      <rect x="70" y="236" width="18" height="24" rx="6" fill="#fff" stroke="#d9d2cb" strokeWidth="3" />
      <rect x="112" y="236" width="18" height="24" rx="6" fill="#fff" stroke="#d9d2cb" strokeWidth="3" />
      <rect x="70" y="254" width="18" height="8" rx="3" fill="#6b4331" />
      <rect x="112" y="254" width="18" height="8" rx="3" fill="#6b4331" />
      <path d="M70 84 Q58 70 62 56" stroke="#f4e2b8" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M130 84 Q142 70 138 56" stroke="#f4e2b8" strokeWidth="8" fill="none" strokeLinecap="round" />
      <ellipse cx="46" cy="104" rx="20" ry="10" fill="#fff" stroke="#d9d2cb" strokeWidth="3" transform="rotate(-20 46 104)" />
      <ellipse cx="154" cy="104" rx="20" ry="10" fill="#fff" stroke="#d9d2cb" strokeWidth="3" transform="rotate(20 154 104)" />
      <ellipse cx="100" cy="120" rx="46" ry="44" fill="#fff" stroke="#d9d2cb" strokeWidth="3" />
      <ellipse cx="78" cy="96" rx="14" ry="11" fill={INK} />
      <ellipse cx="100" cy="150" rx="34" ry="21" fill="#f7b6c2" />
      <ellipse cx="88" cy="150" rx="5" ry="7" fill="#c97b8a" />
      <ellipse cx="112" cy="150" rx="5" ry="7" fill="#c97b8a" />
      <Eye x={82} y={116} />
      <Eye x={118} y={116} />
      <circle cx="100" cy="178" r="9" fill="#f5c02e" stroke="#d9a82a" strokeWidth="2" />
    </g>
  );
}

function Duck() {
  return (
    <g>
      <ellipse cx="100" cy="262" rx="70" ry="8" fill="#8fc3f0" opacity="0.6" />
      <DuckBody />
    </g>
  );
}

function DuckBody() {
  return (
    <g>
      <path d="M44 196 L22 176 L46 184 Z" fill="#f7d23e" />
      <ellipse cx="92" cy="204" rx="56" ry="38" fill="#f7d23e" />
      <ellipse cx="84" cy="198" rx="30" ry="18" fill="#e8bf2a" transform="rotate(-12 84 198)" />
      <circle cx="136" cy="140" r="30" fill="#f7d23e" />
      <path d="M160 140 L192 148 L160 158 Z" fill="#f59a2e" />
      <Eye x={144} y={132} r={5} />
      <path d="M78 240 L70 258 L92 258 Z M108 240 L100 258 L122 258 Z" fill="#f59a2e" />
    </g>
  );
}

function Fish() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#cfe9fb" />
      <path d="M20 262 Q30 220 20 190 M36 262 Q48 226 38 204 M172 262 Q160 224 172 196" stroke="#5cbf6e" strokeWidth="7" fill="none" strokeLinecap="round" />
      <FishBody />
      <g fill="none" stroke="#7fb8e6" strokeWidth="3">
        <circle cx="162" cy="102" r="6" />
        <circle cx="172" cy="80" r="8" />
        <circle cx="166" cy="56" r="5" />
      </g>
    </g>
  );
}

export function FishBody() {
  return (
    <g>
      <path d="M50 150 L14 120 L14 180 Z" fill="#f59a2e" />
      <path d="M80 118 Q100 86 128 118 Z" fill="#f59a2e" />
      <ellipse cx="98" cy="150" rx="56" ry="36" fill="#f7a44a" />
      <path d="M84 118 Q74 150 84 182 M104 116 Q94 150 104 184" stroke="#fff" strokeWidth="6" fill="none" opacity="0.8" />
      <circle cx="130" cy="140" r="9" fill="#fff" />
      <circle cx="132" cy="141" r="5" fill={INK} />
      <path d="M148 158 Q144 162 140 158" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Bird() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#dff1ff" />
      <g fill="#fff">
        <circle cx="40" cy="226" r="16" />
        <circle cx="60" cy="218" r="20" />
        <circle cx="82" cy="228" r="14" />
        <rect x="40" y="226" width="42" height="16" />
      </g>
      <BirdBody />
    </g>
  );
}

export function BirdBody() {
  return (
    <g>
      <path d="M58 150 L22 132 L30 160 Z" fill="#3a78c4" />
      <ellipse cx="96" cy="150" rx="44" ry="30" fill="#4f9be8" />
      <ellipse cx="100" cy="160" rx="26" ry="16" fill="#cfe4fb" />
      <path d="M92 132 Q70 70 112 60 Q108 100 116 134 Z" fill="#8fc3f0" />
      <circle cx="138" cy="122" r="22" fill="#4f9be8" />
      <path d="M156 118 L180 126 L156 134 Z" fill="#f5c02e" />
      <Eye x={144} y={116} r={5} />
    </g>
  );
}

// Each animal's own drawing and the box it fills, [x, y, width, height], so a group can size them alike.
const PET: Record<PetKind, { body: () => ReactElement; box: [number, number, number, number] }> = {
  dog: { body: Dog, box: [36, 76, 136, 190] },
  cat: { body: Cat, box: [44, 56, 142, 210] },
  duck: { body: DuckBody, box: [20, 108, 174, 152] },
  bird: { body: BirdBody, box: [20, 58, 162, 124] },
};
const PET_BG: Record<PetKind, string> = { dog: '#eaf5df', cat: '#f3eefb', duck: '#dff1ff', bird: '#e6f3ff' };

/** Level 2 plurals: 1 to 5 of one animal, in rows, all the same size. */
export function GroupPic({ id, className = '' }: { id: GroupPicId; className?: string }) {
  const [, kind, num] = id.split('-') as [string, PetKind, string];
  const n = Number(num);
  const { body: Body, box } = PET[kind];
  const cols = n <= 2 ? n : n <= 4 ? 2 : 3;
  const rows = Math.ceil(n / cols);
  const [x0, y0, w0, h0] = [6, 20, 188, 240];
  const cw = w0 / cols;
  const ch = h0 / rows;
  const k = Math.min((cw * 0.96) / box[2], (ch * 0.9) / box[3]);
  const spots = Array.from({ length: n }, (_, i) => {
    const row = Math.floor(i / cols);
    const inRow = row === rows - 1 ? n - row * cols : cols;
    const col = i - row * cols;
    const cx = x0 + w0 / 2 + (col - (inRow - 1) / 2) * cw;
    const cy = y0 + (row + 0.5) * ch;
    return [cx, cy];
  });
  return (
    <svg viewBox="0 0 200 270" className={`momo group-pic group-${kind} ${className}`} role="img" aria-label={id}>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={PET_BG[kind]} />
      {spots.map(([cx, cy]) => (
        <g key={`${cx}-${cy}`} transform={`translate(${cx - (box[0] + box[2] / 2) * k} ${cy - (box[1] + box[3] / 2) * k}) scale(${k})`}>
          <Body />
        </g>
      ))}
    </svg>
  );
}

/** One "Animals" picture by id. */
export function AnimalPic({ id, className = '' }: { id: AnimalPicId; className?: string }) {
  const body = { dog: <Dog />, cat: <Cat />, cow: <Cow />, duck: <Duck />, fish: <Fish />, bird: <Bird /> }[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo animal-pic animal-${id} ${className}`} role="img" aria-label={id}>
      {body}
    </svg>
  );
}

/** For counting: one duck or one fish, cropped tight and without a background. */
export function AnimalIcon({ kind, className }: { kind: 'duck' | 'fish' | 'cat' | 'dog' | 'bird' | 'cow'; className?: string }) {
  if (kind === 'cow')
    return (
      <svg viewBox="22 48 156 218" className={className} aria-label="cow">
        <Cow />
      </svg>
    );
  if (kind === 'cat' || kind === 'dog' || kind === 'bird') {
    const { body: Body, box } = PET[kind];
    return (
      <svg viewBox={box.join(' ')} className={className} aria-label={kind}>
        <Body />
      </svg>
    );
  }
  return kind === 'duck' ? (
    <svg viewBox="16 104 180 160" className={className} aria-label="duck">
      <DuckBody />
    </svg>
  ) : (
    <svg viewBox="8 82 156 120" className={className} aria-label="fish">
      <FishBody />
    </svg>
  );
}
