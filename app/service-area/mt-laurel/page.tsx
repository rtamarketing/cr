import type { Metadata } from "next";
import LocationTemplate from "@/components/site/LocationTemplate";

export const metadata: Metadata = {
  title: "Mt Laurel, NJ. Design-Build Renovations",
  description:
    "Whole-home renovations and additions in Mt Laurel, NJ. Older split-levels and colonials near Laurel Acres Park, newer construction near Ramblewood Farms, and homes around Spencer Park and Elbo Park.",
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
            Mt Laurel calls us
            <br />
            <span className="italic text-gold-400">when the whole home is ready.</span>
          </>
        ),
        lede: "Mt Laurel Township has a wide mix of home styles, from older split-levels and colonials in the neighborhoods near Laurel Acres Park to newer construction closer to Ramblewood Farms. We renovate kitchens throughout the township, including homes around Spencer Park and Elbo Park.",
        image: "/images/projects/additions/addition-tu-02.jpg",
        imageAlt: "A whole-home renovation in Mt Laurel, NJ",
      }}
      intro={{
        headline: (
          <>
            Most Mt Laurel projects
            <br />
            <span className="italic text-gold-400">are bigger than one room.</span>
          </>
        ),
        paragraphs: [
          "Each era of Mt Laurel home brings its own challenges. Load-bearing walls in unexpected places, older plumbing stacks, tight galley layouts, and closed-off floor plans that no longer suit the way families live today. We plan for all of it.",
          "The Mt Laurel calls we get usually start as a kitchen and become whole-home conversations by the second meeting. Often there is a primary-suite addition on the back, a redrawn first floor, and a re-roof scheduled in the same year.",
          "Mt Laurel is a thirty-minute run from the studio. The crew is on site daily, the project manager is there every working day, and we run the same schedule and clean-up cadence we would run on a Cherry Hill build.",
        ],
      }}
      housingStock={[
        {
          title: "Laurel Acres Park area",
          body: "Older split-levels and colonials. Whole-floor redesigns, kitchen, family and foyer drawn together.",
        },
        {
          title: "Ramblewood Farms",
          body: "Newer construction with strong bones. Kitchen, first-floor and primary-suite work to bring finish to a higher standard.",
        },
        {
          title: "Spencer Park neighborhoods",
          body: "Mature subdivisions on bigger lots. Common briefs: primary-suite additions, sunroom additions, new garage with bonus space above.",
        },
        {
          title: "Elbo Park area",
          body: "Established family neighborhoods. Whole-home renovations and exterior re-finish frequently scheduled together.",
        },
        {
          title: "Centerton area homes",
          body: "Older homes on larger parcels. Additions, full re-roofs, and exterior trim work coordinated as one project.",
        },
        {
          title: "Townhomes off Briggs and Hartford",
          body: "Compact kitchen and finish work where the layout is set and the brief is purely about quality.",
        },
      ]}
      popularServices={[
        {
          label: "First-Floor Renovations",
          href: "/services/first-floor",
          note: "Whole-floor redesigns are the most common Mt Laurel project.",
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
        body: "If you are thinking about Mt Laurel work, our advice on the first call is almost always the same. Bring us the whole brief. Even if you only intend to do part of it now, drawing the full home up front means phase two does not fight phase one.",
      }}
      gallery={[
        { src: "/images/projects/kitchens/kitchen-holmes-01.jpg", alt: "Sage green cabinetry kitchen", caption: "Holmes kitchen, Mt Laurel" },
        { src: "/images/projects/additions/addition-tu-01.jpg", alt: "Butler's pantry with brass hardware", caption: "Tu butler's pantry" },
        { src: "/images/projects/additions/addition-tu-02.jpg", alt: "Open-plan kitchen with art", caption: "Tu first-floor renovation" },
        { src: "/images/projects/additions/addition-tu-03.jpg", alt: "Modern marble kitchen island", caption: "Tu open kitchen" },
        { src: "/images/projects/additions/addition-tu-04.jpg", alt: "Marble kitchen with black hood", caption: "Mt Laurel whole-floor" },
      ]}
      faqs={[
        {
          q: "Do I need permits for a kitchen remodel in Mt Laurel Township?",
          a: "Most kitchen projects that involve plumbing, electrical, structural changes, or gas work require permits through Mt Laurel Township. Cosmetic-only work sometimes does not. We handle the permit process for you as part of our project management.",
        },
        {
          q: "What is the difference between a design‑build firm and a regular contractor?",
          a: "A standard contractor typically builds from plans someone else created, which can mean gaps between what you imagined and what gets built. A design‑build firm like ours brings design, material selection, and construction together under one roof.",
        },
        {
          q: "What other projects do you work on besides kitchens?",
          a: "While kitchen renovations are one of our flagship offerings, we also handle first-floor additions, large-scale whole-home design‑build projects, basements, and roofing for homeowners across Mt Laurel and the surrounding area.",
        },
      ]}
      otherTowns={[
        { name: "Cherry Hill", href: "/service-area/cherry-hill" },
        { name: "Voorhees", href: "/service-area/voorhees" },
        { name: "Moorestown", href: "/service-area/moorestown" },
        { name: "Marlton", href: "/service-area/marlton" },
      ]}
    />
  );
}
