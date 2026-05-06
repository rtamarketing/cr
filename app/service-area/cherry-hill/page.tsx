import type { Metadata } from "next";
import LocationTemplate from "@/components/site/LocationTemplate";

export const metadata: Metadata = {
  title: "Cherry Hill, NJ. Design-Build Renovations",
  description:
    "Creative Remodeling and Design is headquartered in Cherry Hill, NJ. Kitchen, first-floor and addition projects across Old Cherry Hill, Erlton, Barclay, Kingston Estates and Wexford Leas.",
  alternates: { canonical: "/service-area/cherry-hill" },
};

export default function CherryHillPage() {
  return (
    <LocationTemplate
      town="Cherry Hill"
      slug="cherry-hill"
      hero={{
        title: (
          <>
            Cherry Hill is home.
            <br />
            <span className="italic text-gold-400">Two decades of building here.</span>
          </>
        ),
        lede: "Our office and showroom sit in the middle of Cherry Hill. We have drawn kitchens in Erlton, Barclay, Kingston Estates, Wexford Leas, Woodcrest and Old Cherry Hill. The crew is local, the materials are local, and Joe knows the back roads better than your GPS.",
        image: "/images/projects/kitchens/kitchen-cooke-02.jpg",
        imageAlt: "A finished kitchen renovation in Cherry Hill, NJ",
      }}
      intro={{
        headline: (
          <>
            Cherry Hill homes are
            <br />
            <span className="italic text-gold-400">our hometown problem.</span>
          </>
        ),
        paragraphs: [
          "From the 1950s ranches in Erlton to the 1970s splits in Barclay to the 1990s Colonials in Wexford Leas, Cherry Hill has a housing stock with a clear pattern. Rooms that were sized for the way families lived two generations ago. The kitchen is its own room. The dining room is its own room. The family room sits behind a wall. The foyer fights the front door.",
          "Almost every Cherry Hill project we draw is a redesign, not a refresh. We open the floor where it can be opened, hold the rooms where it should not be, and bring the materials into one family so the home reads as a single home, not a stack of upgrades.",
          "The advantage of being in Cherry Hill is simple. We can be on your site for a quick look in twenty minutes. The project manager swings by twice a day during the build. The showroom is a five-minute drive when you want to look at one more cabinet sample.",
        ],
      }}
      housingStock={[
        {
          title: "Old Cherry Hill and Erlton",
          body: "1950s ranches and split-levels with original kitchens, low ceiling heights and walls in places that no longer make sense. Most calls here become first-floor redesigns.",
        },
        {
          title: "Barclay and Kingston Estates",
          body: "1970s and 80s Colonials with sealed-off kitchens. We open them to the family room, redraw the foyer, and bring the trim into one consistent profile across the floor.",
        },
        {
          title: "Wexford Leas and Woodcrest",
          body: "Larger 1990s Colonials with two-story foyers. Often the first project is a kitchen refresh, but the conversation usually grows into a full first-floor renovation.",
        },
        {
          title: "Greentree and Cherrybrook",
          body: "Mature subdivisions with great bones and original 80s finishes. Kitchens, baths within larger projects, and basements that quietly become a second floor of usable space.",
        },
        {
          title: "New construction near Springdale",
          body: "Post-2000 builds where the layout works but the finish quality plateaus. Selective re-trim, kitchen redesign and millwork upgrades.",
        },
        {
          title: "Custom homes near the Saddler Woods area",
          body: "Larger custom builds where the brief is whole-home renovation or a sympathetic addition tied into existing rooflines.",
        },
      ]}
      popularServices={[
        {
          label: "Kitchen Renovations",
          href: "/services/kitchen-renovations",
          note: "Our most-asked Cherry Hill service. Most builds run 8 to 14 weeks on site after permits.",
        },
        {
          label: "First-Floor Renovations",
          href: "/services/first-floor",
          note: "Whole-floor redesigns, often a kitchen, foyer and family-room project drawn as one.",
        },
        {
          label: "Home Additions",
          href: "/services/home-additions",
          note: "Sunrooms, family-room extensions, garage additions, primary-suite additions.",
        },
        {
          label: "Basement Remodeling",
          href: "/services/basement",
          note: "Multi-room finished basements with media, play, gym and guest space.",
        },
      ]}
      closing={{
        headline: (
          <>
            We are a five-minute drive
            <br />
            <span className="italic text-gold-200">from most Cherry Hill projects.</span>
          </>
        ),
        body: "The studio is on Harrowgate Drive in Cherry Hill. The Cabinet Design Center showroom, where the 3D modeling table lives, is a few minutes from the studio. We invite every Cherry Hill prospect to start there. Coffee is on us.",
        quote: {
          text: "Creative Remodeling completely remodeled my kitchen and living room, and also renovated my den and bedrooms. They finished on schedule and within budget. A rarity in the industry.",
          attribution: "Michael Tobia, Cherry Hill, NJ",
        },
      }}
      otherTowns={[
        { name: "Voorhees", href: "/service-area/voorhees" },
        { name: "Moorestown", href: "/service-area/moorestown" },
        { name: "Marlton", href: "/service-area/marlton" },
        { name: "Mt Laurel", href: "/service-area/mt-laurel" },
      ]}
    />
  );
}
