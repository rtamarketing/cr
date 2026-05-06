import type { Metadata } from "next";
import LocationTemplate from "@/components/site/LocationTemplate";

export const metadata: Metadata = {
  title: "Mt Laurel, NJ — Design-Build Renovations",
  description:
    "Whole-home renovations and additions in Mt Laurel, NJ — by Creative Remodeling and Design, the third-generation design-build firm headquartered in Cherry Hill.",
  alternates: { canonical: "/service-area/mt-laurel" },
};

export default function MtLaurelPage() {
  return (
    <LocationTemplate
      town="Mt Laurel"
      slug="mt-laurel"
      hero={{
        title: (
          <>
            Mt Laurel calls us
            <br />
            <span className="italic text-gold-400">when the whole home is ready.</span>
          </>
        ),
        lede: "Mt Laurel sits at the edge of our regular service radius. The work that brings us out here tends to be larger — whole-home renovations, additions and re-roofs on homes that have outgrown their original plan.",
        image: "/images/project-modern-island.jpg",
        imageAlt: "A whole-home kitchen renovation in Mt Laurel, NJ",
      }}
      intro={{
        headline: (
          <>
            Most Mt Laurel projects
            <br />
            <span className="italic text-gold-400">are bigger than one room.</span>
          </>
        ),
        paragraphs: [
          "The Mt Laurel calls we get usually start as a kitchen and become whole-home conversations by the second meeting. Often there&rsquo;s a primary-suite addition on the back, a redrawn first floor, and a re-roof scheduled in the same year.",
          "We approach those bigger briefs the same way we approach a kitchen — drawn first, modeled in 3D, every trade scoped before demo. The advantage of taking it all at once is that the materials and the trim profiles line up across the whole home, so the finish reads as one project, not five.",
          "Mt Laurel is a thirty-minute run from the studio. The crew is on site daily, the project manager is there every working day, and we run the same schedule and clean-up cadence we&rsquo;d run on a Cherry Hill build.",
        ],
      }}
      housingStock={[
        {
          title: "Larkin / Mews / Holiday Village",
          body: "1980s and 90s Colonials. Whole-floor re-plans, kitchen + family + foyer drawn together.",
        },
        {
          title: "Larchmont / Saddle Brook",
          body: "Mature subdivisions on bigger lots. Common briefs: primary-suite additions, sunroom additions, new garage with bonus space above.",
        },
        {
          title: "Greentree / Country Pointe",
          body: "Larger custom builds. Whole-home renovation and exterior re-finish frequently scheduled together.",
        },
        {
          title: "Birchfield",
          body: "Newer construction with strong bones. Kitchen, first-floor and primary-suite work to bring finish to a higher standard.",
        },
        {
          title: "Centerton area homes",
          body: "Older homes on larger parcels — additions, full re-roofs, and exterior trim work.",
        },
        {
          title: "Townhomes off Briggs / Hartford",
          body: "Compact kitchen and finish work where the layout is set and the brief is purely about quality.",
        },
      ]}
      popularServices={[
        {
          label: "First-Floor Renovations",
          href: "/services/first-floor",
          note: "Whole-floor re-plans are the most common Mt Laurel project.",
        },
        {
          label: "Home Additions",
          href: "/services/home-additions",
          note: "Primary-suite additions, sunrooms, garage additions on larger lots.",
        },
        {
          label: "Kitchen Renovations",
          href: "/services/kitchen-renovations",
          note: "Often drawn as the anchor of a wider whole-home project.",
        },
        {
          label: "Roofing",
          href: "/services/roofing",
          note: "Full tear-off and architectural-shingle replacements, sometimes scheduled with an interior renovation.",
        },
      ]}
      closing={{
        headline: (
          <>
            When the brief is bigger,
            <br />
            <span className="italic text-gold-200">draw it bigger.</span>
          </>
        ),
        body: "If you&rsquo;re thinking about Mt Laurel work, our advice on the first call is almost always the same — bring us the whole brief. Even if you only intend to do part of it now, drawing the full home up front means phase two doesn&rsquo;t fight phase one.",
      }}
      otherTowns={[
        { name: "Cherry Hill", href: "/service-area/cherry-hill" },
        { name: "Voorhees", href: "/service-area/voorhees" },
        { name: "Moorestown", href: "/service-area/moorestown" },
        { name: "Marlton", href: "/service-area/marlton" },
      ]}
    />
  );
}
