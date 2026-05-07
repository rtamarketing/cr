"use client";

import { useEffect, useRef, type ReactNode } from "react";

type WordRevealProps = {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  staggerMs?: number;
  highlightWords?: string[];
};

export function WordReveal({
  children,
  as: Tag = "h1",
  className = "",
  staggerMs = 60,
  highlightWords = [],
}: WordRevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.querySelectorAll<HTMLElement>("[data-word]").forEach((w) => {
        w.style.opacity = "1";
        w.style.transform = "none";
      });
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const words = entry.target.querySelectorAll<HTMLElement>("[data-word]");
            words.forEach((w, i) => {
              w.style.transitionDelay = `${i * staggerMs}ms`;
              w.style.opacity = "1";
              w.style.transform = "none";
            });
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [staggerMs, children]);

  const words = children.split(" ");

  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      className={className}
    >
      {words.map((word, i) => {
        const stripped = word.replace(/[.,!?]/g, "");
        const isHighlight = highlightWords.includes(stripped);
        return (
          <span key={i} className="inline-block overflow-hidden align-baseline">
            <span
              data-word
              className={`inline-block opacity-0 transition-[opacity,transform] duration-700 ease-out ${
                isHighlight ? "italic text-gold-400" : ""
              }`}
              style={{ transform: "translateY(110%)" }}
            >
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}

export default WordReveal;
