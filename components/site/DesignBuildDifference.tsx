"use client";

import { motion, useReducedMotion } from "motion/react";

const standardRow = [
  "Your designer hands you a render. The build is someone else's problem.",
  "You spend weekends in tile stores, slab yards and lighting showrooms.",
  "Plumbing, electrical, framing. Three contractors, three calendars, three excuses.",
  "Change orders show up after demolition, when changing course costs the most.",
];

const usRow = [
  "We design it, plan it and build it. One firm, one signature on the drawings.",
  "Materials are pulled from our in-house showroom and modeled in 3D before you commit.",
  "Our project manager runs every trade. You hear from one person, on a regular schedule.",
  "We work the budget and the build sequence together, so changes are caught at the table.",
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  show: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, damping: 22, stiffness: 130, mass: 0.7 },
  },
};

const itemVariantsRight = {
  hidden: { opacity: 0, x: 16 },
  show: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, damping: 22, stiffness: 130, mass: 0.7 },
  },
};

export function DesignBuildDifference() {
  const reduce = useReducedMotion();

  return (
    <section id="design-build" aria-labelledby="design-build-heading" className="container-site py-10 sm:py-16 lg:py-20">
      <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
        <header className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            <span className="gold-rule" aria-hidden />
            What Design-Build Means
          </p>
          <h2 id="design-build-heading" className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[40px] lg:text-[48px]">
            Most renovations are
            <br />
            <span className="italic text-charcoal-300">a relay race.</span>
            <br />
            Ours <span className="italic text-gold-400">isn&rsquo;t.</span>
          </h2>
          <p className="mt-5 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-6 sm:leading-[1.75]">
            A design-build firm is one company doing all of it. The design, the planning, the construction. Not a designer who hands you off to a contractor, then hopes the contractor reads the drawings the way they were drawn.
          </p>
          <p className="mt-4 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:leading-[1.75]">
            That is the short version. The long version is what happens when you live in your house during a renovation, and there is exactly one person who can answer every question.
          </p>
        </header>

        <div className="lg:col-span-7">
          <div className="grid gap-px bg-charcoal-100/60 sm:grid-cols-2">
            <motion.div
              className="bg-ivory p-6 sm:p-7"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-200">
                How most renovations go
              </p>
              <motion.ul
                className="mt-4 space-y-4 font-sans text-[14px] leading-[1.65] text-charcoal-300 sm:mt-5 sm:leading-[1.7]"
                variants={reduce ? undefined : containerVariants}
                initial={reduce ? false : "hidden"}
                whileInView={reduce ? undefined : "show"}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              >
                {standardRow.map((line, i) => (
                  <motion.li
                    key={i}
                    variants={reduce ? undefined : itemVariants}
                    className="flex gap-3"
                  >
                    <span className="mt-2 inline-block h-px w-3 shrink-0 bg-charcoal-200" aria-hidden />
                    <span>{line}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div
              className="relative bg-ivory-200/40 p-6 sm:p-7"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="absolute right-5 top-5 font-serif text-[11px] uppercase tracking-eyebrow text-gold-400 sm:right-6 sm:top-6 sm:text-[12px]">
                Our Way
              </span>
              <p className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-500">
                How we run yours
              </p>
              <motion.ul
                className="mt-4 space-y-4 font-sans text-[14px] leading-[1.65] text-charcoal-500 sm:mt-5 sm:leading-[1.7]"
                variants={reduce ? undefined : containerVariants}
                initial={reduce ? false : "hidden"}
                whileInView={reduce ? undefined : "show"}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              >
                {usRow.map((line, i) => (
                  <motion.li
                    key={i}
                    variants={reduce ? undefined : itemVariantsRight}
                    className="flex gap-3"
                  >
                    <span className="mt-2 inline-block h-px w-3 shrink-0 bg-gold-400" aria-hidden />
                    <span>{line}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>

          <motion.p
            className="mt-6 max-w-2xl font-sans text-[14px] italic leading-[1.7] text-charcoal-300 sm:mt-7"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            &ldquo;This isn&rsquo;t a construction company. It is a design-build company. When people call, they don&rsquo;t always know the difference. So we explain it, and then they decide they want to take that path.&rdquo;
            <span className="mt-3 block not-italic font-sans text-[11px] uppercase tracking-eyebrow text-charcoal-200">
              Yafit Sananes, Co-owner
            </span>
          </motion.p>
        </div>
      </div>
    </section>
  );
}

export default DesignBuildDifference;
