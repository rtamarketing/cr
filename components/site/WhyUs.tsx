"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type Pillar = {
  title: string;
  body: string;
  icon: React.ReactNode;
};

const STROKE = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const pillars: Pillar[] = [
  {
    title: "Joe leads every project",
    body: "Joe Sananes is the third generation of his family to do this work. He is on every job site that bears our name. Not just at the start, not just at the end.",
    icon: (
      <svg viewBox="0 0 64 64" className="h-10 w-10" {...STROKE}>
        <circle cx="32" cy="22" r="9" />
        <path d="M14 52c0-10 8-16 18-16s18 6 18 16" />
        <path d="M22 14c2 0 4 2 4 4M42 14c-2 0-4 2-4 4" />
      </svg>
    ),
  },
  {
    title: "True project management",
    body: "One project manager runs every trade. You hear from one person, on a schedule. We work the way the call says we do.",
    icon: (
      <svg viewBox="0 0 64 64" className="h-10 w-10" {...STROKE}>
        <rect x="10" y="14" width="44" height="38" />
        <path d="M10 24h44" />
        <path d="M18 14V8M46 14V8" />
        <path d="M18 34h12M18 42h20" />
      </svg>
    ),
  },
  {
    title: "In-house showroom & 3D design",
    body: "Walk through your kitchen on our 3D modeling table before a single hammer is swung. Touch the cabinet door. See the stone in your light.",
    icon: (
      <svg viewBox="0 0 64 64" className="h-10 w-10" {...STROKE}>
        <path d="M8 26L32 12l24 14" />
        <path d="M14 28v22h36V28" />
        <path d="M26 50V36h12v14" />
        <path d="M14 32h36" />
      </svg>
    ),
  },
  {
    title: "Accountability you can feel",
    body: "We sign every drawing. The crew on day one is the crew on day ninety. The reviews on Houzz, Google and Angi are written by the families who lived through it.",
    icon: (
      <svg viewBox="0 0 64 64" className="h-10 w-10" {...STROKE}>
        <path d="M32 8l4 8 9 1.5-6.5 6.5L40 33l-8-4-8 4 1.5-9L19 17.5 28 16z" />
        <path d="M22 36v18l10-5 10 5V36" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, damping: 22, stiffness: 110, mass: 0.7 },
  },
};

export function WhyUs() {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="why-us" className="container-site py-10 sm:py-16 lg:py-20">
      <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            <span className="gold-rule" aria-hidden />
            Why Families Come Back
          </p>
          <h2 id="why-us" className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[40px] lg:text-[48px]">
            What you actually get,
            <br />
            <span className="italic text-gold-400">in plain language.</span>
          </h2>

          <p className="mt-5 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-6 sm:leading-[1.75]">
            We do not spend a lot of time on slogans. Here are the four things our clients keep telling their friends about us, and the four things we promise on day one.
          </p>

          <div className="relative mt-8 max-w-sm sm:mt-10">
            <Image
              src="/images/joe-signature.png"
              alt="Signature of Joe Sananes, owner"
              width={357}
              height={201}
              className="h-16 w-auto object-contain sm:h-20"
            />
            <p className="mt-2 font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[11px]">
              Joe (Assaf) Sananes <span className="text-charcoal-200" aria-hidden>·</span> Owner, Third Generation
            </p>
          </div>
        </div>

        <motion.ul
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-7"
          variants={reduce ? undefined : containerVariants}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        >
          {pillars.map((p, i) => (
            <motion.li
              key={p.title}
              variants={reduce ? undefined : itemVariants}
              whileHover={
                reduce
                  ? undefined
                  : { y: -4, transition: { type: "spring", damping: 18, stiffness: 220 } }
              }
              className="flex h-full flex-col rounded-2xl border border-charcoal-100/70 bg-ivory px-5 py-5 shadow-soft transition-shadow duration-500 hover:shadow-soft-lg sm:px-6 sm:py-6"
            >
              <div className="text-gold-400">{p.icon}</div>
              <p className="mt-4 font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300 sm:mt-5">
                / 0{i + 1}
              </p>
              <h3 className="mt-2 font-serif text-[22px] leading-tight text-charcoal-500 sm:text-[24px]">
                {p.title}
              </h3>
              <p
                className="mt-3 font-sans text-[14px] leading-[1.65] text-charcoal-300 sm:leading-[1.7]"
                dangerouslySetInnerHTML={{ __html: p.body }}
              />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default WhyUs;
