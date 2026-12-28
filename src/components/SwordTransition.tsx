import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

export function SwordTransition() {
  const { pathname } = useLocation();
  const prevPath = useRef(pathname);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    setActive(true);
    const timer = window.setTimeout(() => setActive(false), 520);
    return () => clearTimeout(timer);
  }, [pathname]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="sword-slash-overlay pointer-events-none fixed inset-0 z-[65] overflow-hidden"
    >
      <div className="sword-slash-band absolute inset-y-0 -left-1/3 w-[160%]" />
      <div className="sword-slash-edge absolute inset-y-0 -left-1/3 w-[160%]" />
    </div>
  );
}
