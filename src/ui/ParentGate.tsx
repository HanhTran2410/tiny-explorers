import { useRef, useState } from 'react';

const HOLD_MS = 3000;

/** Opens the parent area only after a 3-second hold, which young children rarely do by accident. */
export function ParentGate({ onOpen }: { onOpen: () => void }) {
  const [holding, setHolding] = useState(false);
  const timer = useRef(0);
  const start = () => {
    setHolding(true);
    timer.current = window.setTimeout(() => {
      setHolding(false);
      onOpen();
    }, HOLD_MS);
  };
  const stop = () => {
    window.clearTimeout(timer.current);
    setHolding(false);
  };
  return (
    <button
      className={`round-btn parent-gate${holding ? ' holding' : ''}`}
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      aria-label="Parents: hold for 3 seconds"
    >
      <svg viewBox="0 0 40 40" className="ring">
        <circle cx="20" cy="20" r="17" />
      </svg>
      <span>🔒</span>
    </button>
  );
}
