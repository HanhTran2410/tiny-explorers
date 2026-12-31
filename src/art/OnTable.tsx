import type { TablePicId } from '../content';
import { FoodShape } from './Food';
import { MealShape } from './Meals';
import { Momo } from './Momo';

// "There Are Three Cups": 1 to 5 cups, plates or apples on the kitchen table. Scenes are 200 x 270.
function Thing({ kind, x, y }: { kind: 'cup' | 'plate' | 'apple'; x: number; y: number }) {
  const k = kind === 'plate' ? 0.46 : 0.4;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) translate(-50 -100)`}>
      {kind === 'apple' ? <FoodShape kind="apple" /> : <MealShape kind={kind} />}
    </g>
  );
}

/** Where n things stand on the table top (y = 196), spread evenly. */
function spots(n: number): number[] {
  const w = n === 1 ? 0 : Math.min(42, 164 / (n - 1));
  return Array.from({ length: n }, (_, i) => 100 + (i - (n - 1) / 2) * w);
}

export function TablePic({ id, className = '' }: { id: TablePicId; className?: string }) {
  const [, kind, num] = id.split('-') as [string, 'cup' | 'plate' | 'apple', string];
  const n = Number(num);
  return (
    <svg viewBox="0 0 200 270" className={`momo table-pic ${id} ${className}`} role="img" aria-label={id}>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#e9f4f1" />
      <path d="M0 236 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
      <g transform="translate(30 56) scale(0.7)">
        <Momo pose="happy" asGroup />
      </g>
      <rect x="6" y="196" width="188" height="12" rx="4" fill="#c98b55" />
      <rect x="16" y="208" width="10" height="44" fill="#a86f40" />
      <rect x="174" y="208" width="10" height="44" fill="#a86f40" />
      <path d="M6 204 H194 V230 Q170 238 150 230 Q125 238 100 230 Q75 238 50 230 Q28 238 6 230 Z" fill="#fff" stroke="#e8564a" strokeWidth="2" />
      <path d="M6 214 H194" stroke="#e8564a" strokeWidth="2" strokeDasharray="6 6" />
      {spots(n).map((x) => (
        <Thing key={x} kind={kind} x={x} y={198} />
      ))}
    </svg>
  );
}
