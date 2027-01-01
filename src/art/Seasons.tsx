import type { SeasonPicId } from '../content';
import { Momo } from './Momo';

// "The Four Seasons": the same tree in spring, summer, autumn and winter, with Momo beside it. Scenes are 200 x 270.
type Season = 'spring' | 'summer' | 'autumn' | 'winter';
const SKY: Record<Season, string> = { spring: '#e3f4ff', summer: '#bfe6ff', autumn: '#fff0d9', winter: '#cdd9ea' };
const GROUND: Record<Season, string> = { spring: '#8fd18f', summer: '#6fc46f', autumn: '#d9b47a', winter: '#ffffff' };

function Crown({ season }: { season: Season }) {
  switch (season) {
    case 'spring':
      return (
        <g>
          <circle cx="60" cy="96" r="42" fill="#8fd18f" />
          {[
            [36, 80],
            [58, 66],
            [82, 82],
            [46, 106],
            [74, 112],
            [62, 92],
            [90, 102],
            [30, 100],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#ff9fc4" stroke="#fff" strokeWidth="2" />
          ))}
        </g>
      );
    case 'summer':
      return (
        <g>
          <circle cx="60" cy="94" r="46" fill="#3f9e4f" />
          <circle cx="40" cy="80" r="14" fill="#52b463" />
          <circle cx="80" cy="104" r="12" fill="#52b463" />
          <circle cx="50" cy="112" r="5" fill="#e8564a" />
          <circle cx="76" cy="78" r="5" fill="#e8564a" />
        </g>
      );
    case 'autumn':
      return (
        <g>
          <circle cx="60" cy="98" r="40" fill="#f59a2e" />
          <circle cx="42" cy="84" r="14" fill="#e8564a" />
          <circle cx="80" cy="106" r="13" fill="#f5c02e" />
          <g fill="#e8564a">
            <ellipse cx="30" cy="170" rx="6" ry="3.5" transform="rotate(30 30 170)" />
            <ellipse cx="96" cy="160" rx="6" ry="3.5" transform="rotate(-20 96 160)" />
            <ellipse cx="20" cy="212" rx="6" ry="3.5" fill="#f5c02e" transform="rotate(10 20 212)" />
          </g>
        </g>
      );
    case 'winter':
      return (
        <g stroke="#8a5a34" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M60 150 L40 96 M60 150 L84 92 M46 112 L28 100 M76 110 L96 100 M60 150 L62 82" />
          <g stroke="none" fill="#fff">
            <ellipse cx="40" cy="95" rx="8" ry="4" />
            <ellipse cx="84" cy="91" rx="8" ry="4" />
            <ellipse cx="62" cy="81" rx="7" ry="3.5" />
          </g>
        </g>
      );
  }
}

function Weather({ season }: { season: Season }) {
  if (season === 'summer')
    return (
      <g>
        <circle cx="168" cy="36" r="20" fill="#f5c02e" />
        <g stroke="#f5c02e" strokeWidth="4" strokeLinecap="round">
          <path d="M168 6 V0 M198 36 H204 M142 14 L138 10 M142 58 L138 62" />
        </g>
      </g>
    );
  if (season === 'winter')
    return (
      <g fill="#fff" stroke="#c9d8ea" strokeWidth="1">
        {[
          [20, 30],
          [120, 20],
          [170, 50],
          [150, 110],
          [100, 60],
          [186, 150],
          [12, 130],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />
        ))}
      </g>
    );
  if (season === 'spring')
    return (
      <g>
        <path d="M150 40 q8 -8 16 0 q8 -8 16 0" stroke="#4a3b2f" strokeWidth="3" fill="none" strokeLinecap="round" />
        <g transform="translate(150 212)">
          <circle r="7" fill="#f5c02e" />
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={10 * Math.cos((a * Math.PI) / 180)} cy={10 * Math.sin((a * Math.PI) / 180)} r="6" fill="#ff8fb8" />
          ))}
        </g>
      </g>
    );
  return null;
}

function Scene({ season }: { season: Season }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={SKY[season]} />
      <path d="M0 222 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill={GROUND[season]} />
      <Weather season={season} />
      <rect x="52" y="120" width="16" height="106" rx="6" fill="#8a5a34" />
      <Crown season={season} />
      <g transform="translate(92 102) scale(0.56)">
        <Momo pose={season === 'summer' ? 'happy' : season === 'spring' ? 'smell' : season === 'autumn' ? 'wave' : 'hold'} asGroup />
        {season === 'winter' && (
          <g>
            <path d="M66 150 Q100 166 134 150 L134 164 Q100 180 66 164 Z" fill="#e8564a" />
            <rect x="112" y="160" width="14" height="40" rx="5" fill="#e8564a" />
            <path d="M60 64 Q100 20 140 64 Z" fill="#4f9be8" />
            <circle cx="100" cy="30" r="9" fill="#fff" />
          </g>
        )}
      </g>
    </g>
  );
}

/** Level 3 "The Four Seasons" scenes. */
export function SeasonPic({ id, className = '' }: { id: SeasonPicId; className?: string }) {
  const season = id.replace('season-', '') as Season;
  return (
    <svg viewBox="0 0 200 270" className={`momo season-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene season={season} />
    </svg>
  );
}
