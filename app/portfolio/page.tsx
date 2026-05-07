import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/site/PageHeader";
import CTABand from "@/components/site/CTABand";
import LionDivider from "@/components/ui/LionDivider";

export const metadata: Metadata = {
  title: "Portfolio. Recent Renovations and Additions",
  description:
    "A selection of Creative Remodeling and Design projects across South Jersey. Before-and-after kitchens, first-floor renovations, additions, basements and bathrooms.",
  alternates: { canonical: "/portfolio" },
};

const FILTERS = [
  "All Work",
  "Kitchens",
  "Bathrooms",
  "First-Floor",
  "Additions",
  "Basements",
] as const;

const projects = [
  {
    slug: "marlton-split-level",
    image: "/images/projects/kitchens/kitchen-galam-01.jpg",
    category: "First-Floor",
    title: "A 1990s split-level, opened up from front to back",
    location: "Marlton, NJ",
    year: "2025",
    timeline: "11 weeks on site",
    sqft: "2,100 sq ft",
    materials: "White oak, black cabinetry, calacatta",
    badge: "Featured · Before / After",
  },
  {
    slug: "cotardo-kitchen",
    image: "/images/projects/kitchens/kitchen-cotardo-01.jpg",
    category: "Kitchens",
    title: "Cotardo family marble waterfall",
    location: "Voorhees, NJ",
    year: "2024",
    timeline: "10 weeks on site",
    sqft: "420 sq ft",
    materials: "Plantation shutters, marble waterfall, brass",
  },
  {
    slug: "galam-kitchen",
    image: "/images/projects/kitchens/kitchen-galam-01.jpg",
    category: "Kitchens",
    title: "Galam ultra-luxury black + brass kitchen",
    location: "Marlton, NJ",
    year: "2025",
    timeline: "12 weeks on site",
    sqft: "Whole first floor",
    materials: "Black cabinetry, marble waterfall, gold pendants",
  },
  {
    slug: "meadows-kitchen",
    image: "/images/projects/kitchens/kitchen-meadows-01.jpg",
    category: "Kitchens",
    title: "Meadows family open-plan kitchen",
    location: "Cherry Hill, NJ",
    year: "2024",
    timeline: "9 weeks on site",
    sqft: "380 sq ft",
    materials: "White shaker, marble island, dark hood",
  },
  {
    slug: "kim-kitchen",
    image: "/images/projects/kitchens/kitchen-kim-01.jpg",
    category: "Kitchens",
    title: "Kim family white modern kitchen",
    location: "Moorestown, NJ",
    year: "2024",
    timeline: "10 weeks on site",
    sqft: "First floor",
    materials: "White cabinetry, marble waterfall, oak floor",
  },
  {
    slug: "holmes-kitchen",
    image: "/images/projects/kitchens/kitchen-holmes-01.jpg",
    category: "Kitchens",
    title: "Holmes sage-green color story",
    location: "Mt Laurel, NJ",
    year: "2024",
    timeline: "11 weeks on site",
    sqft: "Galley kitchen",
    materials: "Sage cabinetry, glass tile, walnut",
  },
  {
    slug: "cooke-kitchen-bar",
    image: "/images/projects/kitchens/kitchen-cooke-01.jpg",
    category: "Kitchens",
    title: "From galley to gathering room",
    location: "Cherry Hill, NJ",
    year: "2024",
    timeline: "9 weeks on site",
    sqft: "320 sq ft",
    materials: "White shaker, granite, pendant brass",
  },
  {
    slug: "tober-bathroom",
    image: "/images/projects/bathrooms/bathroom-tober-01.jpg",
    category: "Bathrooms",
    title: "Tober primary bath with marble bench",
    location: "Voorhees, NJ",
    year: "2025",
    timeline: "6 weeks on site",
    sqft: "260 sq ft",
    materials: "Calacatta, frameless glass, dark vanity",
  },
  {
    slug: "tober-bathroom-vanity",
    image: "/images/projects/bathrooms/bathroom-tober-02.jpg",
    category: "Bathrooms",
    title: "Double vanity with grey stone",
    location: "Voorhees, NJ",
    year: "2025",
    timeline: "6 weeks on site",
    sqft: "260 sq ft",
    materials: "Grey marble, dark cabinetry, brushed nickel",
  },
  {
    slug: "tu-rear-addition",
    image: "/images/projects/additions/addition-tu-01.jpg",
    category: "Additions",
    title: "Tu butler's pantry and addition",
    location: "Mt Laurel, NJ",
    year: "2024",
    timeline: "16 weeks on site",
    sqft: "640 sq ft addition",
    materials: "White cabinetry, gold hardware, leopard runner",
  },
  {
    slug: "tu-rear-kitchen",
    image: "/images/projects/additions/addition-tu-03.jpg",
    category: "First-Floor",
    title: "Tu open-plan kitchen and dining",
    location: "Mt Laurel, NJ",
    year: "2024",
    timeline: "16 weeks on site",
    sqft: "Whole first floor",
    materials: "White marble waterfall, black hood, oak base",
  },
  {
    slug: "silvestri-basement",
    image: "/images/projects/basements/basement-silvestri-01.jpg",
    category: "Basements",
    title: "Silvestri stone-fireplace basement",
    location: "Cherry Hill, NJ",
    year: "2024",
    timeline: "12 weeks on site",
    sqft: "1,400 sq ft",
    materials: "Stone fireplace, navy millwork, oak floor",
  },
  {
    slug: "shapiro-kitchen-detail",
    image: "/images/projects/kitchens/kitchen-shapiro-02.jpg",
    category: "Kitchens",
    title: "Shapiro pro range and marble backsplash",
    location: "Voorhees, NJ",
    year: "2024",
    timeline: "10 weeks on site",
    sqft: "Pro kitchen",
    materials: "Calacatta backsplash, pot filler, double oven",
  },
  {
    slug: "silvestri-kitchen",
    image: "/images/projects/kitchens/kitchen-silvestri-01.jpg",
    category: "Kitchens",
    title: "Silvestri brass-pendant kitchen",
    location: "Cherry Hill, NJ",
    year: "2024",
    timeline: "10 weeks on site",
    sqft: "First floor",
    materials: "White shaker, marble, brass pendants",
  },
];

