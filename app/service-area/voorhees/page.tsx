import type { Metadata } from "next";
import LocationTemplate from "@/components/site/LocationTemplate";

export const metadata: Metadata = {
  title: "Voorhees, NJ. Design-Build Renovations",
  description:
    "Creative Remodeling and Design serves Voorhees, NJ from our Cherry Hill studio. Kitchen, first-floor, addition and basement projects across Voorhees neighborhoods.",
  alternates: { canonical: "/service-area/voorhees" },
};

export default function VoorheesPage() {
  return (
    <LocationTemplate
      town="Voorhees"
      slug="voorhees"
      hero={{
        title: (
          <>
            Voorhees is the
            <br />
            <span className="italic text-gold-400">other half of our hometown.</span>
          </>
        ),
        lede: "Cherry Hill and Voorhees blur into each other on the map and on our schedule. We have been working both sides of Route 73 for as long as the studio has existed. If you have seen one of our trucks recently, there is a good chance it was on Eagle Plaza Way or somewhere off Burnt Mill Road.",
        image: "/images/projects/kitchens/kitchen-silvestri-01.jpg",
        imageAlt: "A renovated kitchen in a Voorhees, NJ home",
      }}
      intro={{
        headline: (
          <>
            Voorhees has
            <br />
            <span className="italic text-gold-400">a different problem to solve.</span>
          </>
        ),
        paragraphs: [
          "Voorhees was built later than most of Cherry Hill. The dominant housing stock is 1980s and 1990s. Large Colonials and Tudors on bigger lots, often with two-story foyers, formal dining and living rooms that nobody actually uses, and kitchens that were drawn before the open-plan kitchen was a thing.",
          "Our most common Voorhees project is the conversion of that frozen formal layout into a floor that actually lives. The kitchen comes forward. The dining room becomes a flex space. A homework room, a second office, a music room. The family room opens up so the kids can be heard from the kitchen. The foyer comes off its pedestal.",
          "Voorhees is a fifteen-minute run from the studio. We are on site daily, and the showroom in Cherry Hill is a quick drive when you want to feel a slab in person.",
        ],
      }}
      housingStock={[
        {
          title: "1980s Tudors and Colonials",
          body: "Big bones, dated kitchens. Most start as a kitchen project and become first-floor projects by the second meeting.",
        },
        {
          title: "Two-story foyer Colonials",
          body: "We rethink the foyer as part of the first floor. New staircase profile, redrawn sight-lines, sometimes a complete trim rebuild.",
        },
        {
          title: "Centennial Mill and Sturbridge Lakes",
          body: "1990s subdivisions with great lots. Common briefs: opening the kitchen, primary-suite additions, finished basements.",
        },
        {
          title: "Echelon Lake area",
          body: "Older mid-century homes on bigger parcels. Roofs in need of full tear-offs, kitchens drawn for a different decade.",
        },
        {
          title: "Pheasant Run and The Hunt area",
          body: "Larger custom builds where the brief is whole-home renovation or a sympathetic primary-suite addition tied into an existing roof.",
        },
        {
          title: "Townhomes in Centennial and Brittany",
          body: "Small-footprint kitchens that punch above their square footage with custom cabinetry, panel-ready appliances and clever storage.",
        },
      ]}
      popularServices={[
        {
          label: "Kitchen Renovations",
          href: "/services/kitchen-renovations",
          note: "The most common Voorhees first call. Often opens up into a wider first-floor conversation.",
        },
        {
          label: "First-Floor Renovations",
          href: "/services/first-floor",
          note: "The single project that changes how a Voorhees Colonial actually lives.",
        },
        {
          label: "Home Additions",
          href: "/services/home-additions",
          note: "Sunrooms off the kitchen, primary-suite additions, garage additions on the larger lots.",
        },
        {
          label: "Basement Remodeling",
          href: "/services/basement",
          note: "Voorhees lots are big enough for proper finished basements with egress and dedicated zones.",
        },
      ]}
      closing={{
        headline: (
          <>
            We have drawn enough Voorhees floor plans
            <br />
            <span className="italic text-gold-200">to know what works.</span>
          </>
        ),
        body: "When you call us about a Voorhees home, you almost certainly are not the first kitchen we have drawn on your street. We bring that pattern recognition into the first conversation. What your neighbors did, what we would have done differently, and which moves consistently make these homes feel new again.",
        quote: {
          text: "Joe and his team approached our project with professionalism, expertise, and a genuine commitment to excellence. Their attention to detail was impeccable.",
          attribution: "Bill W., Voorhees, NJ",
        },
      }}
      otherTowns={[
        { name: "Cherry Hill", href: "/service-area/cherry-hill" },
        { name: "Moorestown", href: "/service-area/moorestown" },
        { name: "Marlton", href: "/service-area/marlton" },
        { name: "Mt Laurel", href: "/service-area/mt-laurel" },
      ]}
    />
  );
}
