"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function FeaturedProject() {
  const [showAfter, setShowAfter] = useState(true);

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="relative overflow-hidden bg-charcoal-500 text-ivory"
    >
      <div aria-hidden className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-charcoal-600 to-transparent opacity-60" />

      <div className="container-site relative grid items-center gap-8 py-12 sm:gap-10 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3 text-ivory/70">
            <span className="block h-px w-10 bg-gold-300 sm:w-12" aria-hidden />
            Featured Project · Cherry Hill
          </p>

          <h2 id="featured-heading" className="balance mt-4 font-serif text-[28px] leading-[1.08] text-ivory sm:mt-5 sm:text-[40px] lg:text-[48px]">
            A dated 1990s home,
            <br />
            <span className="italic text-gold-200">turned into one open space.</span>
          </h2>

          <p className="mt-5 max-w-md font-sans text-[15px] leading-[1.7] text-ivory/80 sm:mt-6 sm:leading-[1.75]">
            We took down two walls, built a new central kitchen, and made the whole first floor feel like a single, light-filled room. Eleven weeks, from the first drawing to the last coat of paint.
          </p>

          <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-ivory/15 pt-5 sm:mt-8 sm:gap-6 sm:pt-6">
            <div>
              <dt className="font-sans text-[9px] uppercase tracking-eyebrow text-ivory/55 sm:text-[10px]">Scope</dt>
              <dd className="mt-1 font-serif text-[18px] text-ivory sm:text-[20px]">First Floor</dd>
            </div>
            <div>
              <dt className="font-sans text-[9px] uppercase tracking-eyebrow text-ivory/55 sm:text-[10px]">Timeline</dt>
              <dd className="mt-1 font-serif text-[18px] text-ivory sm:text-[20px]">11 weeks</dd>
            </div>
            <div>
              <dt className="font-sans text-[9px] uppercase tracking-eyebrow text-ivory/55 sm:text-[10px]">Year</dt>
              <dd className="mt-1 font-serif text-[18px] text-ivory sm:text-[20px]">2025</dd>
            </div>
          </dl>

          <figure className="mt-7 border-l-2 border-gold-300 pl-5 sm:mt-8">
            <blockquote className="font-serif text-[18px] italic leading-snug text-ivory sm:text-[20px]">
              &ldquo;Remarkably they showed up at 8 a.m. and worked every day with a team of dedicated and skilled workers for ten weeks until the job was complete. It turned out better than I could have imagined.&rdquo;
            </blockquote>
            <figcaption className="mt-4 font-sans text-[11px] uppercase tracking-eyebrow text-ivory/65">
              Merideth D. <span className="mx-2 text-gold-300" aria-hidden>·</span> Marlton, NJ
            </figcaption>
          </figure>

          <a
            href="/portfolio"
            className="mt-7 inline-flex items-center gap-3 border-b border-gold-300 pb-1 font-sans text-[12px] uppercase tracking-eyebrow text-ivory hover:text-gold-200 sm:mt-8"
          >
            View the full portfolio
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden>
              <path d="M1 5h13m0 0L10 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div className="relative lg:col-span-7">
          <div className="img-frame relative aspect-[5/4] w-full border-0 shadow-soft-lg">
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={showAfter ? "after" : "before"}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.06 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src={
                    showAfter
                      ? "/images/projects/before-after/cooke-kitchen-after.jpg"
                      : "/images/projects/before-after/cooke-kitchen-before.jpg"
                  }
                  alt={
                    showAfter
                      ? "The kitchen after, brighter cabinetry and an open central island"
                      : "The kitchen before the renovation, dated cabinetry and a closed-off layout"
                  }
                  fill
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <motion.span
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-0 h-full w-px origin-top bg-gold-300"
              initial={false}
              animate={{
                scaleY: showAfter ? 0 : 1,
                opacity: showAfter ? 0 : 0.6,
              }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />

            <motion.span
              key={showAfter ? "after-label" : "before-label"}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute left-4 top-4 inline-flex items-center gap-2 bg-charcoal-500/85 px-2.5 py-1 font-serif text-[12px] uppercase tracking-eyebrow text-ivory backdrop-blur-sm sm:left-5 sm:top-5 sm:px-3 sm:py-1.5 sm:text-[14px]"
            >
              <span className={`block h-1.5 w-1.5 rounded-full ${showAfter ? "bg-gold-300" : "bg-charcoal-200"}`} />
              {showAfter ? "After" : "Before"}
            </motion.span>
          </div>

          <div className="mt-4 flex items-center gap-2 sm:mt-5 lg:absolute lg:bottom-5 lg:right-5 lg:mt-0">
            <button
              type="button"
              onClick={() => setShowAfter(false)}
              aria-pressed={!showAfter}
              className={`px-4 py-2 font-sans text-[11px] uppercase tracking-eyebrow transition-colors ${
                !showAfter
                  ? "bg-ivory text-charcoal-500"
                  : "border border-ivory/40 text-ivory/80 hover:text-ivory"
              }`}
            >
              Before
            </button>
            <button
              type="button"
              onClick={() => setShowAfter(true)}
              aria-pressed={showAfter}
              className={`px-4 py-2 font-sans text-[11px] uppercase tracking-eyebrow transition-colors ${
                showAfter
                  ? "bg-gold-400 text-charcoal-500"
                  : "border border-ivory/40 text-ivory/80 hover:text-ivory"
              }`}
            >
              After
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProject;
