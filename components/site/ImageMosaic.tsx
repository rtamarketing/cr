import Image from "next/image";

const tiles = [
  { src: "/images/projects/kitchens/kitchen-cooke-01.jpg", alt: "Bright kitchen with stone island", span: "tall" },
  { src: "/images/projects/bathrooms/bathroom-silvestri-02.jpg", alt: "Primary bathroom detail" },
  { src: "/images/projects/additions/addition-tu-01.jpg", alt: "Butler's pantry with brass" },
  { src: "/images/projects/kitchens/kitchen-silvestri-04.jpg", alt: "Architectural kitchen", span: "wide" },
  { src: "/images/projects/basements/basement-silvestri-01.jpg", alt: "Finished basement bar" },
  { src: "/images/projects/additions/addition-silvestri-02.jpg", alt: "Master suite addition" },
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
          Six rooms,
          <br />
          <span className="italic text-gold-400">one continuous standard.</span>
        </h2>
        <p className="mt-5 max-w-xl font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mx-auto sm:mt-6">
          Every Creative Remodeling project carries the same finish discipline. Cabinetry, stone, hardware, lighting and trim chosen at the same table, by the same eye.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-2 sm:mt-12 sm:gap-3 lg:grid-cols-4 lg:gap-4">
        {tiles.map((t, i) => (
          <a
            key={t.src}
            href="/portfolio"
            data-reveal
            data-reveal-delay={Math.min((i % 4) * 100, 300)}
            className={`image-zoom group relative block overflow-hidden border border-charcoal-100/60 shadow-soft transition-shadow duration-500 hover:shadow-soft-lg ${
              t.span === "tall" ? "row-span-2 aspect-[3/4] lg:col-span-1" : t.span === "wide" ? "col-span-2 aspect-[16/10]" : "aspect-square"
            }`}
          >
            <Image
              src={t.src}
              alt={t.alt}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-500/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
            <span className="pointer-events-none absolute bottom-3 left-3 right-3 translate-y-2 font-sans text-[10px] uppercase tracking-eyebrow text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="block h-px w-6 bg-gold-300" /> View portfolio →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default ImageMosaic;
