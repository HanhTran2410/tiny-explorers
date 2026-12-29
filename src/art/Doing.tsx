import type { Doing, DoingPicId, FamilyMember } from '../content';
import { Member, memberScale } from './Family';

// Level 2 "What is Dad doing?": one family member and what they are doing, in the 200 x 270 box.
const BG: Record<Doing, string> = { reading: '#e8f1ff', cooking: '#fff1e2', singing: '#f3eefb', dancing: '#ffe9f1', sleeping: '#dfe4f7' };

/** Things held in front of the body, drawn in the member's own frame (feet on y = 262). */
function Held({ act }: { act: Doing }) {
  switch (act) {
    case 'reading':
      return (
        <g>
          <path d="M100 176 L50 166 L50 220 L100 230 L150 220 L150 166 Z" fill="#4f9be8" />
          <path d="M100 180 L56 171 L56 214 L100 224 Z" fill="#fff" stroke="#d9d2cb" strokeWidth="2" />
          <path d="M100 180 L144 171 L144 214 L100 224 Z" fill="#fff" stroke="#d9d2cb" strokeWidth="2" />
          <path d="M64 184 L92 189 M64 194 L92 199 M64 204 L92 209 M108 189 L136 184 M108 199 L136 194 M108 209 L136 204" stroke="#b8c4d6" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'cooking':
      return (
        <g>
          <path d="M84 188 q-5 -6 0 -12 q5 -5 0 -10 M100 187 q-5 -6 0 -12 q5 -5 0 -10 M116 188 q-5 -6 0 -12 q5 -5 0 -10" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.9" />
          <rect x="40" y="200" width="16" height="8" rx="4" fill="#6f7b88" />
          <rect x="144" y="200" width="16" height="8" rx="4" fill="#6f7b88" />
          <path d="M54 194 L146 194 L140 244 Q100 252 60 244 Z" fill="#9aa5b1" />
          <rect x="50" y="188" width="100" height="10" rx="5" fill="#7f8a96" />
          <path d="M128 190 L150 140" stroke="#b07a4a" strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    default:
      return null;
  }
}

/** Above the head or around the body: the chef hat, music notes, Zzz, dance marks. */
function Around({ act }: { act: Doing }) {
  switch (act) {
    case 'cooking':
      return (
        <g>
          <rect x="74" y="34" width="52" height="16" rx="4" fill="#fff" stroke="#e0d6cc" strokeWidth="2" />
          <circle cx="80" cy="26" r="14" fill="#fff" />
          <circle cx="100" cy="18" r="16" fill="#fff" />
          <circle cx="120" cy="26" r="14" fill="#fff" />
        </g>
      );
    case 'singing':
      return (
        <g fill="#8a5cd6">
          <path d="M160 70 L160 34 L184 28 L184 62" stroke="#8a5cd6" strokeWidth="4" fill="none" />
          <ellipse cx="155" cy="72" rx="8" ry="6" />
          <ellipse cx="179" cy="64" rx="8" ry="6" />
          <path d="M30 60 L30 30" stroke="#8a5cd6" strokeWidth="4" />
          <ellipse cx="25" cy="62" rx="8" ry="6" />
          <path d="M30 30 q10 4 8 14" stroke="#8a5cd6" strokeWidth="4" fill="none" />
        </g>
      );
    case 'sleeping':
      return (
        <g fill="#7a8fd6" fontFamily="system-ui, sans-serif" fontWeight="900">
          <text x="150" y="60" fontSize="30">Z</text>
          <text x="172" y="38" fontSize="22">z</text>
          <text x="186" y="22" fontSize="16">z</text>
        </g>
      );
    case 'dancing':
      return (
        <g stroke="#ff6f91" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M24 150 q-10 20 0 40 M14 140 q-14 30 0 60" />
          <path d="M176 150 q10 20 0 40 M186 140 q14 30 0 60" />
        </g>
      );
    default:
      return null;
  }
}

export function DoingPic({ id, className = '' }: { id: DoingPicId; className?: string }) {
  const [who, act] = id.split('-') as [FamilyMember, Doing];
  const s = memberScale(who);
  const frame = `translate(100 262) scale(${s}) translate(-100 -262)`;
  const face = act === 'sleeping' ? 'sleep' : act === 'singing' ? 'sing' : undefined;
  return (
    <svg viewBox="0 0 200 270" className={`momo doing-pic doing-${id} ${className}`} role="img" aria-label={id}>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={BG[act]} />
      {act === 'sleeping' && <circle cx="40" cy="44" r="16" fill="#fff6c8" />}
      <ellipse cx="100" cy="263" rx={48 * s} ry="6" fill="#000" opacity="0.12" />
      <g transform={act === 'dancing' ? 'rotate(-10 100 262)' : undefined}>
        <Member who={who} face={face} />
        <g transform={frame}>
          <Held act={act} />
          <Around act={act} />
        </g>
      </g>
    </svg>
  );
}
