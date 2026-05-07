"use client";

import Image from "next/image";
import PageHeader from "@/components/site/PageHeader";
import CTABand from "@/components/site/CTABand";
import ImageStrip from "@/components/site/ImageStrip";
import { motion, useReducedMotion } from "motion/react";

const scopeContainerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const scopeItemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, damping: 22, stiffness: 110, mass: 0.7 },
  },
};

export type ServiceTemplateProps = {
  serviceLabel: string;
  serviceSlug: string;
  hero: {
    eyebrow: string;
    title: React.ReactNode;
    lede: string;
    image: string;
    imageAlt: string;
  };
  intro: {
    eyebrow: string;
    headline: React.ReactNode;
    paragraphs: string[];
  };
  scope: {
    eyebrow: string;
    headline: React.ReactNode;
    items: { title: string; body: string }[];
  };
  story: {
    eyebrow: string;
    headline: React.ReactNode;
    body: string;
    image: string;
    imageAlt: string;
    quote?: { text: string; attribution: string };
  };
  faqs?: { q: string; a: string }[];
  gallery?: { src: string; alt: string; caption?: string }[];
  cta: {
    eyebrow?: string;
    title: React.ReactNode;
    body?: string;
  };
  related: { label: string; href: string }[];
};

export function ServiceTemplate(props: ServiceTemplateProps) {
  const { serviceLabel, hero, intro, scope, story, faqs, gallery, cta, related } = props;
  const reduce = useReducedMotion();

  return (
    <>
      <PageHeader
        eyebrow={hero.eyebrow}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
          { href: `/services/${props.serviceSlug}`, label: serviceLabel },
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
              {intro.eyebrow}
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
        <div className="container-site">
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
            <header className="lg:col-span-5">
              <p className="eyebrow flex items-center gap-3">
                <span className="gold-rule" aria-hidden />
                {scope.eyebrow}
              </p>
              <h2 className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[36px] lg:text-[40px]">
                {scope.headline}
              </h2>
              <div className="img-frame relative mt-7 hidden aspect-[4/5] w-full border-0 sm:mt-8 lg:block">
                <Image
                  src={story.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 40vw, 50vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-500/35 via-transparent to-transparent" aria-hidden />
              </div>
            </header>

            <motion.ul
              className="grid gap-5 sm:gap-6 lg:col-span-7 sm:grid-cols-2"
              variants={reduce ? undefined : scopeContainerVariants}
              initial={reduce ? false : "hidden"}
              whileInView={reduce ? undefined : "show"}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            >
              {scope.items.map((item, i) => (
                <motion.li
                  key={i}
                  variants={reduce ? undefined : scopeItemVariants}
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
        </div>
      </section>

      <section className="bg-charcoal-500 text-ivory">
        <div className="container-site grid items-center gap-8 py-12 sm:gap-10 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <motion.div
            className="lg:col-span-5"
            initial={reduce ? false : { opacity: 0, x: -24 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="eyebrow flex items-center gap-3 text-ivory/70">
              <span className="block h-px w-10 bg-gold-300 sm:w-12" aria-hidden />
              {story.eyebrow}
            </p>
            <h2 className="balance mt-4 font-serif text-[28px] leading-[1.08] text-ivory sm:mt-5 sm:text-[36px] lg:text-[44px]">
              {story.headline}
            </h2>
            <p
              className="mt-6 font-sans text-[15px] leading-[1.8] text-ivory/80 sm:mt-7 sm:text-[16px] sm:leading-[1.85]"
              dangerouslySetInnerHTML={{ __html: story.body }}
            />

            {story.quote && (
              <figure className="mt-8 border-l-2 border-gold-300 pl-5 sm:mt-9">
                <blockquote className="font-serif text-[18px] italic leading-snug text-ivory sm:text-[20px]">
                  &ldquo;{story.quote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-3 font-sans text-[10px] uppercase tracking-eyebrow text-ivory/65 sm:text-[11px]">
                  {story.quote.attribution}
                </figcaption>
              </figure>
            )}
          </motion.div>

          <motion.div
            className="relative lg:col-span-7"
            initial={reduce ? false : { opacity: 0, x: 24, scale: 0.97 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="img-frame relative aspect-[5/4] w-full border-0">
              <Image
                src={story.image}
                alt={story.imageAlt}
                fill
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {gallery && gallery.length > 0 && (
        <ImageStrip
          eyebrow="Recent Work"
          title={
            <>
              {serviceLabel} we have
              <br />
              <span className="italic text-gold-400">recently delivered.</span>
            </>
          }
          description="Scroll through a few completed projects. Every shot is a verified Creative Remodeling build."
          images={gallery}
        />
      )}

      {faqs && faqs.length > 0 && (
        <section className="container-site py-10 sm:py-16 lg:py-20">
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            <header className="lg:col-span-4">
              <p className="eyebrow flex items-center gap-3">
                <span className="gold-rule" aria-hidden />
                The Questions We Hear Most
              </p>
              <h2 className="mt-5 text-[32px] leading-[1.05] sm:mt-6 sm:text-[40px]">
                Asked,
                <br />
                <span className="italic text-gold-400">answered.</span>
              </h2>
              <p className="mt-6 max-w-xs font-sans text-[14px] leading-[1.7] text-charcoal-300 sm:mt-7 sm:leading-[1.75]">
                If your question isn&rsquo;t here,{" "}
                <a className="link-underline text-charcoal-500" href="/contact">
                  ask us
                </a>
                .
              </p>
            </header>

            <motion.dl
              className="lg:col-span-8"
              variants={reduce ? undefined : scopeContainerVariants}
              initial={reduce ? false : "hidden"}
              whileInView={reduce ? undefined : "show"}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            >
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  variants={reduce ? undefined : scopeItemVariants}
                  className="border-t border-charcoal-100/60 py-6 first:border-t-0 first:pt-0 sm:py-7"
                >
                  <dt className="font-serif text-[20px] leading-tight text-charcoal-500 sm:text-[22px]">
                    {faq.q}
                  </dt>
                  <dd
                    className="mt-3 font-sans text-[14px] leading-[1.7] text-charcoal-300 sm:text-[15px] sm:leading-[1.75]"
                    dangerouslySetInnerHTML={{ __html: faq.a }}
                  />
                </motion.div>
              ))}
            </motion.dl>
          </div>
        </section>
      )}

      <CTABand
        eyebrow={cta.eyebrow ?? "Schedule a Visit"}
        title={cta.title}
        body={cta.body}
      />

      {related.length > 0 && (
        <section className="bg-ivory-200/40 py-12 sm:py-16">
          <div className="container-site flex flex-col items-start gap-5 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-serif text-[18px] italic text-charcoal-400 sm:text-[20px]">
              Or look at another service we offer.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 sm:gap-x-8">
              {related.map((r) => (
                <li key={r.href}>
                  <a
                    href={r.href}
                    className="font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-500 hover:text-gold-400"
                  >
                    <span className="border-b border-gold-400 pb-1">{r.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

export default ServiceTemplate;
