"use client";

import Image from "next/image";
import { useState } from "react";

const towns = [
  {
    name: "Cherry Hill",
    href: "/service-area/cherry-hill",
    note: "Headquarters and showroom. Most jobs land within ten minutes of the studio.",
    tag: "HQ",
    image: "/images/projects/kitchens/kitchen-meadows-01.jpg",
    counts: { years: 18, projects: 240 },
  },
  {
    name: "Voorhees",
    href: "/service-area/voorhees",
    note: "Sister town. We have been working in Voorhees as long as we have been working in Cherry Hill.",
    tag: "Active",
    image: "/images/projects/bathrooms/bathroom-tober-01.jpg",
    counts: { years: 16, projects: 180 },
  },
  {
    name: "Moorestown",
    href: "/service-area/moorestown",
    note: "Older homes that ask for period-correct trim, rooflines and detail.",
    tag: "Historic",
    image: "/images/projects/kitchens/kitchen-kim-01.jpg",
    counts: { years: 14, projects: 95 },
  },
  {
    name: "Marlton",
    href: "/service-area/marlton",
    note: "Kitchen and first-floor work in Evesham&rsquo;s established neighborhoods.",
    tag: "Kitchens",
    image: "/images/projects/kitchens/kitchen-galam-01.jpg",
    counts: { years: 14, projects: 78 },
  },
  {
    name: "Mt Laurel",
    href: "/service-area/mt-laurel",
    note: "Whole-home renovations of 1980s and 1990s builds that have outgrown their original plan.",
    tag: "Whole-home",
    image: "/images/projects/kitchens/kitchen-holmes-01.jpg",
    counts: { years: 12, projects: 60 },
  },
  {
    name: "Evesham",
    href: "/service-area/marlton",
    note: "Neighbor and frequent build site for additions and basement work.",
    tag: "Additions",
    image: "/images/projects/additions/addition-tu-01.jpg",
    counts: { years: 10, projects: 42 },
  },
];

export function ServiceAreaTowns() {
  const [hovered, setHovered] = useState(0);
  const active = towns[hovered];

  return (
    <section className="relative isolate overflow-hidden bg-charcoal-500 py-12 text-ivory sm:py-20 lg:py-24">
      {/* Animated background image that switches per town */}
      <div className="absolute inset-0 -z-10">
        {towns.map((t, i) => (
          <Image
            key={t.name}
            src={t.image}
            alt=""
            fill
            sizes="100vw"
            className={`object-cover transition-opacity duration-1000 ${
              i === hovered ? "opacity-30" : "opacity-0"
            }`}
            priority={i === 0}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-500/85 via-charcoal-500/95 to-charcoal-500" aria-hidden />
      </div>

      <div className="container-site">
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12" data-reveal>
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-ivory/70">
              <span className="block h-px w-12 bg-gold-300" aria-hidden />
              Six Towns. One Studio.
            </p>
            <h2 className="balance mt-4 font-serif text-[32px] leading-[1.05] text-ivory sm:mt-5 sm:text-[40px] lg:text-[52px]">
              Hover a town,
              <br />
              <span className="italic text-gold-200">see what we&rsquo;ve built there.</span>
            </h2>
          </div>
          <p className="font-sans text-[15px] leading-[1.7] text-ivory/70 sm:text-[16px] lg:col-span-5">
            Our project management and installation work is intentionally focused on the corridor between Cherry Hill and Mt Laurel. Close enough that the project manager can be on your site by lunch.
          </p>
        </div>

        <div className="mt-12 grid gap-px border border-ivory/10 lg:grid-cols-12" data-reveal data-reveal-delay="200">
          <ul className="bg-charcoal-500 lg:col-span-7">
            {towns.map((t, i) => {
              const isActive = i === hovered;
              return (
                <li key={t.name} className="border-b border-ivory/10 last:border-b-0">
                  <a
                    href={t.href}
                    onMouseEnter={() => setHovered(i)}
                    onFocus={() => setHovered(i)}
                    className="group flex items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-ivory/[0.04] sm:px-7 sm:py-6"
                  >
                    <span className="flex min-w-0 flex-1 items-center gap-5 sm:gap-7">
                      <span
                        className={`font-serif text-[12px] uppercase tracking-eyebrow transition-colors sm:text-[14px] ${
                          isActive ? "text-gold-300" : "text-ivory/40"
                        }`}
                      >
                        / 0{i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-serif text-[24px] leading-tight text-ivory sm:text-[28px] lg:text-[34px]">
                          {t.name}
                        </span>
                        <span
                          className="mt-1 block max-w-md truncate font-sans text-[12px] text-ivory/55 sm:text-[13px]"
                          dangerouslySetInnerHTML={{ __html: t.note }}
                        />
                      </span>
                    </span>
                    <span
                      className={`shrink-0 font-sans text-[18px] transition-all sm:text-[20px] ${
                        isActive ? "translate-x-1 text-gold-300" : "text-ivory/30"
                      }`}
                      aria-hidden
                    >
                      →
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden bg-charcoal-600/40 lg:col-span-5 lg:block">
            <div className="relative h-full min-h-[400px]">
              {towns.map((t, i) => (
                <Image
                  key={t.name + "-pv"}
                  src={t.image}
                  alt=""
                  fill
                  sizes="40vw"
                  className={`object-cover transition-all duration-700 ${
                    i === hovered ? "opacity-100 scale-100" : "opacity-0 scale-105"
                  }`}
                />
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-500/65 via-transparent to-charcoal-500/15" aria-hidden />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-200 sm:text-[11px]">
                  {active.tag}
                </p>
                <p className="mt-2 font-serif text-[24px] text-ivory sm:text-[28px]">
                  {active.name}
                </p>
                <div className="mt-4 flex items-baseline gap-6 border-t border-ivory/15 pt-4 sm:gap-8">
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-eyebrow text-ivory/55 sm:text-[11px]">Years</p>
                    <p className="mt-0.5 font-serif text-[20px] text-ivory sm:text-[24px]">{active.counts.years}+</p>
                  </div>
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-eyebrow text-ivory/55 sm:text-[11px]">Builds</p>
                    <p className="mt-0.5 font-serif text-[20px] text-ivory sm:text-[24px]">{active.counts.projects}+</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceAreaTowns;
