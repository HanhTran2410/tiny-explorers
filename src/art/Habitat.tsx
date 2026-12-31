import type { HabitatPicId, HabitatThing } from '../content';
import { AnimalIcon, BirdBody, Cow, Dog, FishBody } from './Animals';
import { GardenIcon } from './Garden';

// "Where do animals live?": each animal at home, in the 200 x 270 box, and the small icons for sorting.
const INK = '#3a2418';
const CRAB = '#e8564a';

/** A crab in a 100 x 100 box. */
function CrabShape() {
  return (
    <g>
      <g stroke={CRAB} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M30 66 L16 78 M32 72 L22 86 M70 66 L84 78 M68 72 L78 86" />
        <path d="M34 54 Q20 46 20 34 M66 54 Q80 46 80 34" />
        <path d="M42 44 L40 30 M58 44 L60 30" strokeWidth="3.5" />
      </g>
      <path d="M8 28 Q20 12 30 26 L20 30 L28 36 Q14 42 8 28 Z" fill={CRAB} />
      <path d="M92 28 Q80 12 70 26 L80 30 L72 36 Q86 42 92 28 Z" fill={CRAB} />
      <ellipse cx="50" cy="60" rx="28" ry="19" fill={CRAB} />
      <ellipse cx="50" cy="56" rx="17" ry="8" fill="#f27b6f" />
      <circle cx="40" cy="28" r="6" fill="#fff" />
      <circle cx="60" cy="28" r="6" fill="#fff" />
      <circle cx="41" cy="28" r="3.2" fill={INK} />
      <circle cx="61" cy="28" r="3.2" fill={INK} />
      <path d="M43 66 Q50 72 57 66" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** The three places to sort animals into, each in a 100 x 100 box. */
function PlaceShape({ kind }: { kind: 'land' | 'water' | 'sky' }) {
  if (kind === 'land')
    return (
      <g>
        <rect x="4" y="4" width="92" height="92" rx="18" fill="#e3f4ff" />
        <path d="M4 66 Q30 42 56 58 Q78 46 96 56 V78 Q96 96 78 96 H22 Q4 96 4 78 Z" fill="#7ccf6b" />
        <path d="M24 72 l4 -10 l4 10 M64 76 l4 -10 l4 10" stroke="#4f9e48" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="46" cy="80" r="5" fill="#ff8fb8" />
        <circle cx="46" cy="80" r="2" fill="#f5c02e" />
      </g>
    );
  if (kind === 'water')
    return (
      <g>
        <rect x="4" y="4" width="92" height="92" rx="18" fill="#cfe9fb" />
        <path d="M4 26 Q16 18 28 26 T52 26 T76 26 T96 26 V78 Q96 96 78 96 H22 Q4 96 4 78 Z" fill="#4f9be8" />
        <g stroke="#cfe9fb" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M14 50 Q22 44 30 50 T46 50" />
          <path d="M54 66 Q62 60 70 66 T86 66" />
          <path d="M20 82 Q28 76 36 82 T52 82" />
        </g>
      </g>
    );
  return (
    <g>
      <rect x="4" y="4" width="92" height="92" rx="18" fill="#a9d8ff" />
      <circle cx="76" cy="26" r="11" fill="#f5c02e" />
      <g fill="#fff">
        <circle cx="34" cy="60" r="16" />
        <circle cx="54" cy="52" r="20" />
        <circle cx="72" cy="62" r="13" />
        <rect x="22" y="60" width="58" height="15" rx="7" />
      </g>
    </g>
  );
}

/** A sorting icon: a place, a crab, or one of the animals already drawn elsewhere. */
export function HabitatIcon({ kind }: { kind: HabitatThing }) {
  if (kind === 'butterfly' || kind === 'bee') return <GardenIcon kind={kind} className="thing-icon" />;
  if (kind === 'crab' || kind === 'land' || kind === 'water' || kind === 'sky')
    return (
      <svg viewBox="0 0 100 100" className="thing-icon" aria-label={kind}>
        {kind === 'crab' ? <CrabShape /> : <PlaceShape kind={kind} />}
      </svg>
    );
  return <AnimalIcon kind={kind} className="thing-icon" />;
}

/** For counting: one crab. */
export function CrabIcon() {
  return (
    <svg viewBox="0 6 100 86" aria-label="crab">
      <CrabShape />
    </svg>
  );
}

function Sea() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#7cc0f0" />
      <path d="M0 40 Q25 30 50 40 T100 40 T150 40 T200 40 V24 Q200 0 176 0 H24 Q0 0 0 24 Z" fill="#cfe9fb" />
      <path d="M0 226 Q50 212 100 224 T200 220 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#f4dca4" />
      <path d="M26 230 Q14 196 28 170 Q40 146 28 120 M44 228 Q56 200 44 176" stroke="#3fa35a" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M176 226 Q190 196 176 168" stroke="#3fa35a" strokeWidth="8" fill="none" strokeLinecap="round" />
      <g transform="translate(36 -26)">
        <FishBody />
      </g>
      <g transform="translate(108 178) scale(0.62)">
        <CrabShape />
      </g>
      <g fill="none" stroke="#e3f3ff" strokeWidth="3">
        <circle cx="176" cy="108" r="6" />
        <circle cx="184" cy="86" r="8" />
        <circle cx="176" cy="62" r="5" />
      </g>
    </g>
  );
}

