import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/site/PageHeader";
import CTABand from "@/components/site/CTABand";

export const metadata: Metadata = {
  title: "Services — Kitchens, Additions, First Floors & Roofing",
  description:
    "Creative Remodeling and Design is a Cherry Hill, NJ design-build firm. We focus on the work families spend their lives in: kitchens, first-floor renovations, additions, basements and roofing.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    n: "01",
    title: "Kitchen Renovations",
    blurb:
      "From a tired galley to the room your family lives in. Custom cabinetry, hand-picked stone, lighting that flatters everything you cook.",
    image: "/images/project-modern-island.jpg",
    href: "/services/kitchen-renovations",
  },
  {
    n: "02",
    title: "First-Floor Renovations",
    blurb:
      "Open the wall, take down the dropped ceiling, let the rooms breathe. We re-plan how the whole floor lives.",
    image: "/images/project-marble-foyer.jpg",
    href: "/services/first-floor",
  },
  {
    n: "03",
    title: "Home Additions",
    blurb:
      "Sunrooms, playrooms, home offices, dining rooms, garages. A new wing built so it looks like it always belonged.",
    image: "/images/hero-kitchen-warm.jpg",
    href: "/services/home-additions",
  },
  {
    n: "04",
    title: "Basement Remodeling",
    blurb:
      "Dry, warm, finished. A floor of usable square footage that doesn&rsquo;t feel like a basement when you&rsquo;re standing in it.",
    image: "/images/project-bathroom.jpg",
    href: "/services/basement",
  },
  {
    n: "05",
    title: "Roofing",
    blurb:
      "Architectural shingle, copper detailing, full tear-off and replacement. Built to outlast the next two owners.",
    image: "/images/project-marble-foyer.jpg",
    href: "/services/roofing",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
        ]}
        title={
          <>
            Five things we build,
            <br />
            <span className="italic text-gold-400">all the way through.</span>
          </>
        }
        lede="We focus on the rooms families actually spend their lives in. Every project starts at our Cherry Hill showroom — drawn at our table, modeled in 3D, built by the same crew that signed for the materials. No handoffs."
      />

      <section className="container-site py-14 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {services.map((s) => (
            <a
              key={s.n}
              href={s.href}
              className="group relative flex flex-col overflow-hidden border border-charcoal-100/60 bg-ivory transition-colors hover:bg-ivory-200/40"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 font-serif text-[16px] text-ivory drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] sm:left-5 sm:top-5 sm:text-[18px]">
                  / {s.n}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 px-6 py-6 sm:px-7 sm:py-7">
                <h2 className="font-serif text-[24px] leading-tight text-charcoal-500 sm:text-[26px]">{s.title}</h2>
                <p
                  className="font-sans text-[14px] leading-[1.6] text-charcoal-300 sm:leading-[1.65]"
                  dangerouslySetInnerHTML={{ __html: s.blurb }}
                />
                <span className="mt-auto inline-flex items-center gap-2 pt-3 font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-500 transition-colors group-hover:text-gold-400">
                  <span className="border-b border-gold-400 pb-1">Explore service</span>
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
                    <path d="M1 5h12m0 0L9 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </a>
          ))}

          <a
            href="/contact"
            aria-label="Schedule a showroom visit"
            className="group relative flex flex-col justify-between border border-charcoal-100/60 bg-ivory-200/50 px-6 py-7 transition-colors hover:bg-ivory-200/80 sm:px-7 sm:py-8"
          >
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              Start the Conversation
            </p>
            <div className="mt-10 sm:mt-14">
              <h2 className="font-serif text-[24px] leading-tight text-charcoal-500 sm:text-[28px]">
                Don&rsquo;t see your project?
                <br />
                <span className="italic text-gold-400">Let&rsquo;s talk anyway.</span>
              </h2>
              <span className="mt-6 inline-flex items-center gap-2 font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-500 transition-colors group-hover:text-gold-400 sm:mt-7">
                <span className="border-b border-gold-400 pb-1">Schedule a showroom visit</span>
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
                  <path d="M1 5h12m0 0L9 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </a>
        </div>
      </section>

      <section className="bg-ivory-200/40 py-16 sm:py-24 lg:py-32">
        <div className="container-site grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              How a Project Starts
            </p>
            <h2 className="mt-5 text-[32px] leading-[1.05] sm:mt-6 sm:text-[40px] lg:text-[48px]">
              Every project begins
              <br />
              at the <span className="italic text-gold-400">showroom table.</span>
            </h2>
            <p className="mt-6 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-7 sm:leading-[1.75]">
              Whatever room you&rsquo;re renovating, the first hour is the same. Sit down with Joe, walk through the space on the 3D modeling table, sort out scope from wish-list, and leave with a real number you can plan around.
            </p>
            <a href="/process" className="mt-7 inline-flex items-center gap-2 border-b border-gold-400 pb-1 font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-500 hover:text-gold-400 sm:mt-8">
              See the full process
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
                <path d="M1 5h12m0 0L9 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <ol className="grid gap-7 sm:gap-8 lg:col-span-7 sm:grid-cols-2">
            {[
              { n: "I", t: "Discovery", d: "60-min showroom conversation" },
              { n: "II", t: "Design", d: "Drawings, 3D walkthrough, materials" },
              { n: "III", t: "Build", d: "Demolition through final trim" },
              { n: "IV", t: "Finish", d: "Punch list, follow-up at six months" },
            ].map((s) => (
              <li key={s.n} className="border-t border-charcoal-100/60 pt-5 sm:pt-6">
                <p className="font-serif text-[32px] leading-none text-gold-400/80 sm:text-[36px]">{s.n}</p>
                <h3 className="mt-2 font-serif text-[20px] text-charcoal-500 sm:text-[22px]">{s.t}</h3>
                <p className="mt-1 font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[13px]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABand
        eyebrow="Start a project"
        title={
          <>
            Tell us which room
            <br />
            you&rsquo;re thinking about.
          </>
        }
      />
    </>
  );
}
