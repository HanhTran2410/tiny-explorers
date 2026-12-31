import type { ClothesPicId, ClothesThing } from '../content';
import { Momo } from './Momo';

// "Getting Dressed": Momo puts on a shirt, pants, socks and shoes, one more in each picture.
// The clothes are drawn in Momo's own 200 x 270 box, on top of Momo; the newest piece is also
// shown big in a bubble so the pictures are easy to tell apart.
const SHIRT = '#5cbf6e';
const SHIRT_DARK = '#3f9a52';
const PANTS = '#3a78c4';
const PANTS_DARK = '#2c5f9e';
const SOCK = '#ffffff';
const SOCK_STRIPE = '#e8564a';
const SHOE = '#e8564a';
const SHOE_DARK = '#b8382e';

/** One piece of clothing in a 100 x 100 box. */
function ThingShape({ kind }: { kind: ClothesThing }) {
  switch (kind) {
    case 'shirt':
      return (
        <g>
          <path d="M34 16 Q50 26 66 16 L92 32 L82 52 L72 46 L72 90 L28 90 L28 46 L18 52 L8 32 Z" fill={SHIRT} stroke={SHIRT_DARK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M40 18 Q50 30 60 18" fill="none" stroke={SHIRT_DARK} strokeWidth="3" />
          <circle cx="50" cy="60" r="8" fill="#f5c02e" />
        </g>
      );
    case 'pants':
      return (
        <g>
          <path d="M24 12 H76 L84 92 H56 L50 44 L44 92 H16 Z" fill={PANTS} stroke={PANTS_DARK} strokeWidth="3" strokeLinejoin="round" />
          <rect x="24" y="12" width="52" height="9" fill={PANTS_DARK} />
        </g>
      );
    case 'sock':
      return (
        <g>
          <path d="M36 10 H62 V58 L78 70 Q90 80 80 90 Q72 96 60 88 L40 74 Q34 70 36 62 Z" fill={SOCK} stroke="#c9b8a8" strokeWidth="3" strokeLinejoin="round" />
          <rect x="36" y="10" width="26" height="10" fill={SOCK_STRIPE} />
          <rect x="36" y="28" width="26" height="6" fill={SOCK_STRIPE} />
        </g>
      );
    case 'shoe':
      return (
        <g>
          <path d="M12 74 Q12 44 34 42 L50 42 Q56 58 74 60 Q92 62 92 76 V82 H12 Z" fill={SHOE} stroke={SHOE_DARK} strokeWidth="3" strokeLinejoin="round" />
          <rect x="10" y="80" width="84" height="9" rx="4" fill="#6b4331" />
          <path d="M40 50 L48 56 M36 56 L46 62" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
  }
}

/** A piece of clothing to put in a pattern or a sentence card. */
export function ClothesIcon({ kind, className = 'thing-icon' }: { kind: ClothesThing; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={kind}>
      <ThingShape kind={kind} />
    </svg>
  );
}

const ORDER: ClothesThing[] = ['shirt', 'pants', 'sock', 'shoe'];

/** The clothes Momo has on, in Momo's own box (body ellipse 100,185 46x50; legs 74-94 and 106-126). */
function Worn({ upTo }: { upTo: number }) {
  return (
    <g>
      <defs>
        <clipPath id="momo-body">
          <ellipse cx="100" cy="185" rx="46" ry="50" />
        </clipPath>
      </defs>
      {upTo >= 1 && (
        <g>
          <rect x="54" y="196" width="92" height="42" fill={PANTS} clipPath="url(#momo-body)" />
          <rect x="74" y="212" width="20" height="26" rx="6" fill={PANTS} />
          <rect x="106" y="212" width="20" height="26" rx="6" fill={PANTS} />
        </g>
      )}
      <g>
        <rect x="54" y="140" width="92" height="62" rx="6" fill={SHIRT} clipPath="url(#momo-body)" />
        <path d="M84 142 Q100 156 116 142" fill="none" stroke={SHIRT_DARK} strokeWidth="4" />
        <circle cx="100" cy="176" r="9" fill="#f5c02e" />
        <ellipse cx="62" cy="160" rx="14" ry="12" fill={SHIRT} />
        <ellipse cx="138" cy="160" rx="14" ry="12" fill={SHIRT} />
      </g>
      {upTo >= 2 && (
        <g>
          <rect x="75" y="236" width="18" height="12" fill={SOCK} />
          <rect x="107" y="236" width="18" height="12" fill={SOCK} />
          <rect x="75" y="238" width="18" height="3" fill={SOCK_STRIPE} />
          <rect x="107" y="238" width="18" height="3" fill={SOCK_STRIPE} />
          {upTo < 3 && (
            <>
              <ellipse cx="82" cy="250" rx="15" ry="9" fill={SOCK} stroke="#c9b8a8" strokeWidth="2" />
              <ellipse cx="118" cy="250" rx="15" ry="9" fill={SOCK} stroke="#c9b8a8" strokeWidth="2" />
            </>
          )}
        </g>
      )}
      {upTo >= 3 && (
        <g>
          <path d="M64 256 Q64 240 82 240 Q98 240 98 256 Z" fill={SHOE} stroke={SHOE_DARK} strokeWidth="2" />
          <path d="M102 256 Q102 240 118 240 Q136 240 136 256 Z" fill={SHOE} stroke={SHOE_DARK} strokeWidth="2" />
          <rect x="62" y="254" width="38" height="6" rx="3" fill="#6b4331" />
          <rect x="100" y="254" width="38" height="6" rx="3" fill="#6b4331" />
        </g>
      )}
    </g>
  );
}

const STEP: Record<ClothesPicId, number> = { 'put-shirt': 0, 'put-pants': 1, 'put-socks': 2, 'put-shoes': 3 };

/** One "Getting Dressed" picture: Momo with the clothes on so far, and the newest piece in a bubble. */
export function ClothesPic({ id, className = '' }: { id: ClothesPicId; className?: string }) {
  const step = STEP[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo clothes-pic ${id} ${className}`} role="img" aria-label={id}>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fdf0e2" />
      <path d="M0 236 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
      <g transform="translate(-6 30) scale(0.82)">
        <Momo pose={step === 3 ? 'happy' : 'stand'} asGroup />
        <Worn upTo={step} />
      </g>
      <circle cx="160" cy="44" r="34" fill="#fff" stroke="#f0d7bd" strokeWidth="3" />
      <g transform="translate(134 18) scale(0.52)">
        <ThingShape kind={ORDER[step]} />
      </g>
    </svg>
  );
}
