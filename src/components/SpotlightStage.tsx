import { useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

interface SpotlightStageProps {
  children: ReactNode;
  className?: string;
  id?: string;
  tint?: 'blue' | 'gold' | 'dual';
}

export function SpotlightStage({
  children,
  className = '',
  id,
  tint = 'dual',
}: SpotlightStageProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const [pos, setPos] = useState({ x: 50, y: 35, active: false });

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const gradient =
    tint === 'gold'
      ? `radial-gradient(640px circle at ${pos.x}% ${pos.y}%, rgba(217,165,42,0.14), transparent 65%)`
      : tint === 'blue'
        ? `radial-gradient(680px circle at ${pos.x}% ${pos.y}%, rgba(50,169,255,0.16), transparent 65%)`
        : `radial-gradient(680px circle at ${pos.x}% ${pos.y}%, rgba(18,102,241,0.18), rgba(217,165,42,0.06) 40%, transparent 72%)`;

  return (
    <section
      id={id}
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
          style={{
            opacity: pos.active ? 1 : 0.35,
            background: gradient,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
