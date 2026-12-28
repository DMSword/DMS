import { useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TiltFrameProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glint?: boolean;
}

export function TiltFrame({
  children,
  className = '',
  maxTilt = 6,
  glint = true,
}: TiltFrameProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setStyle({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setStyle({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative [perspective:1200px] ${className}`}
    >
      <div
        className="relative h-full w-full transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform: prefersReduced
            ? undefined
            : `rotateX(${style.rx}deg) rotateY(${style.ry}deg) scale(${style.active ? 1.012 : 1})`,
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
        {glint && !prefersReduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: style.active ? 1 : 0,
              background: `radial-gradient(480px circle at ${style.gx}% ${style.gy}%, rgba(50,169,255,0.22), rgba(217,165,42,0.08) 38%, transparent 72%)`,
              mixBlendMode: 'screen',
            }}
          />
        )}
      </div>
    </div>
  );
}
