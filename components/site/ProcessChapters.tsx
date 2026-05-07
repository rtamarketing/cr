"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type Chapter = {
  n: string;
  title: string;
  duration: string;
  body: string;
  bullets: string[];
  image: string;
};

export function ProcessChapters({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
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
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.4, 0.7] }
    );
    refs.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="container-site py-10 sm:py-16 lg:py-20">
      {/* Mobile chapter rail (horizontal scroll) */}
      <div className="lg:hidden">
        <p className="eyebrow flex items-center gap-3">
          <span className="gold-rule" aria-hidden />
          Chapters
        </p>
        <ol className="mt-5 -mx-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 pb-2">
          {chapters.map((c, i) => {
            const isActive = i === active;
            return (
              <li key={c.n} className="snap-start">
                <a
                  href={`#chapter-${c.n}`}
                  className={`flex min-w-[140px] flex-col gap-1 border-l-2 py-2 pl-3 transition-colors ${
                    isActive ? "border-gold-400 bg-ivory-200/40" : "border-charcoal-100/60"
                  }`}
                >
                  <span className={`font-serif text-[20px] leading-none ${isActive ? "text-gold-400" : "text-charcoal-200"}`}>
                    {c.n}.
                  </span>
                  <span className={`font-serif text-[16px] leading-tight ${isActive ? "text-charcoal-500" : "text-charcoal-300"}`}>
                    {c.title}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-6 grid gap-10 lg:mt-0 lg:grid-cols-12 lg:gap-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              Chapters
            </p>
            <ol className="mt-6 space-y-1">
              {chapters.map((c, i) => {
                const isActive = i === active;
                return (
                  <li key={c.n}>
                    <a
                      href={`#chapter-${c.n}`}
                      className={`group flex items-baseline gap-4 border-l-2 py-3 pl-4 transition-colors ${
                        isActive
                          ? "border-gold-400 bg-ivory-200/30"
                          : "border-charcoal-100/60 hover:border-gold-400/50"
                      }`}
                    >
                      <span
                        className={`font-serif text-[20px] leading-none transition-colors ${
                          isActive ? "text-gold-400" : "text-charcoal-200"
                        }`}
                      >
                        {c.n}.
                      </span>
                      <span className="flex flex-col">
                        <span
                          className={`font-serif text-[18px] leading-tight transition-colors ${
                            isActive ? "text-charcoal-500" : "text-charcoal-300"
                          }`}
                        >
                          {c.title}
                        </span>
                        <span className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-200">
                          {c.duration}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        </aside>

        <div className="space-y-12 sm:space-y-16 lg:col-span-9 lg:space-y-20">
          {chapters.map((c, i) => (
            <article
              key={c.n}
              id={`chapter-${c.n}`}
              data-idx={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="grid scroll-mt-32 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12"
            >
              <motion.div
                initial={reduce ? false : { opacity: 0, x: -28 }}
                whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ type: "spring", damping: 22, stiffness: 110, mass: 0.7 }}
              >
                <p className="eyebrow flex items-center gap-3">
                  <span className="gold-rule" aria-hidden />
                  Chapter {c.n}
                </p>
                <h2 className="balance mt-4 font-serif text-[28px] leading-[1.08] sm:mt-5 sm:text-[36px] lg:text-[44px]">
                  <span className="text-gold-400/80">{c.n}.</span> {c.title}
                </h2>
                <p className="mt-3 font-sans text-[11px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[12px]">
                  {c.duration}
                </p>
                <p className="mt-6 font-sans text-[15px] leading-[1.8] text-charcoal-300 sm:mt-7 sm:text-[16px] sm:leading-[1.85]">
                  {c.body}
                </p>
                <motion.ul
                  className="mt-6 space-y-3 font-sans text-[14px] leading-[1.65] text-charcoal-500 sm:mt-7"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  variants={reduce ? undefined : { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
                >
                  {c.bullets.map((b, j) => (
                    <motion.li
                      key={j}
                      variants={reduce ? undefined : { hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { type: "spring", damping: 22, stiffness: 130 } } }}
                      className="flex items-start gap-3"
                    >
                      <span className="mt-2 inline-block h-px w-3 shrink-0 bg-gold-400" aria-hidden />
                      <span>{b}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>

              <motion.div
                initial={reduce ? false : { opacity: 0, x: 28, scale: 0.96 }}
                whileInView={reduce ? undefined : { opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ type: "spring", damping: 22, stiffness: 110, mass: 0.7, delay: 0.1 }}
              >
                <div className="img-frame relative aspect-[5/4] w-full">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 bg-charcoal-500/85 px-2.5 py-1 font-sans text-[9px] uppercase tracking-eyebrow text-ivory sm:left-5 sm:top-5 sm:px-3 sm:py-1.5 sm:text-[10px]">
                    <span className="block h-1.5 w-1.5 rounded-full bg-gold-300" />
                    Step {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </motion.div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProcessChapters;
