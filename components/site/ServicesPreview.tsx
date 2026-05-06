import Image from "next/image";

type Service = {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  span?: "wide" | "tall" | "default";
};

const services: Service[] = [
  {
    number: "01",
    title: "Kitchen Renovations",
    description:
      "From a tired galley to the room your family lives in. Custom cabinetry, hand-picked stone, lighting that flatters everything you cook.",
    image: "/images/project-modern-island.jpg",
    imageAlt: "Modern kitchen with deep navy island, marble countertops and pendant lighting",
    href: "/services/kitchen-renovations",
    span: "tall",
  },
  {
    number: "02",
    title: "First-Floor Renovations",
    description:
      "Open the wall, take down the dropped ceiling, and let the rooms breathe. We re-plan how the whole floor lives.",
    image: "/images/project-marble-foyer.jpg",
    imageAlt: "Bright two-story foyer with arched window, double doors and polished marble floor",
    href: "/services/first-floor",
  },
  {
    number: "03",
    title: "Home Additions",
    description:
      "Sunroom, playroom, home office, dining room, garage. A new wing built so it looks like it always belonged.",
    image: "/images/hero-kitchen-warm.jpg",
    imageAlt: "Warm kitchen extension with custom millwork, granite counters and pendant lighting",
    href: "/services/home-additions",
  },
  {
    number: "04",
    title: "Basement Remodeling",
    description:
      "Dry, warm, finished. A floor of usable square footage that doesn\u2019t feel like a basement when you\u2019re standing in it.",
    image: "/images/project-bathroom.jpg",
    imageAlt: "Finished interior space with marble tile, modern fixtures and warm lighting",
    href: "/services/basement",
  },
  {
    number: "05",
    title: "Roofing",
    description:
      "Architectural shingle, copper detailing, full tear-off and replacement. Built to outlast the next two owners.",
    image: "/images/project-marble-foyer.jpg",
    imageAlt: "Architectural detailing on a custom-built home",
    href: "/services/roofing",
  },
];

export function ServicesPreview() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-ivory-200/40 py-16 sm:py-24 lg:py-32">
      <div className="container-site">
        <div className="grid items-end gap-7 sm:gap-8 lg:grid-cols-12 lg:gap-16">
          <header className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              What We Build
            </p>
            <h2 id="services-heading" className="mt-5 text-[32px] leading-[1.05] sm:mt-6 sm:text-[44px] lg:text-[52px]">
              Larger projects, <span className="italic text-gold-400">handled in full.</span>
            </h2>
          </header>
          <p className="font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:text-[16px] sm:leading-[1.75] lg:col-span-5">
            We focus on the rooms families spend their lives in — kitchens, additions, whole first floors. Every project is drawn at our table, modeled in 3D in our showroom, and built by the same crew that signed for the materials.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative flex flex-col overflow-hidden border border-charcoal-100/60 bg-ivory transition-colors hover:bg-ivory-200/40"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 font-serif text-[16px] text-ivory drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] sm:left-5 sm:top-5 sm:text-[18px]">
                  / {service.number}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 px-5 pb-6 pt-5 sm:px-6 sm:pb-7">
                <h3 className="font-serif text-[22px] leading-tight text-charcoal-500">
                  {service.title}
                </h3>
                <p className="font-sans text-[14px] leading-[1.6] text-charcoal-300">
                  {service.description}
                </p>
                <a
                  href={service.href}
                  className="mt-auto inline-flex items-center gap-2 pt-3 font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-500 transition-colors hover:text-gold-400"
                >
                  <span className="border-b border-gold-400 pb-1">Explore</span>
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
                    <path d="M1 5h12m0 0L9 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </article>
          ))}

          <a
            href="/services"
            aria-label="View all services"
            className="group relative flex flex-col justify-between border border-charcoal-100/60 bg-ivory-200/50 px-6 py-7 transition-colors hover:bg-ivory-200/80 sm:px-7 sm:py-8"
          >
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              The Full Catalog
            </p>
            <div className="mt-10 sm:mt-14">
              <h3 className="font-serif text-[24px] leading-tight text-charcoal-500 sm:text-[28px]">
                See every renovation
                <br />
                <span className="italic text-gold-400">we&rsquo;re built for.</span>
              </h3>
              <span className="mt-6 inline-flex items-center gap-2 font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-500 transition-colors group-hover:text-gold-400 sm:mt-7">
                <span className="border-b border-gold-400 pb-1">View all services</span>
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
                  <path d="M1 5h12m0 0L9 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

export default ServicesPreview;
