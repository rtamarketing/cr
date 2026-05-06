"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** translate distance, defaults to 14px */
  y?: number;
  as?: "div" | "section" | "article" | "header" | "footer" | "aside";
};

/**
 * Progressive-enhancement scroll reveal.
 * Server / no-JS: content is immediately visible.
 * After hydration: content fades + translates in when scrolled into view (or
 * immediately, if already in view at mount).
 */
export function Reveal({ children, className = "", delay = 0, y = 14, as = "div" }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    setHydrated(true);
    const node = ref.current;
    if (!node) return;
    if (typeof window === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    // Already in viewport at mount: fade in next frame.
    const rect = node.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.95 && rect.bottom > 0;
    if (inView) {
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            obs.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  // Before hydration: content is fully visible (no transform / opacity).
  // After hydration: content starts hidden, transitions to shown.
  const style: React.CSSProperties = !hydrated
    ? {}
    : {
        transform: shown ? "none" : `translate3d(0, ${y}px, 0)`,
        opacity: shown ? 1 : 0,
        transition: `opacity 800ms cubic-bezier(0.2, 0.65, 0.2, 1) ${delay}ms, transform 900ms cubic-bezier(0.2, 0.65, 0.2, 1) ${delay}ms`,
        willChange: shown ? "auto" : "transform, opacity",
      };

  if (as === "section")
    return (
      <section ref={ref as React.RefObject<HTMLElement>} className={className} style={style}>
        {children}
      </section>
    );
  if (as === "article")
    return (
      <article ref={ref as React.RefObject<HTMLElement>} className={className} style={style}>
        {children}
      </article>
    );
  if (as === "header")
    return (
      <header ref={ref as React.RefObject<HTMLElement>} className={className} style={style}>
        {children}
      </header>
    );
  if (as === "footer")
    return (
      <footer ref={ref as React.RefObject<HTMLElement>} className={className} style={style}>
        {children}
      </footer>
    );
  if (as === "aside")
    return (
      <aside ref={ref as React.RefObject<HTMLElement>} className={className} style={style}>
        {children}
      </aside>
    );

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

export default Reveal;
