"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import MagneticButton from "@/components/ui/MagneticButton";

export function Hero() {
  const imageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onScroll = () => {
      if (!imageRef.current) return;
      const y = window.scrollY;
      if (y > window.innerHeight) return;
      const offset = Math.min(y * 0.18, 80);
      imageRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(${1 + y * 0.00015})`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-ivory">
      {/* Floating gold particles */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <span className="float-particle absolute left-[12%] top-[18%] block h-2 w-2 rounded-full bg-gold-400/35" style={{ animationDelay: "0s" }} />
        <span className="float-particle absolute left-[88%] top-[32%] block h-1.5 w-1.5 rounded-full bg-gold-400/40" style={{ animationDelay: "1.4s" }} />
        <span className="float-particle absolute left-[24%] top-[68%] block h-1 w-1 rounded-full bg-gold-400/50" style={{ animationDelay: "2.8s" }} />
        <span className="float-particle absolute left-[64%] top-[78%] block h-2 w-2 rounded-full bg-gold-400/30" style={{ animationDelay: "4.1s" }} />
      </div>

      <div aria-hidden className="pointer-events-none absolute -right-32 top-1/4 -z-10 hidden h-[480px] w-[480px] rounded-full bg-gold-50 blur-3xl lg:block" />
      <div aria-hidden className="diag-stripe pointer-events-none absolute inset-x-0 top-0 -z-10 h-14 opacity-50 sm:h-20 sm:opacity-60" />

      <div className="container-site grid gap-8 pb-12 pt-6 sm:gap-10 sm:pb-20 sm:pt-8 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-12">
        <div className="relative z-10 flex flex-col justify-center lg:col-span-5">
          <Reveal>
            <div className="mb-5 inline-flex items-center gap-2 self-start border border-charcoal-100/80 bg-ivory px-3 py-1.5 sm:mb-6 sm:gap-3">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
              </span>
              <span className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">
                Now booking spring &amp; summer 2026
              </span>
            </div>

            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              Cherry Hill, NJ · Est. 2007
            </p>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="balance mt-5 break-words text-[28px] leading-[1.08] sm:mt-6 sm:text-[40px] sm:leading-[1.06] lg:text-[54px] xl:text-[60px]">
              Three generations of craftsmen.
              <br />
              <span className="italic text-charcoal-400">One team,</span>{" "}
              <span className="italic text-gold-400">from concept</span>
              <br className="sm:hidden" />
              <span className="italic text-gold-400"> to completion.</span>
            </h1>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-5 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-6 sm:text-[16px]">
              We are a family-run design‑build firm in South Jersey. Your kitchen, your addition, your whole first floor. Drawn at our table, planned by our project manager, built by our crew. No handoffs. No surprises.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <MagneticButton href="/contact" className="w-full sm:w-auto" strength={0.18}>
                <span className="btn-primary glow-pulse w-full sm:w-auto">Schedule a Showroom Visit</span>
              </MagneticButton>
              <a href="#featured" className="btn-ghost self-start sm:self-center">
                See Recent Work
                <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden>
                  <path d="M1 5h15m0 0L12 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </Reveal>

          <Reveal delay={380}>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-charcoal-100/60 pt-6 sm:mt-10 sm:gap-6 sm:pt-7">
              <div>
                <dt className="font-sans text-[9px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[10px]">Years</dt>
                <dd className="mt-1 font-serif text-[26px] text-charcoal-500 sm:text-[30px]">
                  <Counter value={20} suffix="+" />
                </dd>
              </div>
              <div>
                <dt className="font-sans text-[9px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[10px]">Generations</dt>
                <dd className="mt-1 font-serif text-[26px] text-charcoal-500 sm:text-[30px]">III</dd>
              </div>
              <div>
                <dt className="font-sans text-[9px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[10px]">Referrals</dt>
                <dd className="mt-1 font-serif text-[26px] text-charcoal-500 sm:text-[30px]">
                  <Counter value={85} suffix="%" />
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal as="div" delay={200} className="relative lg:col-span-7">
          <div className="img-frame parallax-slow aspect-[4/3] w-full lg:aspect-[5/6]" ref={imageRef} data-clip-reveal>
            <Image
              src="/images/projects/kitchens/kitchen-galam-01.jpg"
              alt="Luxury black-cabinetry kitchen with marble waterfall island, by Creative Remodeling and Design in Marlton, NJ"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 56vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-500/40 via-transparent to-transparent" aria-hidden />
            <div className="absolute inset-0 marble-grain" aria-hidden />
            <span className="absolute right-3 top-3 inline-flex items-center gap-2 bg-charcoal-500/85 px-2.5 py-1 font-sans text-[9px] uppercase tracking-eyebrow text-ivory backdrop-blur-sm sm:right-5 sm:top-5 sm:px-3 sm:py-1.5 sm:text-[10px]">
              <span className="block h-1.5 w-1.5 rounded-full bg-gold-300" />
              Marlton build, 2025
            </span>
          </div>

          <figure className="mx-3 -mt-10 max-w-[20rem] border-l-2 border-gold-400 bg-ivory/95 px-4 py-3.5 shadow-soft-lg backdrop-blur-sm sm:mx-0 sm:px-5 sm:py-4 lg:absolute lg:bottom-6 lg:left-6 lg:mt-0 lg:max-w-[18rem]">
            <blockquote className="font-serif text-[16px] leading-snug text-charcoal-500 sm:text-[18px]">
              &ldquo;Joe showed up regularly to check on projects. He wanted us to be happy and worked to make it so.&rdquo;
            </blockquote>
            <figcaption className="mt-2.5 font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300 sm:mt-3 sm:text-[11px]">
              Merideth D. · Marlton, NJ
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <a
        href="#design‑build"
        aria-label="Scroll to next section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-charcoal-300 transition-colors hover:text-gold-400 lg:flex"
      >
        <span className="font-sans text-[10px] uppercase tracking-eyebrow">Scroll</span>
        <span className="scroll-cue block h-8 w-px bg-gold-400/70" />
      </a>
    </section>
  );
}

export default Hero;
