import type { FamilyMember, OwnThing, WhosePicId } from '../content';
import { Member } from './Family';

// "Whose Hat Is This?": each family member with the thing that is theirs. Scenes are 200 x 270.
const OWNER: Record<WhosePicId, [FamilyMember, OwnThing, string]> = {
  'whose-mom': ['mom', 'handbag', '#fde7ee'],
  'whose-dad': ['dad', 'dad-hat', '#e6effd'],
  'whose-grandma': ['grandma', 'glasses', '#f3ecfb'],
  'whose-grandpa': ['grandpa', 'cane', '#eef6e6'],
  'whose-baby': ['baby', 'baby-bottle', '#fff3dc'],
};

function Shape({ kind }: { kind: OwnThing }) {
  switch (kind) {
    case 'handbag':
      return (
        <g>
          <path d="M32 40 Q32 14 50 14 Q68 14 68 40" fill="none" stroke="#b8385e" strokeWidth="6" />
          <path d="M16 40 H84 L78 88 H22 Z" fill="#ff7aa8" stroke="#b8385e" strokeWidth="3" strokeLinejoin="round" />
          <rect x="44" y="50" width="12" height="10" rx="2" fill="#f5c02e" />
        </g>
      );
    case 'dad-hat':
      return (
        <g>
          <path d="M28 64 Q28 26 50 26 Q72 26 72 64 Z" fill="#4a5a78" />
          <rect x="28" y="54" width="44" height="9" fill="#e8564a" />
          <ellipse cx="50" cy="66" rx="44" ry="10" fill="#3a4760" />
        </g>
      );
    case 'glasses':
      return (
        <g fill="none" stroke="#8a5a34" strokeWidth="5">
          <circle cx="30" cy="54" r="18" fill="#dff1ff" />
          <circle cx="70" cy="54" r="18" fill="#dff1ff" />
          <path d="M48 50 Q50 44 52 50" />
          <path d="M12 50 L4 40 M88 50 L96 40" strokeLinecap="round" />
        </g>
      );
    case 'cane':
      return (
        <g fill="none" strokeLinecap="round">
          <path d="M60 94 V34 Q60 12 40 12 Q24 12 24 28" stroke="#8a5a34" strokeWidth="9" />
          <rect x="54" y="86" width="12" height="8" rx="2" fill="#3a2418" stroke="none" />
        </g>
      );
    case 'baby-bottle':
      return (
        <g>
          <path d="M44 6 Q50 0 56 6 L58 20 H42 Z" fill="#f2a25f" />
          <rect x="36" y="18" width="28" height="10" rx="3" fill="#4f9be8" />
          <rect x="34" y="28" width="32" height="64" rx="10" fill="#fff" stroke="#c6cdd4" strokeWidth="3" />
          <rect x="37" y="52" width="26" height="37" rx="8" fill="#fff6e8" />
          <path d="M40 44 H48 M40 60 H48 M40 76 H48" stroke="#9fb8e0" strokeWidth="2.5" />
        </g>
      );
  }
}

export function OwnIcon({ kind, className = 'thing-icon' }: { kind: OwnThing; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={kind}>
      <Shape kind={kind} />
    </svg>
  );
}

/** One "Whose Hat Is This?" picture: a family member and their thing in a bubble. */
export function WhosePic({ id, className = '' }: { id: WhosePicId; className?: string }) {
  const [who, thing, bg] = OWNER[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo whose-pic ${id} ${className}`} role="img" aria-label={id}>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={bg} />
      <path d="M0 236 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
      <g transform="translate(-14 44) scale(0.86)">
        <Member who={who} />
      </g>
      <circle cx="152" cy="62" r="40" fill="#fff" stroke="#f0d7bd" strokeWidth="3" />
      <path d="M124 92 L112 112 L136 98 Z" fill="#fff" />
      <g transform="translate(122 32) scale(0.6)">
        <Shape kind={thing} />
      </g>
    </svg>
  );
}
