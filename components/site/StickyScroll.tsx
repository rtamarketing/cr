"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type StickyChapter = {
  n: string;
  pillar?: string;
  title: string;
  body: string;
  image: string;
};

type StickyScrollProps = {
  eyebrow?: string;
  heading: ReactNode;
  description?: string;
  chapters: StickyChapter[];
  variant?: "dark" | "ivory";
};

/**
 * Scroll-driven pin/scrub showcase.
 *
 * Left column: long stacking text articles, each ~80vh tall.
 * Right column: an image stack that pins to the viewport while the user scrolls
 * the left column. The active image cross-fades + scales as the user reaches
 * each article's vertical center.
 *
 * Mobile fallback: the right column's sticky behaviour is disabled; the image
 * stack inlines after each article so every chapter still has its image, just
 * without the pinned animation.
 */
export function StickyScroll({
  eyebrow,
  heading,
  description,
  chapters,
  variant = "dark",
}: StickyScrollProps) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const isDark = variant === "dark";

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const idx = Number((visible.target as HTMLElement).dataset.idx);
          if (!Number.isNaN(idx)) setActive(idx);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.05, 0.4, 0.7] }
    );
    refs.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      aria-label={typeof heading === "string" ? heading : "Showcase"}
      className={`relative ${
        isDark ? "bg-charcoal-500 text-ivory" : "bg-ivory text-charcoal-500"
      }`}
    >
      <div className="container-site pt-12 sm:pt-20 lg:pt-24">
        <div className="max-w-3xl" data-reveal>
          {eyebrow && (
            <p
              className={`eyebrow flex items-center gap-3 ${
                isDark ? "text-ivory/70" : "text-charcoal-300"
              }`}
            >
              <span
                className={`block h-px w-12 ${
                  isDark ? "bg-gold-300" : "bg-gold-400"
                }`}
                aria-hidden
              />
              {eyebrow}
            </p>
          )}
          <h2
            className={`balance mt-4 font-serif text-[28px] leading-[1.08] sm:mt-5 sm:text-[40px] lg:text-[48px] ${
              isDark ? "text-ivory" : "text-charcoal-500"
            }`}
          >
            {heading}
          </h2>
          {description && (
            <p
              className={`mt-5 max-w-2xl font-sans text-[15px] leading-[1.7] sm:mt-6 sm:text-[16px] ${
                isDark ? "text-ivory/75" : "text-charcoal-300"
              }`}
            >
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="container-site mt-10 grid gap-10 pb-12 sm:mt-14 sm:pb-20 lg:grid-cols-2 lg:gap-12 lg:pb-24">
        {/* LEFT: scrolling chapter text */}
        <div>
          {chapters.map((c, i) => (
            <article
              key={c.n}
              data-idx={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={`flex min-h-[70vh] flex-col justify-center border-b py-10 last:border-b-0 sm:py-14 lg:min-h-[80vh] ${
                isDark ? "border-ivory/10" : "border-charcoal-100/70"
              }`}
            >
              <p
                className={`font-serif text-[60px] leading-none sm:text-[80px] ${
                  isDark ? "text-gold-300/70" : "text-gold-400/80"
                }`}
              >
                {c.n}
              </p>
              {c.pillar && (
                <p
                  className={`mt-3 font-sans text-[10px] uppercase tracking-eyebrow sm:text-[11px] ${
                    isDark ? "text-gold-200" : "text-gold-500"
                  }`}
                >
                  {c.pillar}
                </p>
              )}
              <h3
                className={`balance mt-3 font-serif text-[28px] leading-[1.1] sm:mt-4 sm:text-[36px] lg:text-[44px] ${
                  isDark ? "text-ivory" : "text-charcoal-500"
                }`}
              >
                {c.title}
              </h3>
              <p
                className={`mt-5 max-w-md font-sans text-[15px] leading-[1.8] sm:mt-6 sm:text-[16px] sm:leading-[1.85] ${
                  isDark ? "text-ivory/80" : "text-charcoal-300"
                }`}
              >
                {c.body}
              </p>

              {/* Mobile inline image (sticky disabled on small screens) */}
              <div
                className={`img-frame relative mt-7 aspect-[5/4] w-full lg:hidden ${
                  isDark ? "border-ivory/10" : "border-charcoal-100/60"
                }`}
              >
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </article>
          ))}
        </div>

        {/* RIGHT: sticky image stack (desktop only) */}
        <div className="relative hidden lg:block">
          <div className="sticky top-[12vh] h-[76vh]">
            <div
              className={`relative h-full w-full overflow-hidden border shadow-soft-lg ${
                isDark ? "border-ivory/10" : "border-charcoal-100/60"
              }`}
            >
              {chapters.map((c, i) => (
                <Image
                  key={c.n}
                  src={c.image}
                  alt=""
                  fill
                  sizes="50vw"
                  priority={i === 0}
                  className={`object-cover transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    i === active
                      ? "scale-100 opacity-100"
                      : "scale-105 opacity-0"
                  }`}
                />
              ))}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-500/45 via-transparent to-charcoal-500/15"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8">
                <div>
                  <p className="font-serif text-[12px] uppercase tracking-eyebrow text-ivory/80 sm:text-[14px]">
                    {chapters[active].n}
                    {chapters[active].pillar
                      ? ` · ${chapters[active].pillar}`
                      : ""}
                  </p>
                  <p className="mt-1 font-serif text-[22px] text-ivory sm:text-[26px]">
                    {chapters[active].title}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  {chapters.map((_, i) => (
                    <span
                      key={i}
                      className={`h-px transition-all duration-500 ${
                        i === active
                          ? "w-10 bg-gold-300"
                          : "w-5 bg-ivory/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StickyScroll;
