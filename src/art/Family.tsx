import type { FamilyMember } from '../content';
import { Momo } from './Momo';

// Momo's family: simpler red pandas than Momo, each with one clear accessory so a 3-year-old can tell them apart.
const INK = '#3a2418';
const CREAM = '#fff3e3';
const LIMB = '#8a5a44';
const PAW = '#6b4331';

type Look = { fur: string; body: string; scale: number };
const LOOKS: Record<FamilyMember, Look> = {
  dad: { fur: '#e8935a', body: '#e2894e', scale: 1 },
  mom: { fur: '#f4a868', body: '#f09d5c', scale: 0.9 },
  grandma: { fur: '#eab48c', body: '#e4a87e', scale: 0.86 },
  grandpa: { fur: '#dc9f78', body: '#d6936a', scale: 0.92 },
  baby: { fur: '#f7b77a', body: '#f4ad6c', scale: 0.58 },
};

/** One family member drawn in a 200 x 270 box, standing on y = 262 and scaled around the feet. */
export const memberScale = (who: FamilyMember) => LOOKS[who].scale;

/** face: closed eyes for sleeping, an open mouth for singing. */
export function Member({ who, face }: { who: FamilyMember; face?: 'sleep' | 'sing' }) {
  const { fur, body, scale } = LOOKS[who];
  const old = who === 'grandma' || who === 'grandpa';
  return (
    <g transform={`translate(100 262) scale(${scale}) translate(-100 -262)`}>
      {/* tail */}
      <g transform="rotate(35 150 210)">
        <ellipse cx="150" cy="210" rx="15" ry="40" fill={body} />
        <line x1="137" y1="200" x2="163" y2="200" stroke="#c27645" strokeWidth="7" />
        <line x1="137" y1="222" x2="163" y2="222" stroke="#c27645" strokeWidth="7" />
      </g>
      {/* legs */}
      <rect x="74" y="212" width="20" height="38" rx="10" fill={LIMB} />
      <rect x="106" y="212" width="20" height="38" rx="10" fill={LIMB} />
      <ellipse cx="82" cy="252" rx="15" ry="9" fill={PAW} />
      <ellipse cx="118" cy="252" rx="15" ry="9" fill={PAW} />
      {/* body */}
      <ellipse cx="100" cy="185" rx="46" ry="50" fill={body} />
      <ellipse cx="100" cy="196" rx="28" ry="33" fill="#fde3c4" />
      {who === 'mom' && <path d="M62 196 L138 196 L150 238 L50 238 Z" fill="#ff8fb8" />}
      {who === 'grandma' && <path d="M56 150 Q100 190 144 150 L150 200 Q100 222 50 200 Z" fill="#a98ad8" />}
      {who === 'baby' && <ellipse cx="100" cy="176" rx="24" ry="18" fill="#fff" stroke="#8fc3f0" strokeWidth="5" />}
      {/* arms */}
      <g fill="none" stroke={LIMB} strokeWidth="17" strokeLinecap="round">
        <path d="M62 158 Q46 182 52 206" />
        <path d={who === 'grandpa' ? 'M138 158 Q160 176 156 198' : 'M138 158 Q154 182 148 206'} />
      </g>
      <circle cx="52" cy="206" r="12" fill={PAW} />
      {who === 'grandpa' && (
        <path d="M156 196 L162 262 M156 196 q-2 -14 12 -14 q10 0 10 10" stroke="#8a5a2b" strokeWidth="6" fill="none" strokeLinecap="round" />
      )}
      <circle cx={who === 'grandpa' ? 156 : 148} cy={who === 'grandpa' ? 198 : 206} r="12" fill={PAW} />
      {/* ears */}
      <circle cx="56" cy="58" r="20" fill={fur} stroke={CREAM} strokeWidth="5" />
      <circle cx="56" cy="58" r="9" fill="#9a6448" />
      <circle cx="144" cy="58" r="20" fill={fur} stroke={CREAM} strokeWidth="5" />
      <circle cx="144" cy="58" r="9" fill="#9a6448" />
      {/* head */}
      <circle cx="100" cy="102" r="56" fill={fur} />
      {who === 'grandma' && <circle cx="100" cy="44" r="16" fill="#f4f1ee" stroke="#d9d2cb" strokeWidth="3" />}
      <ellipse cx="80" cy="78" rx="9" ry="6" fill={old ? '#f4f1ee' : CREAM} />
      <ellipse cx="120" cy="78" rx="9" ry="6" fill={old ? '#f4f1ee' : CREAM} />
      <ellipse cx="100" cy="126" rx="30" ry="20" fill={CREAM} />
      <circle cx="66" cy="124" r="7" fill="#ff9f8c" opacity="0.6" />
      <circle cx="134" cy="124" r="7" fill="#ff9f8c" opacity="0.6" />
      {face === 'sleep' ? (
        <path d="M71 100 q9 8 18 0 M111 100 q9 8 18 0" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <circle cx="80" cy="100" r="9" fill={INK} />
          <circle cx="83" cy="97" r="3" fill="#fff" />
          <circle cx="120" cy="100" r="9" fill={INK} />
          <circle cx="123" cy="97" r="3" fill="#fff" />
        </g>
      )}
      {old && (
        <g fill="none" stroke="#5a4a8a" strokeWidth="4">
          <circle cx="80" cy="100" r="15" />
          <circle cx="120" cy="100" r="15" />
          <path d="M95 100 q5 -4 10 0" />
        </g>
      )}
      <ellipse cx="100" cy="118" rx="8" ry="6" fill={INK} />
      {face === 'sing' && <ellipse cx="100" cy={who === 'grandpa' ? 142 : 134} rx="9" ry="11" fill={INK} />}
      {face === 'sing' && who !== 'grandpa' ? null : who === 'grandpa' ? (
        <path d="M80 130 q10 -10 20 -4 q10 -6 20 4 q-10 4 -20 0 q-10 4 -20 0 z" fill="#f4f1ee" stroke="#b8aca2" strokeWidth="2.5" />
      ) : who === 'baby' ? (
        <g>
          <circle cx="100" cy="134" r="9" fill="#8fc3f0" />
          <circle cx="100" cy="134" r="4" fill="#fff" />
        </g>
      ) : (
        <path d="M91 128 q9 9 18 0" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
      {who === 'mom' && (
        <g fill="#ff6f91">
          <path d="M40 34 L58 44 L40 54 Z" />
          <path d="M76 34 L58 44 L76 54 Z" />
          <circle cx="58" cy="44" r="6" />
        </g>
      )}
      {who === 'dad' && (
        <g fill="#4f7fe0">
          <path d="M100 160 L82 150 L82 172 Z" />
          <path d="M100 160 L118 150 L118 172 Z" />
          <circle cx="100" cy="160" r="6" />
        </g>
      )}
      {who === 'baby' && <path d="M96 48 q6 -12 14 -6 q-8 0 -8 8" stroke="#c27645" strokeWidth="4" fill="none" strokeLinecap="round" />}
    </g>
  );
}

export function FamilyPerson({ who, className = '' }: { who: FamilyMember; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo family-${who} ${className}`} role="img" aria-label={who}>
      <ellipse cx="100" cy="263" rx={48 * LOOKS[who].scale} ry="6" fill="#000" opacity="0.12" />
      <Member who={who} />
    </svg>
  );
}

/** Dad, mom, Momo and the baby side by side. */
export function FamilyScene({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 270" className={`momo family-scene ${className}`} role="img" aria-label="family">
      <ellipse cx="300" cy="263" rx="270" ry="7" fill="#000" opacity="0.1" />
      <g transform="translate(0 0)">
        <Member who="dad" />
      </g>
      <g transform="translate(135 0)">
        <Member who="mom" />
      </g>
      <g transform="translate(282 64) scale(0.76)">
        <Momo pose="happy" asGroup />
      </g>
      <g transform="translate(410 0)">
        <Member who="baby" />
      </g>
    </svg>
  );
}
