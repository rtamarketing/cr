"use client";

import { motion, useReducedMotion } from "motion/react";

const STROKE = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/**
 * Six unique selling points sourced from the client survey, condensed so the
 * grid renders symmetrically (3x2 desktop, 2x3 tablet, 1 col mobile).
 * "Concept to completion" is folded into "One stop shop, A to Z" since they
 * communicate the same end-to-end ownership.
 */
const usps = [
  {
    title: "Three generations of craft",
    body: "A family of builders. Joe is the third generation in his family to do this work, with two decades of his own time on the tools.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7" {...STROKE}>
        <path d="M24 5l5 9 10 1.5-7 7 1.5 10L24 27l-9.5 5.5L16 22.5l-7-7L19 14z" />
      </svg>
    ),
  },
  {
    title: "One stop shop, A to Z",
    body: "Design, materials, permits, demolition, framing, finish carpentry. Every step lives under one roof. One contract. One team. Concept to completion.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7" {...STROKE}>
        <path d="M6 24l8-12h20l8 12v18H6z" />
        <path d="M14 42v-12h20v12" />
        <path d="M6 24h36" />
      </svg>
    ),
  },
  {
    title: "Full project management",
    body: "One project manager owns your build. They run the schedule, the trades, the permits and the punch list. You hear from one person, on a regular cadence.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7" {...STROKE}>
        <rect x="8" y="10" width="32" height="30" />
        <path d="M8 18h32" />
        <path d="M14 10V6M34 10V6" />
        <path d="M14 26h10M14 32h16" />
      </svg>
    ),
  },
  {
    title: "High-end construction experience",
    body: "Generations of hands-on building. Fewer surprises once the walls come open, cleaner detailing where finishes meet, the quiet things only experience can deliver.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7" {...STROKE}>
        <path d="M14 36l8-22 8 22" />
        <path d="M18 28h8" />
        <path d="M8 42h32" />
      </svg>
    ),
  },
  {
    title: "Hands-on, clear communication",
    body: "Joe is on every job site that bears our name. The project manager is one phone call. Updates land on a schedule, not when you ask.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7" {...STROKE}>
        <path d="M8 12h32v22H22l-8 8v-8H8z" />
        <path d="M16 20h16M16 26h12" />
      </svg>
    ),
  },
  {
    title: "Exceptional craftsmanship",
    body: "Trim that sits flush. Cabinetry that lines up at every seam. Stone that lands where the eye expects it to. The kind of finish that holds up after move-in week.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7" {...STROKE}>
        <path d="M24 6l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />
        <path d="M16 26v16M32 26v16M16 42h16" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, damping: 22, stiffness: 110, mass: 0.7 },
  },
};

export function USPs() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="usps-heading"
      className="container-site py-10 sm:py-16 lg:py-20"
    >
      <motion.div
        className="mx-auto max-w-2xl text-center"
        initial={reduce ? false : { opacity: 0, y: 18 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="eyebrow inline-flex items-center gap-3">
          <span className="gold-rule" aria-hidden />
          Why Families Hire Us
          <span className="gold-rule" aria-hidden />
        </p>
        <h2
          id="usps-heading"
          className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[40px] lg:text-[48px]"
        >
          Six reasons our clients
          <br />
          <span className="italic text-gold-400">keep coming back.</span>
        </h2>
      </motion.div>

      <motion.ul
        className="mt-10 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5"
        variants={reduce ? undefined : containerVariants}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      >
        {usps.map((u, i) => (
          <motion.li
            key={u.title}
            variants={reduce ? undefined : cardVariants}
            whileHover={
              reduce
                ? undefined
                : {
                    y: -6,
                    transition: { type: "spring", damping: 18, stiffness: 220 },
                  }
            }
            className="flex flex-col gap-3 rounded-2xl border border-charcoal-100/60 bg-ivory p-5 shadow-soft transition-shadow duration-500 hover:shadow-soft-lg sm:gap-4 sm:p-6"
          >
            <span className="text-gold-400">{u.icon}</span>
            <p className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">
              / 0{i + 1}
            </p>
            <h3 className="font-serif text-[18px] leading-tight text-charcoal-500 sm:text-[20px]">
              {u.title}
            </h3>
            <p className="font-sans text-[13px] leading-[1.65] text-charcoal-300 sm:text-[14px]">
              {u.body}
            </p>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

export default USPs;
