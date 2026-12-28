import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    let mx = -120;
    let my = -120;
    let rx = -120;
    let ry = -120;
    let hovering = false;
    let label = '';
    let visible = false;
    let raf = 0;

    const inspect = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        hovering = false;
        label = '';
        return;
      }
      const labeledEl = target.closest('[data-cursor]');
      label = labeledEl?.getAttribute('data-cursor') || '';
      hovering = Boolean(
        labeledEl ||
          target.closest('a, button, [role="button"], input, textarea, select, label'),
      );
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      visible = true;
      inspect(e.target);
    };

    const onLeave = () => {
      visible = false;
    };

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;

      const hasLabel = Boolean(label);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0) scale(${
          hasLabel ? 0 : hovering ? 1.7 : 1
        })`;
        dotRef.current.style.opacity = visible ? '1' : '0';
      }

      if (ringRef.current) {
        const size = hasLabel ? 78 : hovering ? 50 : 34;
        const offset = size / 2;
        ringRef.current.style.width = `${size}px`;
        ringRef.current.style.height = `${size}px`;
        ringRef.current.style.transform = `translate3d(${rx - offset}px, ${ry - offset}px, 0)`;
        ringRef.current.style.opacity = visible ? '1' : '0';
        ringRef.current.style.borderColor = hasLabel
          ? '#D9A52A'
          : hovering
            ? '#32A9FF'
            : 'rgba(50,169,255,0.58)';
        ringRef.current.style.backgroundColor = hasLabel
          ? 'rgba(5,7,13,0.78)'
          : hovering
            ? 'rgba(18,102,241,0.1)'
            : 'transparent';
      }

      if (labelRef.current) {
        labelRef.current.textContent = label;
        labelRef.current.style.opacity = hasLabel ? '1' : '0';
      }

      raf = requestAnimationFrame(loop);
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] hidden lg:block">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-[2px] transition-[width,height,border-color,background-color,opacity] duration-200 will-change-transform"
        style={{ width: 34, height: 34, opacity: 0 }}
      >
        <span
          ref={labelRef}
          className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#D9A52A] uppercase transition-opacity duration-150"
          style={{ opacity: 0 }}
        />
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#D9A52A] shadow-[0_0_8px_rgba(217,165,42,0.85)] transition-[transform,opacity] duration-150 will-change-transform"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
