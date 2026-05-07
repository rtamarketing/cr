"use client";

import { motion, useReducedMotion } from "motion/react";

const towns = [
  { name: "Cherry Hill", note: "HQ + Showroom" },
  { name: "Voorhees", note: "Active jobs since 2009" },
  { name: "Moorestown", note: "Historic-home work" },
  { name: "Evesham", note: "Custom additions" },
  { name: "Marlton", note: "Kitchens and first floors" },
  { name: "Mt Laurel", note: "Whole-home renovations" },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, damping: 22, stiffness: 110, mass: 0.7 },
  },
};

export function ServiceArea() {
  const reduce = useReducedMotion();

  return (
    <section id="service-area" aria-labelledby="area-heading" className="relative overflow-hidden bg-ivory-200/40 py-10 sm:py-16 lg:py-20">
      <div className="container-site grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            <span className="gold-rule" aria-hidden />
            Where We Build
          </p>
          <h2 id="area-heading" className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[40px] lg:text-[48px]">
            Rooted in <span className="italic text-gold-400">Cherry Hill</span>,
            <br />
            at home across South Jersey.
          </h2>
          <p className="mt-5 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-6 sm:leading-[1.75]">
            Our office and showroom sit in the middle of Cherry Hill, NJ. Most of the homes we build in are within a thirty-minute radius. Voorhees, Moorestown, Evesham. Close enough that our crew is on site by 8 a.m. and our project manager is there by lunch.
          </p>
          <p className="mt-4 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:leading-[1.75]">
            Outside that radius? Tell us about the project. We have drawn for clients down the shore and built additions in towns we had never been to. Distance is not the deciding factor. Fit is.
          </p>
        </div>

        <motion.ul
          className="grid grid-cols-1 gap-3 self-start sm:grid-cols-2 sm:gap-4 lg:col-span-7 lg:grid-cols-3"
          variants={reduce ? undefined : containerVariants}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        >
          {towns.map((town, i) => (
            <motion.li
              key={town.name}
              variants={reduce ? undefined : itemVariants}
              whileHover={
                reduce
                  ? undefined
                  : { y: -4, transition: { type: "spring", damping: 18, stiffness: 220 } }
              }
              className={`group tilt-card relative flex min-h-[180px] flex-col justify-between rounded-2xl border border-charcoal-100/70 bg-ivory p-6 shadow-soft transition-shadow duration-500 hover:shadow-soft-lg sm:min-h-[190px] sm:p-7 ${
                i === 0 ? "bg-ivory-200/60" : ""
              }`}
            >
              <span className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-500">
                {i === 0 ? "Headquartered in" : "Service area"}
              </span>
              <h3 className="font-serif text-[22px] leading-tight text-charcoal-500 sm:text-[24px]">
                {town.name}
                {i === 0 && <span className="text-charcoal-300">, NJ</span>}
              </h3>
              <p className="font-sans text-[13px] text-charcoal-300">{town.note}</p>

              {i === 0 && (
                <p className="mt-4 max-w-xs font-sans text-[13px] italic leading-[1.6] text-charcoal-300 sm:mt-5">
                  Where the drawings are made and the showroom is open by appointment. We have been part of this town for two decades.
                </p>
              )}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default ServiceArea;
