import Image from "next/image";

type ImageStripProps = {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: string;
  images: { src: string; alt: string; caption?: string }[];
  variant?: "ivory" | "dark";
};

export function ImageStrip({ eyebrow, title, description, images, variant = "ivory" }: ImageStripProps) {
  const isDark = variant === "dark";
  return (
    <section
      aria-label={typeof title === "string" ? title : "Image gallery"}
      className={`relative overflow-hidden py-10 sm:py-16 lg:py-20 ${
        isDark ? "bg-charcoal-500 text-ivory" : "bg-ivory"
      }`}
    >
      {(eyebrow || title || description) && (
        <div className="container-site mb-8 sm:mb-10" data-reveal>
          {eyebrow && (
            <p className={`eyebrow flex items-center gap-3 ${isDark ? "text-ivory/70" : ""}`}>
              <span className={`block h-px w-10 sm:w-12 ${isDark ? "bg-gold-300" : "bg-gold-400"}`} aria-hidden />
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className={`balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[36px] lg:text-[44px] ${isDark ? "text-ivory" : "text-charcoal-500"}`}>
              {title}
            </h2>
          )}
          {description && (
            <p className={`mt-5 max-w-2xl font-sans text-[15px] leading-[1.7] sm:mt-6 sm:text-[16px] sm:leading-[1.75] ${
              isDark ? "text-ivory/75" : "text-charcoal-300"
            }`}>
              {description}
            </p>
          )}
        </div>
      )}

      <div className="relative">
        <div aria-hidden className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r sm:w-24 ${
          isDark ? "from-charcoal-500" : "from-ivory"
        } to-transparent`} />
        <div aria-hidden className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l sm:w-24 ${
          isDark ? "from-charcoal-500" : "from-ivory"
        } to-transparent`} />

        <div className="hide-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:gap-4 sm:px-8 lg:gap-5 lg:px-12">
          {images.map((img, i) => (
            <figure
              key={i}
              data-rise
              data-reveal-delay={Math.min(i * 80, 400)}
              className={`image-cinematic group relative shrink-0 snap-center overflow-hidden border shadow-soft transition-shadow duration-500 hover:shadow-soft-lg ${
                isDark ? "border-ivory/10" : "border-charcoal-100/60"
              }`}
              style={{
                width: "min(85vw, 480px)",
                aspectRatio: "4 / 5",
              }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 480px, 85vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-500/65 via-transparent to-transparent" aria-hidden />
              {img.caption && (
                <figcaption className="absolute inset-x-4 bottom-4 text-ivory sm:inset-x-5 sm:bottom-5">
                  <span className="block h-px w-8 bg-gold-300" />
                  <span className="mt-2 block font-serif text-[14px] sm:text-[16px]">{img.caption}</span>
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ImageStrip;
