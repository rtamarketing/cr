"use client";

import { motion, useReducedMotion } from "motion/react";

type Review = {
  quote: string;
  name: string;
  location: string;
  scope: string;
};

const reviews: Review[] = [
  {
    quote:
      "I cannot recommend Creative Remodeling highly enough. Joe and his team approached our project with professionalism, expertise, and a genuine commitment to excellence. Communication throughout the project was fantastic, with Joe providing regular updates and addressing any concerns promptly. The end result exceeded our expectations.",
    name: "Suzanne Senechal",
    location: "Lumberton, NJ",
    scope: "Whole-home renovation",
  },
  {
    quote:
      "Creative Remodeling completely remodeled my kitchen and living room, and also renovated my den and bedrooms. Their work quality is exceptional. They finished the project on schedule and within the budget we agreed upon, a rarity in the industry. The whole process was smooth and transparent.",
    name: "Michael Tobia",
    location: "Cherry Hill, NJ",
    scope: "First-floor renovation",
  },
  {
    quote:
      "We recently purchased an older home that needed to be updated. I worked with their designer (Chris) who listened to what I was looking for and made suggestions about how to accomplish my goals. It turned out better than I could have imagined. They showed up at 8 a.m. and worked every day for ten weeks until the job was complete.",
    name: "Merideth Dautel",
    location: "Marlton, NJ",
    scope: "Kitchen + first floor",
  },
];

function QuoteMark() {
  return (
    <svg
      width="48"
      height="36"
      viewBox="0 0 48 36"
      aria-hidden
      className="text-gold-400/70"
    >
      <path
        d="M14 0C6 4 0 12 0 22v14h16V20H6c0-7 4-13 10-16zM44 0c-8 4-14 12-14 22v14h16V20H36c0-7 4-13 10-16z"
        fill="currentColor"
      />
    </svg>
  );
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, damping: 22, stiffness: 110, mass: 0.7 },
  },
};

export function Testimonials() {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="testimonials-heading" className="container-site py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow inline-flex items-center gap-3">
          <span className="gold-rule" aria-hidden />
          What Clients Say
          <span className="gold-rule" aria-hidden />
        </p>
        <h2 id="testimonials-heading" className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[40px] lg:text-[48px]">
          Read what families <span className="italic text-gold-400">actually wrote</span> about us.
        </h2>
        <p className="mt-5 font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-6 sm:text-[16px] sm:leading-[1.75]">
          Three reviews, three different rooms, three real names. Hundreds more on Houzz, Google and Angi. Nothing here is paraphrased.
        </p>
      </div>

      <motion.div
        className="mt-10 grid gap-px bg-charcoal-100/50 sm:mt-12 lg:grid-cols-3"
        variants={reduce ? undefined : containerVariants}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      >
        {reviews.map((r, i) => (
          <motion.figure
            key={r.name}
            variants={reduce ? undefined : itemVariants}
            className={`relative flex flex-col gap-5 bg-ivory p-7 sm:gap-6 sm:p-10 ${
              i === 1 ? "lg:bg-ivory-200/40" : ""
            }`}
          >
            <QuoteMark />
            <blockquote className="font-serif text-[18px] leading-[1.4] text-charcoal-500 sm:text-[20px] sm:leading-[1.45]">
              {r.quote}
            </blockquote>
            <figcaption className="mt-auto border-t border-charcoal-100/60 pt-5">
              <p className="font-serif text-[18px] text-charcoal-500">{r.name}</p>
              <p className="mt-1 font-sans text-[11px] uppercase tracking-eyebrow text-gold-500">
                {r.location}
              </p>
              <p className="mt-2 font-sans text-[12px] text-charcoal-300">{r.scope}</p>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>

      <p className="mt-10 text-center font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-300 sm:mt-12 sm:text-[13px]">
        Read all reviews on{" "}
        <a className="link-underline text-charcoal-500" href="https://www.houzz.com/professionals/design‑build-firms/creative-remodeling-and-design-pfvwus-pf~402676355" target="_blank" rel="noreferrer">
          Houzz
        </a>{" "}
        ·{" "}
        <a className="link-underline text-charcoal-500" href="https://share.google/ZjDblMXLmoSPILhXq" target="_blank" rel="noreferrer">
          Google
        </a>
      </p>
    </section>
  );
}

export default Testimonials;
