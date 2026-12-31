import type { FeedPicId } from '../content';
import { BirdBody, Cat, Cow, Dog } from './Animals';

// "Feed the Animals": each animal with what it eats, and the foods on their own.
// Foods are drawn in a 100 x 100 box.
type Food = 'grass' | 'bone' | 'seeds' | 'milk-bowl';

function FoodShape({ kind }: { kind: Food }) {
  switch (kind) {
    case 'grass':
      return (
        <g fill="#5cbf6e" stroke="#3fa35a" strokeWidth="2" strokeLinejoin="round">
          <path d="M14 92 Q18 50 8 24 Q30 50 32 92 Z" />
          <path d="M30 92 Q34 40 30 10 Q48 44 48 92 Z" />
          <path d="M46 92 Q52 44 66 16 Q62 52 64 92 Z" />
          <path d="M62 92 Q72 56 92 34 Q80 62 82 92 Z" />
          <rect x="8" y="88" width="80" height="8" rx="4" fill="#8a5a34" stroke="none" />
        </g>
      );
    case 'bone':
      return (
        <g fill="#f6e7cf" stroke="#b89a74" strokeWidth="3.5">
          <circle cx="20" cy="40" r="12" />
          <circle cx="20" cy="62" r="12" />
          <circle cx="80" cy="40" r="12" />
          <circle cx="80" cy="62" r="12" />
          <rect x="20" y="40" width="60" height="22" stroke="none" />
          <path d="M22 40 H78 M22 62 H78" />
        </g>
      );
    case 'seeds':
      return (
        <g>
          <path d="M10 90 Q50 40 90 90 Z" fill="#e8c483" />
          <g fill="#b07a46">
            {[
              [30, 80],
              [42, 70],
              [54, 76],
              [64, 84],
              [48, 86],
              [50, 60],
              [38, 84],
              [70, 76],
            ].map(([x, y]) => (
              <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="4" ry="2.6" transform={`rotate(${x} ${x} ${y})`} />
            ))}
          </g>
        </g>
      );
    case 'milk-bowl':
      return (
        <g>
          <ellipse cx="50" cy="56" rx="42" ry="12" fill="#fff" stroke="#d9d2cb" strokeWidth="3" />
          <path d="M8 56 Q12 92 50 92 Q88 92 92 56 Q88 66 50 68 Q12 66 8 56 Z" fill="#ff8fa3" />
          <text x="50" y="86" fontSize="13" fontWeight="900" textAnchor="middle" fill="#fff" fontFamily="system-ui, sans-serif">
            MILK
          </text>
        </g>
      );
  }
}

/** For counting: one bone. */
export function BoneIcon() {
  return (
    <svg viewBox="4 24 92 54" aria-label="bone">
      <FoodShape kind="bone" />
    </svg>
  );
}

function Ground({ sky, grass }: { sky: string; grass: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={sky} />
      <path d="M0 200 Q100 186 200 200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill={grass} />
    </g>
  );
}

function Scene({ id }: { id: FeedPicId }) {
  switch (id) {
    case 'feed-cow':
      return (
        <g>
          <Ground sky="#dff1ff" grass="#8fd47e" />
          <g transform="translate(8 20) scale(0.86)">
            <Cow />
          </g>
          <g transform="translate(124 178) scale(0.7)">
            <FoodShape kind="grass" />
          </g>
        </g>
      );
    case 'feed-dog':
      return (
        <g>
          <Ground sky="#fff0d6" grass="#f0d9b5" />
          <g transform="translate(4 14) scale(0.86)">
            <Dog />
          </g>
          <g transform="translate(118 206) scale(0.66)">
            <FoodShape kind="bone" />
          </g>
        </g>
      );
    case 'feed-cat':
      return (
        <g>
          <Ground sky="#f3eefb" grass="#e3d7f3" />
          <g transform="translate(0 20) scale(0.86)">
            <Cat />
          </g>
          <g transform="translate(112 184) scale(0.76)">
            <FoodShape kind="milk-bowl" />
          </g>
        </g>
      );
    case 'feed-bird':
      return (
        <g>
          <Ground sky="#dff1ff" grass="#8fd47e" />
          <g transform="translate(-4 80) scale(0.9)">
            <BirdBody />
          </g>
          <g transform="translate(96 168) scale(0.8)">
            <FoodShape kind="seeds" />
          </g>
        </g>
      );
    default: {
      const food = id.slice(5) as Food;
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff6e8" />
          <ellipse cx="100" cy="206" rx="70" ry="9" fill="#000" opacity="0.06" />
          <g transform="translate(20 66) scale(1.6)">
            <FoodShape kind={food} />
          </g>
        </g>
      );
    }
  }
}

/** One "Feed the Animals" picture by id: an animal eating, or one food (food-grass, food-bone, ...). */
export function FeedPic({ id, className = '' }: { id: FeedPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo feed-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
