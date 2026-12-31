import type { SeePicId } from '../content';
import { BeeShape, ButterflyShape, FlowerHead } from './Garden';

// "One, Two, Three Flowers": 1 to 5 flowers, butterflies or bees in the garden, spread out so each is easy to count.
type Thing = 'flower' | 'butterfly' | 'bee';
const FLOWER_COLORS = ['#ff8fb8', '#b07ce8', '#f5c02e', '#ef6b5b', '#4f9be8'];
// Where each one goes for 1 to 5 of them: flowers stand on the grass, the flyers spread over the sky.
const FLOWER_X: Record<number, number[]> = { 1: [100], 2: [64, 136], 3: [44, 100, 156], 4: [34, 78, 122, 166], 5: [26, 63, 100, 137, 174] };
const FLY_SPOTS: Record<number, [number, number][]> = {
  1: [[100, 110]],
  2: [[64, 90], [136, 130]],
  3: [[50, 80], [150, 80], [100, 140]],
  4: [[56, 70], [144, 70], [56, 150], [144, 150]],
  5: [[50, 64], [150, 64], [100, 110], [50, 156], [150, 156]],
};

// A flower head is about 3.6 r wide, so the size shrinks with the count; with 4 or 5 every other flower
// stands taller, so neighbors never touch.
const FLOWER_R: Record<number, number> = { 1: 26, 2: 19, 3: 15, 4: 13, 5: 13 };

function Flowers({ n }: { n: number }) {
  const r = FLOWER_R[n];
  return (
    <g>
      {FLOWER_X[n].map((x, i) => {
        const h = n >= 4 && i % 2 === 1 ? 150 : 94;
        return (
          <g key={x}>
            <path d={`M${x} 236 Q${x - 5} ${236 - h / 2} ${x} ${236 - h}`} stroke="#5cbf6e" strokeWidth="5" fill="none" strokeLinecap="round" />
            <ellipse cx={x + 9} cy={236 - h * 0.35} rx="9" ry="4" fill="#5cbf6e" transform={`rotate(-30 ${x + 9} ${236 - h * 0.35})`} />
            <FlowerHead x={x} y={236 - h - r * 0.4} r={r} color={FLOWER_COLORS[i]} />
          </g>
        );
      })}
    </g>
  );
}

function Flyers({ kind, n }: { kind: 'butterfly' | 'bee'; n: number }) {
  const k = n <= 2 ? 0.62 : n <= 3 ? 0.5 : 0.42;
  return (
    <g>
      {FLY_SPOTS[n].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${k})`}>
          {kind === 'butterfly' ? <ButterflyShape /> : <BeeShape />}
        </g>
      ))}
    </g>
  );
}

/** One counting picture by id, such as see-flower-3. */
export function SeePic({ id, className = '' }: { id: SeePicId; className?: string }) {
  const [, kind, num] = id.split('-') as [string, Thing, string];
  const n = Number(num);
  return (
    <svg viewBox="0 0 200 270" className={`momo see-pic ${id} ${className}`} role="img" aria-label={id}>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#e6f4ff" />
      <path d="M0 226 Q100 210 200 226 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#8fd47e" />
      {kind === 'flower' ? <Flowers n={n} /> : <Flyers kind={kind} n={n} />}
    </svg>
  );
}
