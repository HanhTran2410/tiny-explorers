import type { FoodKind, LikePicId } from '../content';
import { PipShape } from './Bedroom';
import { FoodShape } from './Food';
import { Momo } from './Momo';

// Level 2 "Do you like ...?": Momo with a food and a tick (Yes, I do) or a cross (No, I don't). 200 x 270 box.
const GREEN = '#4caf5e';
const RED = '#e8564a';

function Badge({ yes }: { yes: boolean }) {
  return (
    <g>
      <circle cx="160" cy="52" r="27" fill={yes ? GREEN : RED} stroke="#fff" strokeWidth="5" />
      {yes ? (
        <path d="M146 53 L156 63 L175 42" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M148 40 L172 64 M172 40 L148 64" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      )}
    </g>
  );
}

export function LikePic({ id, className = '' }: { id: LikePicId; className?: string }) {
  if (id === 'pip-hi') {
    return (
      <svg viewBox="0 0 200 270" className={`momo like-pic like-${id} ${className}`} role="img" aria-label={id}>
        <rect x="0" y="0" width="200" height="270" rx="24" fill="#eef5ff" />
        <ellipse cx="80" cy="262" rx="70" ry="8" fill="#000" opacity="0.06" />
        <g transform="translate(-12 92) scale(0.66)">
          <Momo pose="wave" asGroup />
        </g>
        <g transform="translate(198 76) scale(-0.6 0.6)">
          <PipShape />
        </g>
        <path d="M150 34 q0 -18 16 -18 q16 0 16 16 q0 12 -14 16 l-4 10 l-6 -10 q-8 -4 -8 -14z" fill="#fff" stroke="#4f9be8" strokeWidth="3" />
        <text x="166" y="42" textAnchor="middle" fontSize="24" fontWeight="900" fill="#4f9be8" fontFamily="system-ui, sans-serif">
          ?
        </text>
      </svg>
    );
  }
  const yes = id.startsWith('like-');
  const food = id.slice(id.indexOf('-') + 1) as FoodKind;
  return (
    <svg viewBox="0 0 200 270" className={`momo like-pic like-${id} ${className}`} role="img" aria-label={id}>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={yes ? '#eaf7e4' : '#fdeceb'} />
      <ellipse cx="80" cy="262" rx="70" ry="8" fill="#000" opacity="0.06" />
      <g transform="translate(-12 102) scale(0.62)">
        <Momo pose={yes ? 'happy' : 'sad'} asGroup />
      </g>
      <g transform="translate(98 148) scale(0.98)">
        <FoodShape kind={food} />
      </g>
      <Badge yes={yes} />
    </svg>
  );
}
