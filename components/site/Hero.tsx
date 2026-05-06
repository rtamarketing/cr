import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ivory">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-1/4 -z-10 hidden h-[520px] w-[520px] rounded-full bg-gold-50 blur-3xl lg:block" />
      <div aria-hidden className="diag-stripe pointer-events-none absolute inset-x-0 top-0 -z-10 h-16 opacity-50 sm:h-24 sm:opacity-60" />

      <div className="container-site grid gap-10 pb-16 pt-8 sm:gap-12 sm:pb-24 sm:pt-10 lg:grid-cols-12 lg:gap-16 lg:pb-32 lg:pt-14">
        <div className="relative z-10 flex flex-col justify-center lg:col-span-5">
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 self-start border border-charcoal-100/80 bg-ivory px-3 py-1.5 sm:mb-7 sm:gap-3">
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
              Cherry Hill, NJ · Est. 2007
            </p>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-6 break-words text-[30px] leading-[1.06] sm:mt-7 sm:text-[44px] sm:leading-[1.04] lg:text-[60px] xl:text-[68px]">
              Three generations
              <br />
              of craftsmen.
              <br />
              <span className="italic text-charcoal-400">One team — </span>
              <span className="italic text-gold-400">from concept</span>
              <br className="sm:hidden" />
              <span className="italic text-gold-400"> to completion.</span>
            </h1>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-6 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-7 sm:text-[16px]">
              We&rsquo;re a family-run design-build studio in South Jersey. Your kitchen, your addition, your whole first floor — drawn at our table, planned by our project manager, built by our crew. No handoffs. No surprises.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center">
              <a href="/contact" className="btn-primary w-full sm:w-auto">
                Schedule a Showroom Visit
              </a>
              <a href="#featured" className="btn-ghost self-start sm:self-center">
                See Recent Work
                <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden>
                  <path d="M1 5h15m0 0L12 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </Reveal>

          <Reveal delay={380}>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-charcoal-100/60 pt-7 sm:mt-12 sm:gap-6 sm:pt-8">
              <div>
                <dt className="font-sans text-[9px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[10px]">Years</dt>
                <dd className="mt-1 font-serif text-[24px] text-charcoal-500 sm:text-[28px]">20+</dd>
              </div>
              <div>
                <dt className="font-sans text-[9px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[10px]">Generations</dt>
                <dd className="mt-1 font-serif text-[24px] text-charcoal-500 sm:text-[28px]">III</dd>
              </div>
              <div>
                <dt className="font-sans text-[9px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[10px]">Projects</dt>
                <dd className="mt-1 font-serif text-[24px] text-charcoal-500 sm:text-[28px]">600+</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal as="div" delay={200} className="relative lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-charcoal-100/60 lg:aspect-[5/6]">
            <Image
              src="/images/hero-kitchen-warm.jpg"
              alt="Custom kitchen renovation with hand-built white cabinetry, granite island and pendant lighting — built by Creative Remodeling and Design, Cherry Hill, NJ"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 56vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-500/40 via-transparent to-transparent" aria-hidden />
            <span className="absolute right-3 top-3 inline-flex items-center gap-2 bg-charcoal-500/85 px-2.5 py-1 font-sans text-[9px] uppercase tracking-eyebrow text-ivory sm:right-5 sm:top-5 sm:px-3 sm:py-1.5 sm:text-[10px]">
              <span className="block h-1.5 w-1.5 rounded-full bg-gold-300" />
              Cherry Hill build · 2026
            </span>
          </div>

          <figure className="mx-3 -mt-10 max-w-[20rem] border-l-2 border-gold-400 bg-ivory/95 px-4 py-3.5 shadow-edge backdrop-blur-sm sm:mx-0 sm:px-5 sm:py-4 lg:absolute lg:bottom-6 lg:left-6 lg:mt-0 lg:max-w-[18rem]">
            <blockquote className="font-serif text-[16px] leading-snug text-charcoal-500 sm:text-[18px]">
              &ldquo;Joe showed up regularly to check on projects. He wanted us to be happy and worked to make it so.&rdquo;
            </blockquote>
            <figcaption className="mt-2.5 font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300 sm:mt-3 sm:text-[11px]">
              Merideth D. — Marlton, NJ
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <a
        href="#design-build"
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
