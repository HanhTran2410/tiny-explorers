import type { FoodPicId } from '../content';

// Food for the "Yummy Food" world. Each food is drawn in a 100 x 100 box, then placed in the 200 x 270 picture box.
export type Fruit = 'apple' | 'banana' | 'orange' | 'watermelon' | 'milk';

function FoodShape({ kind }: { kind: Fruit }) {
  switch (kind) {
    case 'apple':
      return (
        <g>
          <path d="M50 28 C30 14 8 26 10 52 C12 78 32 96 50 88 C68 96 88 78 90 52 C92 26 70 14 50 28Z" fill="#e8564a" />
          <path d="M50 28 q2 -12 -4 -20" stroke="#6b4331" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="62" cy="14" rx="12" ry="6" fill="#5cbf6e" transform="rotate(-25 62 14)" />
          <ellipse cx="30" cy="44" rx="6" ry="11" fill="#fff" opacity="0.4" transform="rotate(20 30 44)" />
        </g>
      );
    case 'banana':
      return (
        <g>
          <path d="M16 26 Q22 84 86 74 Q94 72 90 64 Q42 66 30 22 Z" fill="#f7d23e" stroke="#d9a82a" strokeWidth="3" strokeLinejoin="round" />
          <path d="M26 34 Q38 64 76 66" stroke="#fff" strokeWidth="3" fill="none" opacity="0.5" strokeLinecap="round" />
          <path d="M18 26 L22 12 L30 22 Z" fill="#6b4331" />
        </g>
      );
    case 'orange':
      return (
        <g>
          <circle cx="50" cy="56" r="38" fill="#f59a2e" />
          {[
            [36, 46],
            [60, 40],
            [48, 66],
            [68, 62],
            [32, 70],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="#d9781a" />
          ))}
          <path d="M50 18 q2 -8 -2 -12" stroke="#6b4331" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="60" cy="12" rx="11" ry="5" fill="#5cbf6e" transform="rotate(-20 60 12)" />
          <ellipse cx="36" cy="40" rx="6" ry="10" fill="#fff" opacity="0.35" transform="rotate(25 36 40)" />
        </g>
      );
    case 'watermelon':
      return (
        <g>
          <path d="M4 34 A46 46 0 0 0 96 34 Z" fill="#ef5a5a" />
          <path d="M4 34 A46 46 0 0 0 96 34" stroke="#fff3e3" strokeWidth="5" fill="none" />
          <path d="M1 34 A49 49 0 0 0 99 34" stroke="#4caf5e" strokeWidth="7" fill="none" />
          {[
            [30, 48],
            [50, 56],
            [70, 48],
            [40, 68],
            [60, 68],
          ].map(([x, y]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="3" ry="5" fill="#3a2418" />
          ))}
        </g>
      );
    case 'milk':
      return (
        <g>
          <path d="M26 30 L50 8 L74 30 Z" fill="#cfe4fb" stroke="#4f9be8" strokeWidth="3" strokeLinejoin="round" />
          <rect x="26" y="30" width="48" height="64" rx="3" fill="#fff" stroke="#4f9be8" strokeWidth="3" />
          <rect x="26" y="52" width="48" height="24" fill="#4f9be8" />
          <text x="50" y="69" textAnchor="middle" fontSize="13" fontWeight="900" fill="#fff" fontFamily="system-ui, sans-serif">
            MILK
          </text>
        </g>
      );
  }
}

/** A food in its own little SVG, for counting. */
export function FoodIcon({ kind }: { kind: Fruit }) {
  return (
    <svg viewBox="0 0 100 100" aria-label={kind}>
      <FoodShape kind={kind} />
    </svg>
  );
}

function Plate({ kind, n }: { kind: Fruit; n: number }) {
  // [centre x, bottom y, scale]; three fruits sit as a little pyramid so each stays big.
  const spots: [number, number, number][] =
    n === 1
      ? [[100, 236, 0.95]]
      : n === 2
        ? [
            [66, 236, 0.75],
            [134, 236, 0.75],
          ]
        : kind === 'banana'
          ? [
              [58, 242, 0.7],
              [100, 242, 0.7],
              [142, 242, 0.7],
            ]
          : [
              [64, 238, 0.72],
              [136, 238, 0.72],
              [100, 186, 0.72],
            ];
  // where the food touches the plate inside its 100 x 100 box
  const bottom = kind === 'banana' ? 76 : 92;
  return (
    <g>
      <ellipse cx="100" cy="240" rx="94" ry="26" fill="#f6efe6" stroke="#d9cbbd" strokeWidth="4" />
      <ellipse cx="100" cy="236" rx="66" ry="15" fill="none" stroke="#e8ddd1" strokeWidth="3" />
      {spots.map(([x, y, k]) => (
        <g key={`${x}-${y}`} transform={`translate(${x - 50 * k} ${y - bottom * k}) scale(${k})`}>
          <FoodShape kind={kind} />
        </g>
      ))}
    </g>
  );
}

/** One "Yummy Food" picture: a single food, or a plate with 1 to 3 of one fruit. */
export function FoodPic({ id, className = '' }: { id: FoodPicId; className?: string }) {
  const plate = /^plate-(\w+)-(\d)$/.exec(id);
  return (
    <svg viewBox="0 0 200 270" className={`momo food-pic food-${id} ${className}`} role="img" aria-label={id}>
      {/* food is centred in the box (it has no feet to stand on the ground line) */}
      {plate ? (
        <g transform="translate(0 -60)">
          <Plate kind={plate[1] as Fruit} n={Number(plate[2])} />
        </g>
      ) : (
        <g transform="translate(28 63) scale(1.44)">
          <FoodShape kind={id as Fruit} />
        </g>
      )}
    </svg>
  );
}
