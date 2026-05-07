import Image from "next/image";

const tiles = [
  { src: "/images/projects/kitchens/kitchen-galam-01.jpg", alt: "Black cabinetry kitchen with marble waterfall island", span: "tall", tag: "Kitchen / Marlton" },
  { src: "/images/projects/bathrooms/bathroom-galam-01.jpg", alt: "Marble bathroom with freestanding tub and chandelier", tag: "Bathroom / Marlton" },
  { src: "/images/projects/kitchens/kitchen-shapiro-detail.jpg", alt: "Marble backsplash with pot filler", tag: "Detail / Voorhees" },
  { src: "/images/projects/bathrooms/bathroom-tober-01.jpg", alt: "Primary bath with marble shower bench", tag: "Bathroom / Voorhees" },
  { src: "/images/projects/basements/basement-silvestri-01.jpg", alt: "Finished basement with stone fireplace", tag: "Basement / Cherry Hill" },
  { src: "/images/projects/kitchens/kitchen-cotardo-03.jpg", alt: "Modern luxury kitchen with chandelier", span: "wide", tag: "Kitchen / Voorhees" },
];

export function ImageMosaic() {
  return (
    <section className="container-site py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-2xl text-center" data-reveal>
        <p className="eyebrow inline-flex items-center gap-3">
          <span className="gold-rule" aria-hidden />
          A Working Library
          <span className="gold-rule" aria-hidden />
        </p>
        <h2 className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[40px] lg:text-[48px]">
          Six builds,
          <br />
          <span className="italic text-gold-400">one continuous standard.</span>
        </h2>
        <p className="mt-5 max-w-xl font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mx-auto sm:mt-6">
          Every Creative Remodeling project carries the same finish discipline. Cabinetry, stone, hardware, lighting and trim chosen at the same table, by the same eye.
        </p>
      </div>

      {/* Mosaic grid:
          Mobile (2 col): Galam tall (col-span-2), Tober+Shapiro, Holmes+Silvestri, Cotardo wide (col-span-2)
          Desktop (4 col x 2 row, fixed 280px row height):
            Row 1: [Galam tall | Tober | Shapiro | Holmes]
            Row 2: [Galam tall | Silvestri | Cotardo wide ____]
      */}
      <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4 lg:gap-5 lg:[grid-auto-rows:280px]">
        {tiles.map((t, i) => (
          <a
            key={t.src + i}
            href="/portfolio"
            data-reveal
            data-reveal-delay={Math.min((i % 4) * 100, 300)}
            className={`image-cinematic group relative block overflow-hidden border border-charcoal-100/60 shadow-soft transition-shadow duration-500 hover:shadow-soft-lg ${
              t.span === "tall"
                ? "col-span-2 aspect-[4/5] lg:col-span-1 lg:row-span-2 lg:aspect-auto"
                : t.span === "wide"
                ? "col-span-2 aspect-[16/9] lg:col-span-2 lg:aspect-auto"
                : "aspect-square lg:aspect-auto"
            }`}
          >
            <Image
              src={t.src}
              alt={t.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-500/65 via-charcoal-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
            <span className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-col items-start gap-1 text-ivory sm:inset-x-4 sm:bottom-4">
              <span className="block h-px w-6 bg-gold-300 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="translate-y-2 font-sans text-[10px] uppercase tracking-eyebrow opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:text-[11px]">
                {t.tag} · View portfolio →
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default ImageMosaic;
