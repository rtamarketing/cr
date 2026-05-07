"use client";

import LionDivider from "@/components/ui/LionDivider";
import { motion, useReducedMotion } from "motion/react";

type Swatch = {
  name: string;
  detail: string;
  swatchClass: string;
};

const palette: Swatch[] = [
  {
    name: "Calacatta marble",
    detail: "Soft white field, warm grey vein. The kitchen-island default.",
    swatchClass: "bg-[radial-gradient(ellipse_at_30%_20%,#ffffff,#e7e3da_55%,#bcb4a3_120%)]",
  },
  {
    name: "Quartzite, taj mahal",
    detail: "Calmer than marble, harder than granite. Counters that age.",
    swatchClass: "bg-[radial-gradient(ellipse_at_60%_40%,#f0e6d6,#d6c7a6_70%,#a98c5b_120%)]",
  },
  {
    name: "Rift-cut white oak",
    detail: "Cabinetry, paneling, the floor that holds the whole room together.",
    swatchClass: "bg-[linear-gradient(115deg,#d8b886_0%,#c69b62_45%,#9a7541_100%)]",
  },
  {
    name: "Antique brass",
    detail: "Pulls, plumbing, lighting. A warmth that polished chrome cannot fake.",
    swatchClass: "bg-[radial-gradient(ellipse_at_30%_30%,#dcb46a,#a67b2a_60%,#6e4f18_120%)]",
  },
  {
    name: "Soapstone",
    detail: "Pantry, butler&rsquo;s, secondary kitchen. Patina that gets better.",
    swatchClass: "bg-[linear-gradient(160deg,#5b5b5b_0%,#373737_55%,#1f1f1f_100%)]",
  },
  {
    name: "Limewash plaster",
    detail: "Range walls, fireplace surrounds. Texture that photographs the way it feels.",
    swatchClass: "bg-[radial-gradient(ellipse_at_30%_30%,#f4ecdf,#e6d8c1_60%,#bba98a_120%)]",
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const swatchVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 18 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring" as const, damping: 22, stiffness: 110, mass: 0.7 },
  },
};

export function MaterialsPalette() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="palette-heading"
      className="relative overflow-hidden bg-ivory py-10 sm:py-16 lg:py-20"
    >
      <div aria-hidden className="diag-stripe pointer-events-none absolute inset-x-0 top-0 h-12 opacity-40 sm:h-16 sm:opacity-50" />

      <div className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow inline-flex items-center gap-3">
            <span className="gold-rule" aria-hidden />
            The Materials Library
            <span className="gold-rule" aria-hidden />
          </p>
          <h2 id="palette-heading" className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[40px] lg:text-[48px]">
            A studio palette,
            <br />
            <span className="italic text-gold-400">not a catalog page.</span>
          </h2>
          <p className="mt-5 font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-6 sm:text-[16px] sm:leading-[1.75]">
            Every Creative Remodeling project is specified from a working library of materials we know intimately. Sourced through our showroom, sampled in your light before a hammer is swung. A few of the ones we draw with most often.
          </p>
        </div>

        <motion.ul
          className="mt-10 grid grid-cols-2 gap-px bg-charcoal-100/40 sm:mt-12 sm:grid-cols-3"
          variants={reduce ? undefined : containerVariants}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        >
          {palette.map((s, i) => (
            <motion.li
              key={s.name}
              variants={reduce ? undefined : swatchVariants}
              className="bg-ivory"
            >
              <div className="flex flex-col gap-4 p-5 sm:gap-5 sm:p-7">
                <span className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-500">
                  / 0{i + 1}
                </span>
                <motion.div
                  className={`aspect-[4/3] w-full ring-1 ring-charcoal-100/40 ${s.swatchClass}`}
                  aria-hidden
                  whileHover={reduce ? undefined : { scale: 1.04, transition: { type: "spring", damping: 18, stiffness: 220 } }}
                />
                <div>
                  <h3 className="font-serif text-[18px] leading-tight text-charcoal-500 sm:text-[20px]">
                    {s.name}
                  </h3>
                  <p
                    className="mt-1.5 font-sans text-[12px] leading-[1.55] text-charcoal-300 sm:text-[13px] sm:leading-[1.6]"
                    dangerouslySetInnerHTML={{ __html: s.detail }}
                  />
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        <LionDivider className="mt-10 sm:mt-12" />

        <p className="mt-7 text-center font-serif text-[18px] italic text-charcoal-400 sm:mt-8 sm:text-[20px]">
          The full library lives at the showroom. Bring a picture of your light.
        </p>
      </div>
    </section>
  );
}

export default MaterialsPalette;
