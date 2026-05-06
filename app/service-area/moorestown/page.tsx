import type { Metadata } from "next";
import LocationTemplate from "@/components/site/LocationTemplate";

export const metadata: Metadata = {
  title: "Moorestown, NJ — Design-Build Renovations",
  description:
    "Period-correct renovations and additions in Moorestown, NJ — historic homes drawn carefully so the original character holds.",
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
        lede: "Moorestown&rsquo;s housing stock runs from 18th-century farmhouses to mid-century capes to recent custom builds. The common thread is character. We draw additions and renovations that hold the original architecture rather than overwrite it — period-correct trim profiles, rooflines that match the original pitch, materials that read as if they&rsquo;ve always been there.",
        image: "/images/project-marble-foyer.jpg",
        imageAlt: "A historically detailed foyer with period-correct millwork",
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
          "We start every Moorestown project with the original drawings if we can find them, the original trim profiles if we can match them, and a careful read of what the home was originally built to be. Then we draw the new work to honor that — not to imitate it, but to belong with it.",
          "Where the home is younger or the brief is broader, we open the conversation up. Moorestown also has a great inventory of 1990s and 2000s Colonials whose rooms are ready to be re-thought.",
        ],
      }}
      housingStock={[
        {
          title: "Center Street / Main Street homes",
          body: "Late 1800s and early 1900s homes with original millwork. Renovations here protect the original character — period trim, plaster repair, narrow-plank floors.",
        },
        {
          title: "Stanwick Road / Westfield Road",
          body: "Mid-century homes with strong bones. Common briefs: kitchen re-plans, sympathetic additions tied into the existing rooflines, full-tear-off architectural roofing.",
        },
        {
          title: "1990s and 2000s Colonials",
          body: "Larger Colonials where the layout is fine but the finish has plateaued. Often a kitchen re-plan + first-floor refresh.",
        },
        {
          title: "Custom homes near Strawbridge Lake",
          body: "Whole-home renovations and primary-suite additions on larger parcels. Roof, exterior trim, interior finish all coordinated.",
        },
        {
          title: "Lenola area homes",
          body: "Mid-century capes and ranches with original kitchens. We open them up where the structure allows, hold the rooms where the bones are good.",
        },
        {
          title: "Newer construction off East Main",
          body: "Recent builds where the brief is selective trim, millwork and kitchen work to bring the home to a higher finish standard.",
        },
      ]}
      popularServices={[
        {
          label: "Home Additions",
          href: "/services/home-additions",
          note: "Sympathetic additions on older homes — rooflines that read as original, trim that picks up the existing profile.",
        },
        {
          label: "Kitchen Renovations",
          href: "/services/kitchen-renovations",
          note: "Period-correct kitchens for older homes; open-plan kitchens for newer Colonials.",
        },
        {
          label: "Roofing",
          href: "/services/roofing",
          note: "Architectural shingle, copper and slate — common on older Moorestown homes that ask for the right roof profile.",
        },
        {
          label: "First-Floor Renovations",
          href: "/services/first-floor",
          note: "Whole-floor re-plans of 1990s and 2000s homes whose layout no longer fits how the family lives.",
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
        body: "If your home has any age on it, the first conversation is about how to add value without erasing the character. We&rsquo;ll tell you which parts of the original we&rsquo;d preserve, which we&rsquo;d rebuild, and where we&rsquo;d draw the line.",
      }}
      otherTowns={[
        { name: "Cherry Hill", href: "/service-area/cherry-hill" },
        { name: "Voorhees", href: "/service-area/voorhees" },
        { name: "Marlton", href: "/service-area/marlton" },
        { name: "Mt Laurel", href: "/service-area/mt-laurel" },
      ]}
    />
  );
}
