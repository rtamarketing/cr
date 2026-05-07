import Image from "next/image";

const marqueeImages: { src: string; alt: string; tag: string }[] = [
  { src: "/images/projects/kitchens/kitchen-galam-01.jpg", alt: "Black cabinetry kitchen with marble waterfall and gold pendants", tag: "Kitchen / Marlton" },
  { src: "/images/projects/bathrooms/bathroom-galam-01.jpg", alt: "Marble primary bath with freestanding tub and chandelier", tag: "Bathroom / Marlton" },
  { src: "/images/projects/kitchens/kitchen-cotardo-03.jpg", alt: "Luxury kitchen with chandelier and marble waterfall", tag: "Kitchen / Voorhees" },
  { src: "/images/projects/kitchens/kitchen-meadows-01.jpg", alt: "Luxury kitchen with marble island and dark hood", tag: "Kitchen / Cherry Hill" },
  { src: "/images/projects/bathrooms/bathroom-tober-01.jpg", alt: "Primary bath with marble shower bench", tag: "Bathroom / Voorhees" },
  { src: "/images/projects/kitchens/kitchen-cotardo-01.jpg", alt: "Luxury marble waterfall island kitchen", tag: "Kitchen / Voorhees" },
  { src: "/images/projects/kitchens/kitchen-kim-01.jpg", alt: "White modern kitchen with marble waterfall", tag: "Kitchen / Moorestown" },
  { src: "/images/projects/additions/addition-tu-01.jpg", alt: "Butler's pantry with brass hardware", tag: "Pantry / Mt Laurel" },
  { src: "/images/projects/kitchens/kitchen-shapiro-detail.jpg", alt: "Marble backsplash with pot filler", tag: "Detail / Voorhees" },
  { src: "/images/projects/basements/basement-silvestri-01.jpg", alt: "Finished basement with stone fireplace", tag: "Basement / Marlton" },
  { src: "/images/projects/kitchens/kitchen-holmes-01.jpg", alt: "Sage green cabinetry kitchen", tag: "Kitchen / Mt Laurel" },
  { src: "/images/projects/bathrooms/bathroom-tober-02.jpg", alt: "Primary bath with double vanity", tag: "Bathroom / Voorhees" },
  { src: "/images/projects/kitchens/kitchen-cooke-01.jpg", alt: "White cabinetry kitchen with stone island", tag: "Kitchen / Cherry Hill" },
  { src: "/images/projects/additions/addition-tu-03.jpg", alt: "Modern kitchen with black hood and marble", tag: "First Floor / Mt Laurel" },
];

const marqueeSet = [...marqueeImages, ...marqueeImages];

export function ImageMarquee() {
  return (
    <section
      aria-label="Recent renovations"
      className="relative overflow-hidden border-y border-charcoal-100/60 bg-ivory-200/30 py-8 sm:py-10"
    >
      <div className="container-site mb-6 flex items-baseline justify-between">
        <p className="eyebrow flex items-center gap-3">
          <span className="gold-rule" aria-hidden />
          Recent Builds
        </p>
        <p className="font-sans text-[11px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[12px]">
          South Jersey · 2024–2025
        </p>
      </div>

      <div className="relative">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ivory-200/80 to-transparent sm:w-32" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ivory-200/80 to-transparent sm:w-32" />

        <div className="marquee-track flex w-max gap-3 sm:gap-4">
          {marqueeSet.map((img, i) => (
            <a
              key={i}
              href="/portfolio"
              className="image-zoom group relative block h-[240px] w-[200px] shrink-0 overflow-hidden border border-charcoal-100/60 shadow-soft transition-shadow duration-500 hover:shadow-soft-lg sm:h-[300px] sm:w-[260px] lg:h-[340px] lg:w-[300px]"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 260px, 200px"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-500/60 via-transparent to-transparent" aria-hidden />
              <span className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-ivory">
                <span className="font-serif text-[12px] uppercase tracking-eyebrow opacity-90 sm:text-[13px]">{img.tag}</span>
                <span className="text-[14px] opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden>→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ImageMarquee;
