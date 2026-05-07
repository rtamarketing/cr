"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type Service = {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
};

const services: Service[] = [
  {
    number: "01",
    title: "Kitchen Renovations",
    description:
      "From a tired galley to the room your family actually lives in. Custom cabinetry, hand-picked stone, and lighting that flatters everything you cook.",
    image: "/images/projects/kitchens/kitchen-meadows-01.jpg",
    imageAlt: "Custom kitchen with white cabinetry and marble island",
    href: "/services/kitchen-renovations",
  },
  {
    number: "02",
    title: "First-Floor Renovations",
    description:
      "Open the wall, take down the dropped ceiling, and let the rooms breathe. We rethink how the whole floor lives.",
    image: "/images/projects/kitchens/kitchen-cotardo-01.jpg",
    imageAlt: "Open first-floor renovation with marble waterfall island",
    href: "/services/first-floor",
  },
  {
    number: "03",
    title: "Home Additions",
    description:
      "Sunroom, playroom, home office, dining room, garage. A new wing built so it looks like it always belonged.",
    image: "/images/projects/additions/addition-tu-01.jpg",
    imageAlt: "Butler's pantry addition with brass hardware",
    href: "/services/home-additions",
  },
  {
    number: "04",
    title: "Basement Remodeling",
    description:
      "Dry, warm, finished. A floor of usable square footage that does not feel like a basement when you are standing in it.",
    image: "/images/projects/basements/basement-silvestri-01.jpg",
    imageAlt: "Finished basement with stone fireplace and navy millwork",
    href: "/services/basement",
  },
  {
    number: "05",
    title: "Roofing",
    description:
      "Architectural shingle, copper detailing, full tear-off and replacement. Built to outlast the next two owners.",
    image: "/images/projects/kitchens/kitchen-galam-01.jpg",
    imageAlt: "Architectural detail on a luxury Creative Remodeling home",
    href: "/services/roofing",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, damping: 22, stiffness: 110, mass: 0.7 },
  },
};

export function ServicesPreview() {
  const reduce = useReducedMotion();

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-ivory-200/40 py-10 sm:py-16 lg:py-20">
      <div className="container-site">
        <div className="grid items-end gap-6 sm:gap-7 lg:grid-cols-12 lg:gap-12">
          <header className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              What We Build
            </p>
            <h2 id="services-heading" className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[40px] lg:text-[48px]">
              Larger projects, <span className="italic text-gold-400">handled in full.</span>
            </h2>
          </header>
          <p className="font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:text-[16px] sm:leading-[1.75] lg:col-span-5">
            We focus on the rooms families spend their lives in. Kitchens, additions, whole first floors. Every project is drawn at our table, modeled in 3D in our showroom, and built by the same crew that signed for the materials.
          </p>
        </div>

        <motion.div
          className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
          variants={reduce ? undefined : containerVariants}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        >
          {services.map((service) => (
            <motion.article
              key={service.title}
              variants={reduce ? undefined : cardVariants}
              whileHover={
                reduce
                  ? undefined
                  : { y: -6, transition: { type: "spring", damping: 18, stiffness: 220 } }
              }
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-charcoal-100/60 bg-ivory shadow-soft hover:shadow-soft-lg"
            >
              <div className="image-zoom relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-500/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                <span className="absolute left-4 top-4 font-serif text-[16px] text-ivory drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] sm:left-5 sm:top-5 sm:text-[18px]">
                  / {service.number}
                </span>
                <span className="pointer-events-none absolute bottom-4 left-4 right-4 translate-y-2 font-sans text-[10px] uppercase tracking-eyebrow text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:bottom-5 sm:left-5 sm:right-5">
                  <span className="block h-px w-8 bg-gold-300" /> {service.title}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                <h3 className="font-serif text-[22px] leading-tight text-charcoal-500">
                  {service.title}
                </h3>
                <p className="font-sans text-[14px] leading-[1.6] text-charcoal-300">
                  {service.description}
                </p>
                <a
                  href={service.href}
                  className="mt-auto inline-flex items-center gap-2 pt-3 font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-500 transition-colors hover:text-gold-400"
                >
                  <span className="border-b border-gold-400 pb-1">Explore</span>
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
                    <path d="M1 5h12m0 0L9 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </motion.article>
          ))}

          <motion.a
            href="/services"
            aria-label="View all services"
            variants={reduce ? undefined : cardVariants}
            whileHover={
              reduce
                ? undefined
                : { y: -6, transition: { type: "spring", damping: 18, stiffness: 220 } }
            }
            className="group relative flex flex-col justify-between rounded-2xl border border-charcoal-100/60 bg-ivory-200/50 px-6 py-6 transition-colors hover:bg-ivory-200/80 sm:px-7 sm:py-7"
          >
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              The Full Catalog
            </p>
            <div className="mt-8 sm:mt-10">
              <h3 className="font-serif text-[24px] leading-tight text-charcoal-500 sm:text-[26px]">
                See every renovation
                <br />
                <span className="italic text-gold-400">we are built for.</span>
              </h3>
              <span className="mt-5 inline-flex items-center gap-2 font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-500 transition-colors group-hover:text-gold-400 sm:mt-6">
                <span className="border-b border-gold-400 pb-1">View all services</span>
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
                  <path d="M1 5h12m0 0L9 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

export default ServicesPreview;
