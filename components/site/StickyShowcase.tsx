import Image from "next/image";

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
  return (
    <section
      aria-labelledby="showcase-heading"
      className="relative bg-charcoal-500 py-12 text-ivory sm:py-20 lg:py-24"
    >
      <div className="container-site">
        <div className="max-w-3xl" data-reveal>
          <p className="eyebrow flex items-center gap-3 text-ivory/70">
            <span className="block h-px w-12 bg-gold-300" aria-hidden />
            How We Work
          </p>
          <h2
            id="showcase-heading"
            className="balance mt-4 font-serif text-[28px] leading-[1.08] text-ivory sm:mt-5 sm:text-[40px] lg:text-[48px]"
          >
            One project. <span className="italic text-gold-200">Four chapters.</span>
            <br />
            <span className="text-ivory">Zero handoffs.</span>
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {chapters.map((c, i) => (
            <article
              key={c.n}
              data-rise
              data-reveal-delay={Math.min(i * 120, 400)}
              className="image-cinematic group relative flex flex-col overflow-hidden border border-ivory/10 bg-charcoal-600/40 shadow-soft-lg transition-shadow duration-500 hover:shadow-soft-lg"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-500/85 via-charcoal-500/30 to-transparent" aria-hidden />
                <span className="absolute left-5 top-5 font-serif text-[40px] leading-none text-gold-300/85 sm:text-[48px]">
                  {c.n}
                </span>
                <div className="absolute inset-x-5 bottom-5">
                  <p className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-200 sm:text-[11px]">
                    {c.pillar}
                  </p>
                  <h3 className="balance mt-2 font-serif text-[22px] leading-tight text-ivory sm:text-[24px]">
                    {c.title}
                  </h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col px-5 py-5 sm:px-6 sm:py-6">
                <p className="font-sans text-[14px] leading-[1.7] text-ivory/75 sm:text-[15px]">
                  {c.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StickyShowcase;
