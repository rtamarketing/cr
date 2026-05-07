import Image from "next/image";

const tiles = [
  { src: "/images/projects/kitchens/kitchen-cooke-01.jpg", alt: "Bright kitchen with stone island", span: "tall", tag: "Kitchen" },
  { src: "/images/projects/kitchens/kitchen-cotardo-01.jpg", alt: "Marble waterfall island kitchen", tag: "Kitchen" },
  { src: "/images/projects/additions/addition-tu-01.jpg", alt: "Butler's pantry with brass hardware", tag: "Pantry" },
  { src: "/images/projects/kitchens/kitchen-cotardo-02.jpg", alt: "Architectural kitchen with marble waterfall", span: "wide", tag: "Kitchen" },
  { src: "/images/projects/basements/basement-silvestri-01.jpg", alt: "Finished basement with stone fireplace", tag: "Basement" },
  { src: "/images/projects/kitchens/kitchen-silvestri-01.jpg", alt: "White kitchen with brass pendants", tag: "Kitchen" },
];

export function ImageMosaic() {
  return (
    <section className="container-site py-12 sm:py-20 lg:py-24">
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

      <div className="mt-10 grid grid-cols-2 grid-rows-3 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2 lg:gap-5">
        {tiles.map((t, i) => (
          <a
            key={t.src + i}
            href="/portfolio"
            data-reveal
            data-reveal-delay={Math.min((i % 4) * 100, 300)}
            className={`image-zoom group relative block overflow-hidden border border-charcoal-100/60 shadow-soft transition-shadow duration-500 hover:shadow-soft-lg ${
              t.span === "tall"
                ? "row-span-2 lg:row-span-2 lg:col-span-1"
                : t.span === "wide"
                ? "col-span-2 lg:col-span-2"
                : "col-span-1"
            }`}
          >
            <div className="relative h-full w-full" style={{ minHeight: t.span === "tall" ? 0 : "200px" }}>
              <Image
                src={t.src}
                alt={t.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-500/65 via-charcoal-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
            <span className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-end justify-between text-ivory">
              <span className="translate-y-2 font-sans text-[10px] uppercase tracking-eyebrow opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="block h-px w-6 bg-gold-300" /> {t.tag} · View portfolio →
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default ImageMosaic;
