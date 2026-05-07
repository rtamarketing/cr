"use client";

import Image from "next/image";
import MagneticButton from "@/components/ui/MagneticButton";
import { motion, useReducedMotion } from "motion/react";

type CTABandProps = {
  eyebrow?: string;
  title: React.ReactNode;
  body?: string;
  image?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function CTABand({
  eyebrow = "Schedule a Visit",
  title,
  body = "Bring your floor plan, your Pinterest board, your wish list. Or just bring your questions. The first conversation is at our showroom in Cherry Hill, by appointment.",
  image = "/images/projects/kitchens/kitchen-cotardo-01.jpg",
  primaryHref = "/contact",
  primaryLabel = "Schedule a Showroom Visit",
  secondaryHref = "tel:+18562347789",
  secondaryLabel = "Or call. 856-234-7789",
}: CTABandProps) {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="cta-heading" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.08 }}
          whileInView={reduce ? undefined : { scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-charcoal-500/85" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-500/95 via-charcoal-500/80 to-transparent" aria-hidden />
      </div>

      <div className="container-site py-16 text-ivory lg:py-24">
        <motion.div
          className="max-w-3xl"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow flex items-center gap-3 text-ivory/70">
            <span className="block h-px w-12 bg-gold-300" aria-hidden />
            {eyebrow}
          </p>
          <h2 id="cta-heading" className="balance mt-5 font-serif text-[32px] leading-tight text-ivory sm:text-[44px] lg:text-[52px]">
            {title}
          </h2>
          <p
            className="mt-6 max-w-2xl font-sans text-[16px] leading-[1.75] text-ivory/80"
            dangerouslySetInnerHTML={{ __html: body }}
          />

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <MagneticButton href={primaryHref} strength={0.18}>
              <span className="btn-primary glow-pulse border-ivory bg-ivory text-charcoal-500 hover:bg-gold-50">
                {primaryLabel}
              </span>
            </MagneticButton>
            <a href={secondaryHref} className="btn-ghost text-ivory decoration-gold-300">
              {secondaryLabel}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CTABand;
