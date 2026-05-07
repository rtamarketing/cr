"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const chapters = [
  {
    n: "I",
    title: "Drawn at the table.",
    body: "Every project starts inside our Cherry Hill showroom. We sit down with you, sort scope from wish-list, and translate a half-formed idea into a 3D walkthrough you can trust before any material is ordered.",
    image: "/images/projects/kitchens/kitchen-cotardo-01.jpg",
    pillar: "Discovery & Design",
  },
  {
    n: "II",
    title: "Modeled in 3D.",
    body: "You walk through your future kitchen, addition, or first floor on the showroom modeling table. Every cabinet door, every stone slab, every pendant. Decisions get easier when they happen in the room with you.",
    image: "/images/projects/kitchens/kitchen-meadows-01.jpg",
    pillar: "Visualisation",
  },
  {
    n: "III",
    title: "Built by our crew.",
    body: "Our team shows up at 8 a.m. and works the day. One project manager, one accountable phone call, one signature on the drawings. Joe on site every working day. Cleanup before sundown.",
    image: "/images/projects/kitchens/kitchen-galam-01.jpg",
    pillar: "Construction",
  },
  {
    n: "IV",
    title: "Finished with care.",
    body: "Final walkthrough, written punch list, every item closed before we leave. Six-month follow-up included. We are still answering the phone two years later, because reputation gets built that way.",
    image: "/images/projects/kitchens/kitchen-kim-01.jpg",
    pillar: "Final Reveal",
  },
];

export function StickyShowcase() {
  const [active, setActive] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const idx = Number((visible.target as HTMLElement).dataset.idx);
          if (!Number.isNaN(idx)) setActive(idx);
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: [0.1, 0.4, 0.7] }
    );
    sectionRefs.current.forEach((s) => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="showcase-heading"
      className="relative bg-charcoal-500 text-ivory"
    >
      <div className="container-site pt-12 sm:pt-20 lg:pt-24">
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-ivory/70">
              <span className="block h-px w-12 bg-gold-300" aria-hidden />
              How We Work
            </p>
            <h2 id="showcase-heading" className="balance mt-4 font-serif text-[28px] leading-[1.08] text-ivory sm:mt-5 sm:text-[40px] lg:text-[48px]">
              One project. <span className="italic text-gold-200">Four chapters.</span>
              <br />
              <span className="text-ivory">Zero handoffs.</span>
            </h2>
          </div>
          <p className="max-w-md font-sans text-[15px] leading-[1.7] text-ivory/70 sm:text-[16px] lg:col-span-5">
            Scroll through the four phases of a Creative Remodeling project, the way they actually unfold in your home.
          </p>
        </div>
      </div>

      <div className="container-site mt-10 grid gap-10 pb-12 sm:mt-14 sm:pb-20 lg:grid-cols-12 lg:gap-12 lg:pb-24">
        {/* Left: scrolling text */}
        <div className="lg:col-span-6">
          {chapters.map((c, i) => (
            <article
              key={c.n}
              data-idx={i}
              ref={(el) => {
                sectionRefs.current[i] = el;
              }}
              className="flex min-h-[60vh] flex-col justify-center border-b border-ivory/10 py-10 last:border-b-0 sm:min-h-[70vh] sm:py-14"
            >
              <p className="font-serif text-[60px] leading-none text-gold-300/70 sm:text-[80px]">{c.n}</p>
              <p className="mt-3 font-sans text-[10px] uppercase tracking-eyebrow text-gold-200 sm:text-[11px]">
                {c.pillar}
              </p>
              <h3 className="balance mt-3 font-serif text-[28px] leading-[1.1] text-ivory sm:mt-4 sm:text-[36px] lg:text-[44px]">
                {c.title}
              </h3>
              <p className="mt-5 max-w-md font-sans text-[15px] leading-[1.8] text-ivory/80 sm:mt-6 sm:text-[16px] sm:leading-[1.85]">
                {c.body}
              </p>
            </article>
          ))}
        </div>

        {/* Right: sticky image stack */}
        <div className="hidden lg:col-span-6 lg:block">
          <div className="sticky top-24 h-[calc(100vh-8rem)]">
            <div className="relative h-full w-full overflow-hidden border border-ivory/10 shadow-soft-lg">
              {chapters.map((c, i) => (
                <Image
                  key={c.n}
                  src={c.image}
                  alt=""
                  fill
                  sizes="50vw"
                  className={`object-cover transition-all duration-1000 ease-out ${
                    i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  }`}
                  priority={i === 0}
                />
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-500/45 via-transparent to-charcoal-500/15" aria-hidden />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6 sm:p-8">
                <div>
                  <p className="font-serif text-[14px] uppercase tracking-eyebrow text-ivory/80 sm:text-[15px]">
                    Phase {chapters[active].n}
                  </p>
                  <p className="mt-1 font-serif text-[20px] text-ivory sm:text-[24px]">
                    {chapters[active].pillar}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {chapters.map((_, i) => (
                    <span
                      key={i}
                      className={`h-px transition-all duration-500 ${
                        i === active ? "w-10 bg-gold-300" : "w-5 bg-ivory/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: simple inline images */}
        <div className="grid gap-4 lg:hidden">
          {chapters.map((c) => (
            <div key={c.n} className="img-frame relative aspect-[5/4] w-full border-ivory/10">
              <Image src={c.image} alt="" fill sizes="100vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StickyShowcase;
