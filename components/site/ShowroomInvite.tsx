"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};

const liVariants = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { type: "spring" as const, damping: 22, stiffness: 130 } },
};

export function ShowroomInvite() {
  const reduce = useReducedMotion();
  return (
    <section
      id="showroom"
      aria-labelledby="showroom-heading"
      className="relative isolate overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/showroom/showroom-bar-01.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal-500/75" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-500/95 via-charcoal-500/80 to-transparent" aria-hidden />
      </div>

      <div className="container-site grid items-center gap-8 py-12 text-ivory sm:gap-10 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <motion.div
          className="lg:col-span-7"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow flex items-center gap-3 text-ivory/70">
            <span className="block h-px w-10 bg-gold-300 sm:w-12" aria-hidden />
            The Showroom · By Appointment
          </p>
          <h2 id="showroom-heading" className="balance mt-4 font-serif text-[28px] leading-[1.08] text-ivory sm:mt-5 sm:text-[40px] lg:text-[48px]">
            Step into the design
            <br />
            <span className="italic text-gold-200">before a hammer is swung.</span>
          </h2>
          <p className="mt-5 max-w-2xl font-sans text-[15px] leading-[1.7] text-ivory/80 sm:mt-6 sm:text-[16px] sm:leading-[1.75]">
            Our consultations happen at our Cherry Hill showroom, where you can walk through your kitchen on the 3D modeling table, hold the cabinet door, and see the stone in your light. Most clients leave with answers to questions they did not know they had.
          </p>

          <motion.ul
            className="mt-7 grid grid-cols-1 gap-x-10 gap-y-3 font-sans text-[14px] text-ivory/85 sm:mt-8 sm:grid-cols-2 sm:gap-x-12"
            variants={reduce ? undefined : listVariants}
            initial={reduce ? false : "hidden"}
            whileInView={reduce ? undefined : "show"}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          >
            <motion.li variants={reduce ? undefined : liVariants} className="flex items-start gap-3">
              <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-gold-300" />
              Walk through your project in 3D
            </motion.li>
            <motion.li variants={reduce ? undefined : liVariants} className="flex items-start gap-3">
              <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-gold-300" />
              Touch every cabinet, stone and fixture
            </motion.li>
            <motion.li variants={reduce ? undefined : liVariants} className="flex items-start gap-3">
              <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-gold-300" />
              Meet Joe and your project manager
            </motion.li>
            <motion.li variants={reduce ? undefined : liVariants} className="flex items-start gap-3">
              <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-gold-300" />
              Leave with a real budget, not a brochure
            </motion.li>
          </motion.ul>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <a href="/contact" className="btn-primary w-full border-ivory bg-ivory text-charcoal-500 hover:bg-gold-50 sm:w-auto">
              Schedule a Showroom Visit
            </a>
            <a href="tel:+18562347789" className="btn-ghost self-start text-ivory decoration-gold-300 sm:self-center">
              Or call. 856-234-7789
            </a>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-5"
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="border-l-2 border-gold-300 bg-charcoal-600/40 px-7 py-7 backdrop-blur-sm sm:px-8 sm:py-8">
            <p className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-200">
              Visit
            </p>
            <p className="mt-3 font-serif text-[22px] leading-tight text-ivory sm:text-[24px]">
              Cherry Hill, New Jersey
            </p>
            <p className="mt-2 font-sans text-[13px] text-ivory/75">
              Showroom address shared at booking.<br />
              Convenient parking on site.
            </p>

            <div className="my-6 h-px w-full bg-ivory/15 sm:my-7" />

            <p className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-200">
              Get in touch
            </p>
            <ul className="mt-3 space-y-2 font-sans text-[14px] text-ivory/90">
              <li>
                <a href="tel:+18562347789" className="hover:text-gold-200">
                  856-234-7789
                </a>
              </li>
              <li>
                <a href="mailto:creative_remodeling@yahoo.com" className="break-all hover:text-gold-200">
                  creative_remodeling@yahoo.com
                </a>
              </li>
            </ul>

            <p className="mt-6 font-sans text-[12px] italic leading-[1.6] text-ivory/60">
              Prefer to be visited at home? We do that too. A small consultation fee, fully credited back when we are hired.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ShowroomInvite;
