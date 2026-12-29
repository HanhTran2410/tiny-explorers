import type { FoodKind, FoodPicId } from '../content';

// Food for the "Yummy Food" world. Each food is drawn in a 100 x 100 box, then placed in the 200 x 270 picture box.
export type Fruit = FoodKind;

export function FoodShape({ kind }: { kind: Fruit }) {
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
    case 'carrot':
      return (
        <g transform="rotate(-28 50 50)">
          <path d="M44 22 Q30 6 36 0 M50 22 Q50 2 56 -2 M56 22 Q68 8 66 2" stroke="#5cbf6e" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M34 20 L66 20 Q64 64 50 100 Q36 64 34 20 Z" fill="#f59a2e" />
          <path d="M40 38 L50 38 M46 56 L56 56 M46 74 L52 74" stroke="#d97b1c" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'broccoli':
      return (
        <g>
          <path d="M40 58 L60 58 L57 96 Q50 99 43 96 Z" fill="#9ccf6e" />
          <path d="M50 64 L50 90" stroke="#7fb453" strokeWidth="3" strokeLinecap="round" />
          {[
            [28, 46, 18],
            [72, 46, 18],
            [50, 30, 22],
            [38, 58, 15],
            [62, 58, 15],
          ].map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#3f9a4d" />
          ))}
          {[
            [24, 40],
            [44, 22],
            [58, 30],
            [74, 40],
            [36, 54],
            [64, 52],
            [50, 44],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#5cbf6e" />
          ))}
        </g>
      );
    case 'corn':
      return (
        <g>
          <ellipse cx="50" cy="44" rx="20" ry="38" fill="#f7d23e" />
          {[22, 34, 46, 58, 70].map((y) => (
            <path key={y} d={`M33 ${y} Q50 ${y + 4} 67 ${y}`} stroke="#e0b12a" strokeWidth="2.5" fill="none" />
          ))}
          <path d="M44 10 L44 78 M56 10 L56 78" stroke="#e0b12a" strokeWidth="2.5" />
          <path d="M50 98 Q22 86 26 40 Q36 70 50 78 Z" fill="#5cbf6e" />
          <path d="M50 98 Q78 86 74 40 Q64 70 50 78 Z" fill="#4caf5e" />
        </g>
      );
  }
}

/** A fruit bowl or a vegetable basket: the two groups when sorting food. */
export function BinShape({ kind }: { kind: 'bowl' | 'basket' }) {
  const peek: [FoodKind, number, number, number][] =
    kind === 'bowl'
      ? [
          ['banana', 4, 6, 0.55],
          ['apple', 24, 10, 0.5],
          ['orange', 44, 8, 0.5],
        ]
      : [
          ['carrot', 6, 4, 0.55],
          ['broccoli', 26, 6, 0.52],
          ['corn', 46, 2, 0.5],
        ];
  return (
    <g>
      {peek.map(([f, x, y, k]) => (
        <g key={f} transform={`translate(${x} ${y}) scale(${k})`}>
          <FoodShape kind={f} />
        </g>
      ))}
      {kind === 'bowl' ? (
        <path d="M4 40 L96 40 Q92 90 50 92 Q8 90 4 40 Z" fill="#7fc4e8" stroke="#4f9be8" strokeWidth="3" />
      ) : (
        <g>
          <path d="M6 40 L94 40 L84 92 L16 92 Z" fill="#c9965b" stroke="#8a5a34" strokeWidth="3" strokeLinejoin="round" />
          <path d="M10 58 L90 58 M13 75 L87 75 M30 40 L34 92 M50 40 L50 92 M70 40 L66 92" stroke="#8a5a34" strokeWidth="2.5" />
        </g>
      )}
    </g>
  );
}

export function BinIcon({ kind, className }: { kind: 'bowl' | 'basket'; className?: string }) {
  return (
    <svg viewBox="0 0 100 96" className={className} aria-label={kind}>
      <BinShape kind={kind} />
    </svg>
  );
}

/** A food in its own little SVG, for counting. */
export function FoodIcon({ kind, className }: { kind: Fruit; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={kind}>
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
