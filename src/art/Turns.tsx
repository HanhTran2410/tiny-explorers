import type { TurnPicId } from '../content';
import { PipShape } from './Bedroom';
import { Momo } from './Momo';
import { Grass, Sky, Slide, SoccerBall } from './Playground';

// "Let's Take Turns": asking to play, waiting for a turn on the slide, and Momo's turn. Scenes are 200 x 270.
function Scene({ id }: { id: TurnPicId }) {
  switch (id) {
    case 'ask-play':
      return (
        <g>
          <Sky />
          <Grass />
          <g transform="translate(-16 70) scale(0.68)">
            <Momo pose="wave" asGroup />
          </g>
          <SoccerBall cx={150} cy={228} r={24} />
          <g transform="translate(196 70) scale(-0.56 0.56)">
            <PipShape />
          </g>
          <text x="112" y="58" fontSize="26" fontWeight="800" fill="#e8564a">?</text>
        </g>
      );
    case 'wait-turn':
      return (
        <g>
          <Sky />
          <Slide />
          <g transform="translate(40 30) scale(0.5)">
            <PipShape />
          </g>
          <g transform="translate(-22 150) scale(0.42)">
            <Momo pose="wave" asGroup />
          </g>
        </g>
      );
    case 'my-turn':
      return (
        <g>
          <Sky />
          <Slide />
          <g transform="translate(84 86) scale(0.42)">
            <Momo pose="jump" asGroup />
          </g>
          <g transform="translate(-2 196) scale(0.46)">
            <PipShape />
          </g>
        </g>
      );
  }
}

/** Level 2 "Let's Take Turns" scenes. */
export function TurnPic({ id, className = '' }: { id: TurnPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo turn-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