const stats = [
  { label: "Projects delivered", value: "600+" },
  { label: "Family-owned since", value: "2007" },
  { label: "Towns served", value: "20+" },
  { label: "Crew retention", value: "94%" },
];

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title={
          <>
            What it looked like.{" "}
            <span className="italic text-gold-400">What we built.</span>
          </>
        }
        lede="A small selection of recent Creative Remodeling projects across South Jersey. We lead with before-and-afters because the finished room only tells half the story. The other half is the room we started with."
        image={{ src: "/images/projects/kitchens/kitchen-galam-01.jpg", alt: "A finished Creative Remodeling kitchen" }}
      />

      <section aria-label="Studio statistics" className="border-y border-charcoal-100/60 bg-ivory-200/40">
        <div className="container-site grid grid-cols-2 sm:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`p-5 text-center sm:p-7 ${
                i > 0 ? "sm:border-l sm:border-charcoal-100/40" : ""
              } ${i === 1 ? "border-l border-charcoal-100/40 sm:border-l" : ""} ${
                i >= 2 ? "border-t border-charcoal-100/40 sm:border-t-0" : ""
              }`}
            >
              <p className="font-serif text-[28px] leading-none text-charcoal-500 sm:text-[36px] lg:text-[44px]">
                {s.value}
              </p>
              <p className="mt-2 font-sans text-[9px] uppercase tracking-eyebrow text-charcoal-300 sm:mt-3 sm:text-[10px]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-site py-8 sm:py-10 lg:py-12">
        <div className="flex flex-wrap items-center gap-2 border-b border-charcoal-100/60 pb-5 sm:pb-6">
          <span className="hidden font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300 sm:inline">
            Filter ·
          </span>
          {FILTERS.map((f, i) => (
            <button
              key={f}
              type="button"
              className={`px-3 py-2 font-sans text-[11px] uppercase tracking-eyebrow transition-colors sm:px-4 ${
                i === 0
                  ? "bg-charcoal-500 text-ivory"
                  : "text-charcoal-300 hover:text-charcoal-500"
              }`}
            >
              {f}
            </button>
          ))}
          <span className="basis-full pt-2 font-sans text-[11px] uppercase tracking-eyebrow text-charcoal-300 sm:ml-auto sm:basis-auto sm:pt-0 sm:text-right">
            {projects.length} of 600+ shown
          </span>
        </div>
      </section>

      <section className="container-site pb-12 lg:pb-16">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {projects.map((p, i) => (
            <a
              key={p.slug}
              href={`/portfolio/${p.slug}`}
              data-reveal
              data-reveal-delay={Math.min((i % 3) * 120, 400)}
              className="group tilt-card relative flex flex-col overflow-hidden rounded-2xl border border-charcoal-100/60 bg-ivory shadow-soft hover:shadow-soft-lg"
            >
              <div className="image-zoom relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-500/65 via-charcoal-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                {p.badge && (
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 bg-charcoal-500/85 px-2.5 py-1 font-sans text-[9px] uppercase tracking-eyebrow text-ivory backdrop-blur-sm sm:left-5 sm:top-5 sm:px-3 sm:py-1.5 sm:text-[10px]">
                    <span className="block h-1.5 w-1.5 rounded-full bg-gold-300" />
                    {p.badge}
                  </span>
                )}
                <span className="absolute right-4 top-4 bg-ivory/95 px-2.5 py-1 font-sans text-[9px] uppercase tracking-eyebrow text-charcoal-500 backdrop-blur-sm sm:right-5 sm:top-5 sm:px-3 sm:py-1.5 sm:text-[10px]">
                  {p.year}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 px-6 py-5 sm:px-7 sm:py-6">
                <p className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-500">
                  {p.category} · {p.location}
                </p>
                <h2 className="font-serif text-[20px] leading-tight text-charcoal-500 sm:text-[22px]">
                  {p.title}
                </h2>
                <dl className="mt-1 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-charcoal-100/60 pt-4 font-sans text-[11px]">
                  <div>
                    <dt className="text-[9px] uppercase tracking-eyebrow text-charcoal-200">Timeline</dt>
                    <dd className="mt-0.5 text-charcoal-500">{p.timeline}</dd>
                  </div>
                  <div>
                    <dt className="text-[9px] uppercase tracking-eyebrow text-charcoal-200">Scope</dt>
                    <dd className="mt-0.5 text-charcoal-500">{p.sqft}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-[9px] uppercase tracking-eyebrow text-charcoal-200">Palette</dt>
                    <dd className="mt-0.5 text-charcoal-300">{p.materials}</dd>
                  </div>
                </dl>
                <span className="mt-auto inline-flex items-center gap-2 pt-3 font-sans text-[11px] uppercase tracking-eyebrow text-charcoal-500 transition-colors group-hover:text-gold-400">
                  <span className="border-b border-gold-400 pb-1">Open project</span>
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
                    <path d="M1 5h12m0 0L9 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-12 sm:py-16">
        <div className="container-site">
          <LionDivider />
          <p className="mx-auto mt-6 max-w-3xl text-center font-serif text-[18px] italic leading-[1.45] text-charcoal-400 sm:mt-7 sm:text-[22px]">
            More work lives on{" "}
            <a className="link-underline not-italic text-charcoal-500" href="https://www.houzz.com/professionals/design‑build-firms/creative-remodeling-and-design-pfvwus-pf~402676355" target="_blank" rel="noreferrer">
              Houzz
            </a>{" "}
            and{" "}
            <a className="link-underline not-italic text-charcoal-500" href="https://www.instagram.com/luxurydesignbuild1/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            . The behind-the-scenes, demolition, framing, time-lapses, lives on{" "}
            <a className="link-underline not-italic text-charcoal-500" href="/process">
              our process page
            </a>
            .
          </p>
        </div>
      </section>

      <CTABand
        eyebrow="Start a Project"
        title={
          <>
            Like the work?
            <br />
            <span className="italic text-gold-200">Bring us yours.</span>
          </>
        }
      />
    </>
  );
}