function Farm() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#dff1ff" />
      <circle cx="166" cy="36" r="18" fill="#f5c02e" />
      <path d="M0 140 Q60 116 120 132 T200 128 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#8fd47e" />
      <g>
        <path d="M14 136 L14 82 L46 56 L78 82 L78 136 Z" fill="#d9483d" />
        <path d="M8 86 L46 52 L84 86" stroke="#f3e3c3" strokeWidth="6" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="32" y="100" width="28" height="36" fill="#8a3029" />
        <path d="M32 100 L60 136 M60 100 L32 136" stroke="#f3e3c3" strokeWidth="3" />
        <rect x="38" y="72" width="16" height="12" rx="2" fill="#f3e3c3" />
      </g>
      <g stroke="#c98b52" strokeWidth="5" strokeLinecap="round">
        <path d="M84 150 H198 M84 168 H198" />
        <path d="M96 140 V176 M126 140 V176 M156 140 V176 M186 140 V176" />
      </g>
      <g transform="translate(54 98) scale(0.66)">
        <Cow />
      </g>
      <path d="M16 248 l5 -12 l5 12 M168 250 l5 -12 l5 12" stroke="#4f9e48" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Nest() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#dff1ff" />
      <g fill="#fff">
        <circle cx="40" cy="44" r="14" />
        <circle cx="58" cy="38" r="18" />
        <circle cx="76" cy="46" r="12" />
      </g>
      <path d="M150 270 L154 0" stroke="#8a5a34" strokeWidth="30" />
      <path d="M160 200 Q100 196 20 210" stroke="#8a5a34" strokeWidth="14" fill="none" strokeLinecap="round" />
      <g fill="#5cbf6e">
        <ellipse cx="34" cy="198" rx="18" ry="10" transform="rotate(-20 34 198)" />
        <ellipse cx="176" cy="90" rx="30" ry="22" />
        <ellipse cx="130" cy="60" rx="34" ry="24" />
        <ellipse cx="186" cy="150" rx="22" ry="16" />
      </g>
      <g transform="translate(18 34) scale(0.72)">
        <BirdBody />
      </g>
      <path d="M44 172 Q86 222 128 172 Z" fill="#b07a46" />
      <g stroke="#7d5230" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M48 178 Q86 192 124 178" />
        <path d="M58 190 Q86 200 114 190" />
        <path d="M44 172 Q60 166 74 174 M98 174 Q112 166 128 172" />
      </g>
    </g>
  );
}

function Doghouse() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#e3f4ff" />
      <path d="M0 160 Q100 146 200 160 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#8fd47e" />
      <g>
        <rect x="96" y="112" width="92" height="96" fill="#f5c02e" stroke="#d9a82a" strokeWidth="3" />
        <path d="M86 118 L142 66 L198 118 Z" fill="#e8564a" stroke="#c43f34" strokeWidth="3" strokeLinejoin="round" />
        <path d="M122 208 V170 Q142 146 162 170 V208 Z" fill="#6b4331" />
        <rect x="124" y="124" width="36" height="12" rx="4" fill="#fff" />
        <text x="142" y="133.5" fontSize="10" fontWeight="800" textAnchor="middle" fill="#6b4331">DOG</text>
      </g>
      <g transform="translate(2 82) scale(0.62)">
        <Dog />
      </g>
      <g transform="translate(76 230) rotate(-12)">
        <rect x="-14" y="-4" width="28" height="8" rx="4" fill="#fff" />
        <circle cx="-14" cy="-4" r="5" fill="#fff" />
        <circle cx="-14" cy="4" r="5" fill="#fff" />
        <circle cx="14" cy="-4" r="5" fill="#fff" />
        <circle cx="14" cy="4" r="5" fill="#fff" />
      </g>
    </g>
  );
}

/** One "Where do animals live?" picture by id. */
export function HabitatPic({ id, className = '' }: { id: HabitatPicId; className?: string }) {
  const body = { 'live-sea': <Sea />, 'live-farm': <Farm />, 'live-nest': <Nest />, 'live-doghouse': <Doghouse /> }[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo habitat-pic ${id} ${className}`} role="img" aria-label={id}>
      {body}
    </svg>
  );
}
