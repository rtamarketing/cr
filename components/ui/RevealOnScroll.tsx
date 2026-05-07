"use client";

import { useEffect } from "react";

const SELECTORS = "[data-reveal], [data-clip-reveal], [data-rise]";

export function RevealOnScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTORS));

    if (reduce) {
      elements.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((el) => obs.observe(el));

    const refresh = () => {
      const fresh = Array.from(document.querySelectorAll<HTMLElement>(SELECTORS));
      fresh.forEach((el) => {
        if (!el.classList.contains("in-view")) obs.observe(el);
      });
    };
    const id = window.setInterval(refresh, 1500);

    return () => {
      obs.disconnect();
      window.clearInterval(id);
    };
  }, []);

  return null;
}

export default RevealOnScroll;
