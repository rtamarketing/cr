import type { Metadata } from "next";
import LocationTemplate from "@/components/site/LocationTemplate";

export const metadata: Metadata = {
  title: "Moorestown, NJ. Design-Build Renovations",
  description:
    "Period-correct renovations and additions in Moorestown, NJ. Historic homes near Boundary Creek, Esther Yanai Preserve, Little Woods on the Rancocas, and Swede Run Fields, drawn carefully so the original character holds.",
  alternates: { canonical: "/service-area/moorestown" },
};

export default function MoorestownPage() {
  return (
    <LocationTemplate
      town="Moorestown"
      slug="moorestown"
      hero={{
        title: (
          <>
            Moorestown asks for
            <br />
            <span className="italic text-gold-400">a quieter hand.</span>
          </>
        ),
        lede: "Moorestown has a great mix of historic homes, mid-century properties, and newer builds, and every style needs a slightly different approach. Our team has worked on homes near Boundary Creek Natural Resource Area, on quiet streets close to the Esther Yanai Preserve, and in communities near Little Woods on the Rancocas and Swede Run Fields and Dog Park.",
        image: "/images/projects/kitchens/kitchen-cooke-03.jpg",
        imageAlt: "A refined Moorestown home interior with period-correct trim",
      }}
      intro={{
        headline: (
          <>
            Old houses ask for
            <br />
            <span className="italic text-gold-400">a careful pencil.</span>
          </>
        ),
        paragraphs: [
          "A bad addition on a Moorestown Victorian is visible from across the street. So is a kitchen rebuilt without thinking about how it sits in a 1920s Colonial, or a roof replacement that ignored the original pitch.",
          "We start every Moorestown project with the original drawings if we can find them, the original trim profiles if we can match them, and a careful read of what the home was originally built to be. Then we draw the new work to honor that. Not to imitate it, but to belong with it.",
          "A kitchen in a century-old home has different framing, electrical, and structural considerations than one in a home built twenty years ago, and we plan for both.",
        ],
      }}
      housingStock={[
        {
          title: "Boundary Creek Natural Resource Area",
          body: "Mature homes on quiet streets. Renovations here protect the original character. Period trim, plaster repair, narrow-plank floors.",
        },
        {
          title: "Esther Yanai Preserve neighborhood",
          body: "Mid-century homes with strong bones. Common briefs: kitchen redesigns, sympathetic additions tied into existing rooflines, full-tear-off architectural roofing.",
        },
        {
          title: "Little Woods on the Rancocas",
          body: "Larger Colonials where the layout is fine but the finish has plateaued. Often a kitchen redesign plus first-floor refresh.",
        },
        {
          title: "Swede Run Fields and Dog Park area",
          body: "Newer construction and family neighborhoods. Selective trim, millwork and kitchen work to bring the home to a higher finish standard.",
        },
        {
          title: "Center Street and Main Street",
          body: "Late 1800s and early 1900s homes with original millwork. Whole-home renovations that protect what should be protected and rebuild what should not.",
        },
        {
          title: "Older neighborhoods east of Lenola",
          body: "Mid-century capes and ranches with original kitchens. We open them up where the structure allows, hold the rooms where the bones are good.",
        },
      ]}
      popularServices={[
        {
          label: "Home Additions",
          href: "/services/home-additions",
          note: "Sympathetic additions on older homes. Rooflines that read as original, trim that picks up the existing profile.",
        },
        {
          label: "Kitchen Renovations",
          href: "/services/kitchen-renovations",
          note: "Period-correct kitchens for older homes; open-plan kitchens for newer Colonials.",
        },
        {
          label: "Roofing",
          href: "/services/roofing",
          note: "Architectural shingle, copper and slate. Common on older Moorestown homes that ask for the right roof profile.",
        },
        {
          label: "First-Floor Renovations",
          href: "/services/first-floor",
          note: "Whole-floor redesigns of 1990s and 2000s homes whose layout no longer fits how the family lives.",
        },
      ]}
      closing={{
        headline: (
          <>
            We work in Moorestown
            <br />
            <span className="italic text-gold-200">with a careful pencil.</span>
          </>
        ),
        body: "If your home has any age on it, the first conversation is about how to add value without erasing the character. We will tell you which parts of the original we would preserve, which we would rebuild, and where we would draw the line.",
      }}
      gallery={[
        { src: "/images/projects/kitchens/kitchen-kim-01.jpg", alt: "White modern kitchen with marble waterfall", caption: "Kim family, Moorestown" },
        { src: "/images/projects/kitchens/kitchen-cooke-03.jpg", alt: "Open kitchen with dining table", caption: "Cherry Hill build" },
        { src: "/images/projects/additions/addition-tu-02.jpg", alt: "Modern open-plan kitchen", caption: "Tu first floor" },
        { src: "/images/projects/kitchens/kitchen-silvestri-01.jpg", alt: "White cabinetry with brass pendants", caption: "Silvestri kitchen" },
        { src: "/images/projects/kitchens/kitchen-shapiro-detail.jpg", alt: "Marble backsplash with pot filler", caption: "Period-correct detail" },
      ]}
      faqs={[
        {
          q: "Do I need a permit for a kitchen remodel in Moorestown?",
          a: "In most cases, yes. Moorestown Township typically requires permits for work involving plumbing, electrical, structural changes, or gas line relocation. We handle permit coordination as part of our project management.",
        },
        {
          q: "What is the difference between a design-build firm and a regular contractor?",
          a: "A regular contractor builds from plans drawn by someone else. A design-build firm handles both the design and the construction in one place. That means fewer miscommunications, one accountable team, and a smoother project overall.",
        },
        {
          q: "Will I see my kitchen before construction begins?",
          a: "Yes. We use 3D design software at our Cabinet Design Center showroom so you can walk through your future kitchen virtually. You will see cabinets, counters, layout, and finishes together before any materials are ordered.",
        },
        {
          q: "Do you only do kitchens?",
          a: "Kitchens are one of our most requested projects, and we also take on first-floor additions, whole-home design-build projects, basements, and roofing.",
        },
      ]}
      otherTowns={[
        { name: "Cherry Hill", href: "/service-area/cherry-hill" },
        { name: "Voorhees", href: "/service-area/voorhees" },
        { name: "Marlton", href: "/service-area/marlton" },
        { name: "Mt Laurel", href: "/service-area/mt-laurel" },
      ]}
    />
  );
}
