import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import CTABand from "@/components/site/CTABand";
import ServiceAreaTowns from "@/components/site/ServiceAreaTowns";

export const metadata: Metadata = {
  title: "Service Area. Cherry Hill, Voorhees, Moorestown, Marlton and Mt Laurel",
  description:
    "Creative Remodeling and Design serves Cherry Hill, Voorhees, Moorestown, Marlton, Mt Laurel and the surrounding South Jersey towns. Headquartered in Cherry Hill, NJ.",
  alternates: { canonical: "/service-area" },
};

const towns = [
  {
    name: "Cherry Hill",
    href: "/service-area/cherry-hill",
    note: "Headquarters and showroom. Most jobs land within ten minutes of the studio.",
    tag: "HQ",
  },
  {
    name: "Voorhees",
    href: "/service-area/voorhees",
    note: "Sister town. We have been working in Voorhees as long as we have been working in Cherry Hill.",
    tag: "Active",
  },
  {
    name: "Moorestown",
    href: "/service-area/moorestown",
    note: "Older homes that ask for period-correct trim, rooflines and detail.",
    tag: "Historic",
  },
  {
    name: "Marlton",
    href: "/service-area/marlton",
    note: "Kitchen and first-floor work in Evesham&rsquo;s established neighborhoods.",
    tag: "Kitchens",
  },
  {
    name: "Mt Laurel",
    href: "/service-area/mt-laurel",
    note: "Whole-home renovations of 1980s and 1990s builds that have outgrown their original plan.",
    tag: "Whole-home",
  },
  {
    name: "Evesham",
    href: "/service-area/marlton",
    note: "Neighbor and frequent build site for additions and basement work.",
    tag: "Additions",
  },
];

export default function ServiceAreaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Where We Build"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/service-area", label: "Service Area" },
        ]}
        title={
          <>
            Rooted in Cherry Hill,{" "}
            <span className="italic text-gold-400">at home across South Jersey.</span>
          </>
        }
        lede="Our office and showroom sit in the middle of Cherry Hill, New Jersey. Most of the homes we build in are within a thirty-minute radius. Voorhees, Moorestown, Evesham, Marlton, Mt Laurel. Close enough that our crew is on site by 8 a.m. and the project manager is there by lunch."
        image={{ src: "/images/projects/kitchens/kitchen-galam-01.jpg", alt: "A finished Creative Remodeling kitchen in South Jersey" }}
      />

      <ServiceAreaTowns />

      <section className="container-site py-10 sm:py-16 lg:py-20">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {towns.map((t, i) => (
            <a
              key={t.href + i}
              href={t.href}
              data-reveal
              data-reveal-delay={Math.min((i % 3) * 120, 400)}
              className="group tilt-card relative flex min-h-[220px] flex-col gap-3 rounded-2xl border border-charcoal-100/60 bg-ivory p-6 shadow-soft hover:shadow-soft-lg sm:min-h-[240px] sm:p-7"
            >
              <span className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-500">
                {i === 0 ? "Headquartered in" : t.tag}
              </span>
              <h2 className="font-serif text-[24px] leading-tight text-charcoal-500 sm:text-[26px]">
                {t.name}
                {i === 0 && <span className="text-charcoal-300">, NJ</span>}
              </h2>
              <p
                className="font-sans text-[14px] leading-[1.6] text-charcoal-300 sm:leading-[1.65]"
                dangerouslySetInnerHTML={{ __html: t.note }}
              />
              <span className="mt-auto inline-flex items-center gap-2 pt-3 font-sans text-[11px] uppercase tracking-eyebrow text-charcoal-500 group-hover:text-gold-400">
                <span className="border-b border-gold-400 pb-1">Read more</span>
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
                  <path d="M1 5h12m0 0L9 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-10 grid gap-8 sm:mt-12 lg:grid-cols-3 lg:gap-10">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              Presence
            </p>
            <p className="mt-3 font-sans text-[14px] leading-[1.7] text-charcoal-300">
              Joe is on active projects regularly, often more than once a day, because the drive between them is measured in minutes rather than counties.
            </p>
          </div>
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              Responsiveness
            </p>
            <p className="mt-3 font-sans text-[14px] leading-[1.7] text-charcoal-300">
              Questions, selections, and site decisions do not wait, because our project managers and trades are working inside the same corridor as your home.
            </p>
          </div>
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              Relationships
            </p>
            <p className="mt-3 font-sans text-[14px] leading-[1.7] text-charcoal-300">
              The tradespeople on your project are the same ones who have worked alongside Joe for a decade or more. They are local, they are accountable.
            </p>
          </div>
        </div>

        <p className="mt-10 max-w-2xl font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:leading-[1.75]">
          Outside that radius? Tell us about the project. We have drawn for clients down the shore and built additions in towns we had never been to before. Distance is not the deciding factor. Fit is.
        </p>
      </section>

      <CTABand
        eyebrow="Schedule a Visit"
        title={
          <>
            Working in another
            <br />
            <span className="italic text-gold-200">South Jersey town?</span>
          </>
        }
        body="Tell us where the home is. We will be honest about whether we can build the project well, and if we cannot, we will tell you who can."
      />
    </>
  );
}
