"use client";

import Image from "next/image";
import PageHeader from "@/components/site/PageHeader";
import CTABand from "@/components/site/CTABand";
import ImageStrip from "@/components/site/ImageStrip";
import { motion, useReducedMotion } from "motion/react";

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

export type LocationTemplateProps = {
  town: string;
  slug: string;
  hero: {
    title: React.ReactNode;
    lede: string;
    image: string;
    imageAlt: string;
  };
  intro: {
    headline: React.ReactNode;
    paragraphs: string[];
  };
  housingStock: { title: string; body: string }[];
  popularServices: { label: string; href: string; note: string }[];
  closing: {
    headline: React.ReactNode;
    body: string;
    quote?: { text: string; attribution: string };
  };
  faqs?: { q: string; a: string }[];
  gallery?: { src: string; alt: string; caption?: string }[];
  otherTowns: { name: string; href: string }[];
};

export function LocationTemplate(props: LocationTemplateProps) {
  const { town, hero, intro, housingStock, popularServices, closing, faqs, gallery, otherTowns } = props;
  const reduce = useReducedMotion();

  return (
    <>
      <PageHeader
        eyebrow={`Service Area · ${town}, NJ`}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/service-area", label: "Service Area" },
          { href: `/service-area/${props.slug}`, label: town },
        ]}
        title={hero.title}
        lede={hero.lede}
        image={{ src: hero.image, alt: hero.imageAlt }}
      />

      <section className="container-site py-10 sm:py-16 lg:py-20">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              Working in {town}
            </p>
            <h2 className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[40px] lg:text-[48px]">
              {intro.headline}
            </h2>
          </div>
          <div className="space-y-5 font-sans text-[15px] leading-[1.8] text-charcoal-300 sm:text-[16px] sm:leading-[1.85] lg:col-span-7">
            {intro.paragraphs.map((p, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory-200/40 py-10 sm:py-16 lg:py-20">
        <div className="container-site grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <header className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              The Housing Stock
            </p>
            <h2 className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[36px] lg:text-[44px]">
              What {town} homes
              <br />
              <span className="italic text-gold-400">tend to need.</span>
            </h2>
            <p className="mt-6 max-w-xs font-sans text-[14px] leading-[1.7] text-charcoal-300 sm:mt-7 sm:leading-[1.75]">
              We have drawn enough {town} kitchens to know the way these floor plans were originally built, and the moves that consistently make them feel new again.
            </p>
          </header>

          <motion.ul
            className="grid gap-5 sm:gap-6 lg:col-span-7 sm:grid-cols-2"
            variants={reduce ? undefined : containerVariants}
            initial={reduce ? false : "hidden"}
            whileInView={reduce ? undefined : "show"}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          >
            {housingStock.map((item, i) => (
              <motion.li
                key={i}
                variants={reduce ? undefined : itemVariants}
                className="border-t border-charcoal-100/60 pt-5 sm:pt-6"
              >
                <p className="font-serif text-[12px] uppercase tracking-eyebrow text-gold-500 sm:text-[14px]">
                  / 0{i + 1}
                </p>
                <h3 className="mt-2 font-serif text-[20px] leading-tight text-charcoal-500 sm:text-[22px]">
                  {item.title}
                </h3>
                <p
                  className="mt-2 font-sans text-[14px] leading-[1.65] text-charcoal-300 sm:leading-[1.7]"
                  dangerouslySetInnerHTML={{ __html: item.body }}
                />
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      <section className="container-site py-10 sm:py-16 lg:py-20">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <header className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              What We Build Here Most
            </p>
            <h2 className="balance mt-4 text-[26px] leading-[1.08] sm:mt-5 sm:text-[34px] lg:text-[40px]">
              Most-asked services
              <br />
              in <span className="italic text-gold-400">{town}.</span>
            </h2>
          </header>

          <motion.ul
            className="grid gap-px self-start bg-charcoal-100/40 lg:col-span-8 sm:grid-cols-2"
            variants={reduce ? undefined : containerVariants}
            initial={reduce ? false : "hidden"}
            whileInView={reduce ? undefined : "show"}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          >
            {popularServices.map((service) => (
              <motion.li
                key={service.href}
                variants={reduce ? undefined : itemVariants}
                whileHover={reduce ? undefined : { y: -4, transition: { type: "spring", damping: 18, stiffness: 220 } }}
              >
                <a
                  href={service.href}
                  className="group flex h-full flex-col bg-ivory p-6 transition-colors hover:bg-ivory-200/60 sm:p-7"
                >
                  <h3 className="font-serif text-[22px] leading-tight text-charcoal-500 sm:text-[24px]">
                    {service.label}
                  </h3>
                  <p className="mt-3 font-sans text-[14px] leading-[1.6] text-charcoal-300 sm:leading-[1.65]">
                    {service.note}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-500 transition-colors group-hover:text-gold-400">
                    <span className="border-b border-gold-400 pb-1">View service</span>
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
                      <path d="M1 5h12m0 0L9 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {gallery && gallery.length > 0 && (
        <ImageStrip
          eyebrow={`Recent ${town} Builds`}
          title={
            <>
              Work we have done
              <br />
              <span className="italic text-gold-400">around {town}.</span>
            </>
          }
          description={`A few finished spaces from our recent ${town} projects. Scroll through the strip; every shot is a real Creative Remodeling build.`}
          images={gallery}
        />
      )}

      {faqs && faqs.length > 0 && (
        <section className="container-site py-10 sm:py-16 lg:py-20">
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            <header className="lg:col-span-4">
              <p className="eyebrow flex items-center gap-3">
                <span className="gold-rule" aria-hidden />
                Asked, Answered
              </p>
              <h2 className="balance mt-4 text-[26px] leading-[1.08] sm:mt-5 sm:text-[34px] lg:text-[40px]">
                {town} questions,
                <br />
                <span className="italic text-gold-400">answered.</span>
              </h2>
            </header>
            <motion.dl
              className="lg:col-span-8"
              variants={reduce ? undefined : containerVariants}
              initial={reduce ? false : "hidden"}
              whileInView={reduce ? undefined : "show"}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            >
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  variants={reduce ? undefined : itemVariants}
                  className="border-t border-charcoal-100/60 py-5 first:border-t-0 first:pt-0 sm:py-6"
                >
                  <dt className="font-serif text-[18px] leading-tight text-charcoal-500 sm:text-[20px]">
                    {faq.q}
                  </dt>
                  <dd className="mt-2 font-sans text-[14px] leading-[1.7] text-charcoal-300 sm:text-[15px]">
                    {faq.a}
                  </dd>
                </motion.div>
              ))}
            </motion.dl>
          </div>
        </section>
      )}

      <section className="bg-charcoal-500 text-ivory">
        <div className="container-site grid items-center gap-8 py-12 sm:gap-10 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-ivory/70">
              <span className="block h-px w-10 bg-gold-300 sm:w-12" aria-hidden />
              {town}, NJ
            </p>
            <h2 className="balance mt-4 font-serif text-[28px] leading-[1.08] text-ivory sm:mt-5 sm:text-[40px] lg:text-[48px]">
              {closing.headline}
            </h2>
            <p
              className="mt-6 max-w-2xl font-sans text-[15px] leading-[1.8] text-ivory/80 sm:mt-7 sm:text-[16px] sm:leading-[1.85]"
              dangerouslySetInnerHTML={{ __html: closing.body }}
            />

            {closing.quote && (
              <figure className="mt-8 border-l-2 border-gold-300 pl-5 sm:mt-10">
                <blockquote className="font-serif text-[18px] italic leading-snug text-ivory sm:text-[20px]">
                  &ldquo;{closing.quote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-3 font-sans text-[10px] uppercase tracking-eyebrow text-ivory/65 sm:text-[11px]">
                  {closing.quote.attribution}
                </figcaption>
              </figure>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="img-frame aspect-[4/5] w-full border-0 shadow-soft-lg">
              <Image
                src={hero.image}
                alt={`A recent Creative Remodeling project near ${town}, NJ`}
                fill
                className="object-cover"
              />
            </div>
            <p className="mt-3 font-sans text-[11px] uppercase tracking-eyebrow text-ivory/55 sm:text-[12px]">
              Recent build · within {town} service radius
            </p>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow={`Start in ${town}`}
        title={
          <>
            Tell us where the
            <br />
            <span className="italic text-gold-200">{town} home is.</span>
          </>
        }
      />

      <section className="bg-ivory-200/40 py-12 sm:py-16">
        <div className="container-site flex flex-col items-start gap-5 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-serif text-[18px] italic text-charcoal-400 sm:text-[20px]">
            We work across South Jersey.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 sm:gap-x-8">
            {otherTowns.map((t) => (
              <li key={t.href}>
                <a
                  href={t.href}
                  className="font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-500 hover:text-gold-400"
                >
                  <span className="border-b border-gold-400 pb-1">{t.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default LocationTemplate;
