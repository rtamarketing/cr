"use client";

import { useEffect, useRef } from "react";

export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    let raf = 0;
    let tx = -200;
    let ty = -200;
    let cx = -200;
    let cy = -200;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      const node = ref.current;
      if (node) {
        node.style.transform = `translate3d(${cx - 220}px, ${cy - 220}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[440px] w-[440px] rounded-full opacity-50 mix-blend-multiply blur-3xl lg:block"
      style={{
        transform: "translate3d(-200px, -200px, 0)",
        background:
          "radial-gradient(circle, rgba(166,123,42,0.18) 0%, rgba(166,123,42,0.08) 35%, transparent 70%)",
      }}
      ref={ref}
    />
  );
}

export default CursorSpotlight;
