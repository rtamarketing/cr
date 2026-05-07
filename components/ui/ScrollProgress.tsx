"use client";

import { useEffect, useRef } from "react";

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let raf = 0;
    const tick = () => {
      const node = ref.current;
      if (!node) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      node.style.transform = `scaleX(${pct.toFixed(4)})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-50 h-[2px] w-full origin-left"
      style={{ transform: "scaleX(0)" }}
      ref={ref}
    >
      <div className="h-full w-full bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400" />
    </div>
  );
}

export default ScrollProgress;
