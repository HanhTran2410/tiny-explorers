import type { ToyPicId } from '../content';
import { Toy } from './Bedroom';
import { Momo } from './Momo';

// "I Play with My Toys": Momo hugging, reading and pushing a toy, in a playroom.
// Momo is drawn at 0.8 from (20, 54), so the "clap" hands meet at about (100, 195).

function Playroom() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fdeedd" />
      <path d="M0 214 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
      <path d="M0 214 H200" stroke="#d6b28a" strokeWidth="3" />
      <g fill="#f5c02e" opacity="0.5">
        <circle cx="26" cy="30" r="5" />
        <circle cx="176" cy="44" r="4" />
        <circle cx="160" cy="20" r="3" />
      </g>
    </g>
  );
}

function HugTeddy() {
  return (
    <g>
      <Playroom />
      <g transform="translate(20 54) scale(0.8)">
        <Momo pose="clap" asGroup />
      </g>
      <Toy kind="teddy" x={100} y={236} k={1.15} />
      <g fill="#ff6f91">
        <path d="M150 92 C142 84 132 92 140 100 L150 110 L160 100 C168 92 158 84 150 92 Z" />
        <path d="M168 66 C163 61 157 66 162 71 L168 77 L174 71 C179 66 173 61 168 66 Z" />
      </g>
    </g>
  );
}

function ReadBook() {
  return (
    <g>
      <Playroom />
      <g transform="translate(20 54) scale(0.8)">
        <Momo pose="clap" asGroup />
      </g>
      {/* an open book held at the hands */}
      <g transform="translate(100 196)">
        <path d="M0 -26 Q-22 -34 -46 -28 L-46 16 Q-22 10 0 18 Z" fill="#fff" stroke="#4f9be8" strokeWidth="3" strokeLinejoin="round" />
        <path d="M0 -26 Q22 -34 46 -28 L46 16 Q22 10 0 18 Z" fill="#fff" stroke="#4f9be8" strokeWidth="3" strokeLinejoin="round" />
        <g stroke="#b8c0c9" strokeWidth="2.5" strokeLinecap="round">
          <path d="M-38 -16 Q-22 -20 -8 -15 M-38 -6 Q-22 -10 -8 -5 M-38 4 Q-22 0 -8 5" />
          <path d="M8 -15 Q22 -20 38 -16 M8 -5 Q22 -10 38 -6" />
        </g>
        <circle cx="24" cy="6" r="5" fill="#f5c02e" />
      </g>
    </g>
  );
}

function PushCar() {
  return (
    <g>
      <Playroom />
      <g transform="translate(-6 70) scale(0.7)">
        <Momo pose="stand" asGroup />
      </g>
      <Toy kind="car" x={134} y={250} k={1.2} />
    </g>
  );
}

/** One "I Play with My Toys" picture by id. */
export function ToyPic({ id, className = '' }: { id: ToyPicId; className?: string }) {
  const body = { 'hug-teddy': <HugTeddy />, 'read-book': <ReadBook />, 'push-car': <PushCar /> }[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo toy-pic ${id} ${className}`} role="img" aria-label={id}>
      {body}
    </svg>
  );
}
