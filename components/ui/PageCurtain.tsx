"use client";

import { useEffect, useState } from "react";

export function PageCurtain() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(true);
      return;
    }
    const t = window.setTimeout(() => setOpen(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <div
        aria-hidden
        className={`pointer-events-none fixed inset-0 z-[60] bg-charcoal-500 transition-transform duration-[1100ms] ease-[cubic-bezier(0.7,0,0.3,1)] ${
          open ? "-translate-y-full" : "translate-y-0"
        }`}
      />
      <div
        aria-hidden
        className={`pointer-events-none fixed inset-0 z-[59] flex items-center justify-center transition-opacity duration-700 ${
          open ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #1f1b16 0%, #15120e 60%, #0c0a08 100%)",
        }}
      >
        <span className="font-serif text-[28px] italic text-gold-300 sm:text-[36px] lg:text-[48px]">
          Creative <span className="text-ivory">Remodeling</span>
        </span>
      </div>
    </>
  );
}

export default PageCurtain;
