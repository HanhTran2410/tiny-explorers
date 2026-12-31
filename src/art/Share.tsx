import type { SharePicId, ShareThing } from '../content';
import { PipShape } from './Bedroom';
import { Momo } from './Momo';

// "Can I Have the Red Crayon?": Momo and Pip share crayons at school. Scenes are 200 x 270.
const CRAYON: Record<string, string> = { red: '#e8564a', yellow: '#f5c02e', blue: '#4f9be8', green: '#5cbf6e', purple: '#a679d8', orange: '#f59a2e' };

/** One crayon pointing up, in a 100 x 100 box. */
function CrayonShape({ color }: { color: string }) {
  return (
    <g>
      <rect x="32" y="34" width="36" height="58" rx="5" fill={color} />
      <path d="M32 34 L50 6 L68 34 Z" fill={color} />
      <rect x="32" y="50" width="36" height="22" fill="#fff" opacity="0.4" />
      <path d="M32 34 L50 6 L68 34" fill="none" stroke="#000" strokeOpacity="0.15" strokeWidth="2" />
    </g>
  );
}

const THING_COLOR: Record<ShareThing, string> = { 'crayon-red': CRAYON.red, 'crayon-yellow': CRAYON.yellow, 'crayon-blue': CRAYON.blue };

/** A crayon card for a pattern or a sentence card. */
export function ShareIcon({ kind }: { kind: ShareThing }) {
  return (
    <svg viewBox="0 0 100 100" className="thing-icon" aria-label={kind}>
      <CrayonShape color={THING_COLOR[kind]} />
    </svg>
  );
}

const COUNT_COLORS = [CRAYON.red, CRAYON.yellow, CRAYON.blue, CRAYON.green, CRAYON.purple, CRAYON.orange];

/** For counting: crayons in turn of colour. */
export function CrayonIcon({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 100 100" aria-label="crayon">
      <CrayonShape color={COUNT_COLORS[n % COUNT_COLORS.length]} />
    </svg>
  );
}

function Wall({ color }: { color: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={color} />
      <path d="M0 230 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
    </g>
  );
}

/** Pip facing left (towards Momo), feet at (x, y). */
function PipLeft({ x, y, k = 0.6 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x + 60 * k} ${y - 108 * k}) scale(${-k} ${k})`}>
      <PipShape />
    </g>
  );
}

function Crayon({ x, y, rot, color, k = 0.5 }: { x: number; y: number; rot: number; color: string; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k}) translate(-50 -50)`}>
      <CrayonShape color={color} />
    </g>
  );
}

function Table({ x, w, top }: { x: number; w: number; top: number }) {
  return (
    <g>
      <rect x={x} y={top} width={w} height="10" rx="4" fill="#c98b55" />
      <rect x={x + 8} y={top + 10} width="8" height={252 - top} fill="#a86f40" />
      <rect x={x + w - 16} y={top + 10} width="8" height={252 - top} fill="#a86f40" />
    </g>
  );
}

function Sun({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g stroke="#f5c02e" strokeWidth={r / 4} strokeLinecap="round">
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <line key={i} x1={x + r * 1.3 * Math.cos(a)} y1={y + r * 1.3 * Math.sin(a)} x2={x + r * 1.75 * Math.cos(a)} y2={y + r * 1.75 * Math.sin(a)} />;
      })}
      <circle cx={x} cy={y} r={r} fill="#f7c63b" stroke="none" />
    </g>
  );
}

function Scene({ id }: { id: SharePicId }) {
  switch (id) {
    case 'give-crayon':
      return (
        <g>
          <Wall color="#eaf3ff" />
          <Table x={112} w={84} top={190} />
          <g transform="translate(-22 52) scale(0.76)">
            <Momo pose="hold" asGroup />
          </g>
          <Crayon x={124} y={126} rot={70} color={CRAYON.red} k={0.55} />
          <PipLeft x={150} y={190} />
        </g>
      );
    case 'say-thanks':
      return (
        <g>
          <Wall color="#fff0f3" />
          <Table x={112} w={84} top={190} />
          <g transform="translate(-22 52) scale(0.76)">
            <Momo pose="happy" asGroup />
          </g>
          <PipLeft x={150} y={190} />
          <Crayon x={176} y={178} rot={90} color={CRAYON.red} k={0.4} />
          <rect x="124" y="62" width="52" height="58" rx="4" fill="#fff" stroke="#e4d8c8" strokeWidth="2" />
          <circle cx="150" cy="64" r="3.5" fill="#4f9be8" />
          <path d="M150 82 C150 70 132 70 132 84 C132 96 150 104 150 110 C150 104 168 96 168 84 C168 70 150 70 150 82 Z" fill="#e8564a" />
        </g>
      );
    case 'draw-sun':
      return (
        <g>
          <Wall color="#f2f7e6" />
          <g transform="translate(20 34) scale(0.8)">
            <Momo pose="stand" asGroup />
          </g>
          <rect x="6" y="196" width="188" height="12" rx="4" fill="#c98b55" />
          <rect x="14" y="208" width="172" height="44" fill="#a86f40" />
          <path d="M44 200 L58 160 H150 L162 200 Z" fill="#fff" stroke="#e4d8c8" strokeWidth="2" />
          <Sun x={104} y={180} r={9} />
          <Crayon x={150} y={172} rot={30} color={CRAYON.yellow} k={0.42} />
        </g>
      );
    case 'pictures-wall':
      return (
        <g>
          <Wall color="#fff6dc" />
          <rect x="16" y="24" width="76" height="64" rx="4" fill="#fff" stroke="#e4d8c8" strokeWidth="2" />
          <Sun x={54} y={56} r={12} />
          <rect x="108" y="24" width="76" height="64" rx="4" fill="#fff" stroke="#e4d8c8" strokeWidth="2" />
          <path d="M146 54 C146 44 130 44 130 56 C130 66 146 74 146 80 C146 74 162 66 162 56 C162 44 146 44 146 54 Z" fill="#e8564a" />
          <circle cx="54" cy="28" r="4" fill="#4f9be8" />
          <circle cx="146" cy="28" r="4" fill="#5cbf6e" />
          <g transform="translate(-12 82) scale(0.66)">
            <Momo pose="happy" asGroup />
          </g>
          <PipLeft x={146} y={252} k={0.55} />
        </g>
      );
  }
}

/** One "Can I Have the Red Crayon?" picture by id. */
export function SharePic({ id, className = '' }: { id: SharePicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo share-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
