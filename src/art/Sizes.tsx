import type { SizePicId } from '../content';

// Level 2 "Long and Short": pencils of three lengths and towers of 1 to 5 blocks, in the 200 x 270 box.
// Pencils all start at the same left edge and towers stand on the same floor, so lengths compare at a glance.
const BLOCK_COLORS = ['#e8564a', '#f5c02e', '#4f9be8', '#5cbf6e', '#ff8fb8'];
const PENCIL_LEN = { 1: 76, 2: 128, 3: 182 } as const;

function Pencil({ len }: { len: number }) {
  const x0 = 9;
  const y = 112;
  const h = 46;
  const tip = 38;
  const body = len - tip - 22;
  const xb = x0 + 22;
  return (
    <g>
      <rect x={x0} y={y} width="14" height={h} rx="6" fill="#ff8fb8" />
      <rect x={x0 + 14} y={y} width="8" height={h} fill="#c9d3de" />
      <rect x={xb} y={y} width={body} height={h} fill="#f5c02e" />
      <rect x={xb} y={y + 15} width={body} height="16" fill="#f7d23e" />
      <path d={`M${xb + body} ${y} L${xb + body + tip} ${y + h / 2} L${xb + body} ${y + h} Z`} fill="#f1d3a8" />
      <path d={`M${xb + body + tip * 0.6} ${y + h * 0.2} L${xb + body + tip} ${y + h / 2} L${xb + body + tip * 0.6} ${y + h * 0.8} Z`} fill="#3a2418" />
    </g>
  );
}

function Tower({ n }: { n: number }) {
  return (
    <g>
      <rect x="20" y="250" width="160" height="8" rx="4" fill="#c9a26b" />
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <rect x="66" y={208 - i * 42} width="68" height="42" rx="6" fill={BLOCK_COLORS[i % BLOCK_COLORS.length]} stroke="#fff" strokeWidth="3" />
          <circle cx="100" cy={229 - i * 42} r="7" fill="#fff" opacity="0.5" />
        </g>
      ))}
    </g>
  );
}

export function SizePic({ id, className = '' }: { id: SizePicId; className?: string }) {
  const [kind, num] = id.split('-');
  const n = Number(num);
  return (
    <svg viewBox="0 0 200 270" className={`momo size-pic size-${id} ${className}`} role="img" aria-label={id}>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={kind === 'pencil' ? '#eef5ff' : '#fff4e6'} />
      {kind === 'pencil' ? <Pencil len={PENCIL_LEN[n as 1 | 2 | 3]} /> : <Tower n={n} />}
    </svg>
  );
}
