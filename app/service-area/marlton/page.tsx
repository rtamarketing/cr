import type { Metadata } from "next";
import LocationTemplate from "@/components/site/LocationTemplate";

export const metadata: Metadata = {
  title: "Marlton, NJ. Design-Build Renovations",
  description:
    "Kitchen, first-floor and addition projects in Marlton (Evesham Township), NJ. By Creative Remodeling and Design, the third-generation design-build firm in Cherry Hill.",
  alternates: { canonical: "/service-area/marlton" },
};

export default function MarltonPage() {
  return (
    <LocationTemplate
      town="Marlton"
      slug="marlton"
      hero={{
        title: (
          <>
            Marlton kitchens are
            <br />
            <span className="italic text-gold-400">our most-drawn floor plan.</span>
          </>
        ),
        lede: "Marlton, in Evesham Township, sits twenty minutes from the studio and is one of the towns we get the most kitchen and first-floor calls from. Mature subdivisions, great bones, and a generation of homeowners ready to rethink a layout that has not changed since the original closing.",
        image: "/images/projects/kitchens/kitchen-cooke-03.jpg",
        imageAlt: "A warm kitchen with custom cabinetry and pendant lighting in Marlton, NJ",
      }}
      intro={{
        headline: (
          <>
            Most Marlton homes
            <br />
            <span className="italic text-gold-400">are ready for the next chapter.</span>
          </>
        ),
        paragraphs: [
          "The Marlton subdivisions of the 80s and 90s were drawn for a different generation. Sealed-off kitchens, formal dining rooms that nobody eats in, family rooms with a wall in the wrong place. Twenty years on, those rooms are ready to be rethought.",
          "Our most common Marlton brief is a kitchen and family room redesign. That means opening the kitchen wall, redrawing sight-lines into the family room, often re-doing the back door and mudroom along the way. We finish with one continuous hardwood floor and one trim profile so the floor reads as a single floor.",
          "Marlton clients tend to have a strong sense of what they want. We come into the first meeting with drawings, options and trade-offs. Not a sales pitch.",
        ],
      }}
      housingStock={[
        {
          title: "Kings Grant and Heritage Village",
          body: "1980s Colonials with sealed-off kitchens. Almost universally the project is a kitchen and family-room redesign.",
        },
        {
          title: "Sanctuary and Sturbridge",
          body: "1990s subdivisions with two-story foyers. Foyer and first-floor re-trim, kitchen open-up, often a primary-suite addition later.",
        },
        {
          title: "Crispin Square and Marlton Lakes",
          body: "Older homes on great lots. Whole-home renovations and additions tied into existing rooflines.",
        },
        {
          title: "Tarnsfield and Greentree",
          body: "Mid-sized Colonials. Kitchen and first-floor with a basement finish in year two is a common two-phase brief.",
        },
        {
          title: "Newer custom builds near Brookfield",
          body: "Selective millwork and finish upgrades on post-2000 homes whose layout works but whose finish has plateaued.",
        },
        {
          title: "Townhomes near 70 and 73",
          body: "Compact kitchen and bath work inside larger projects, custom cabinetry where every inch is fought for.",
        },
      ]}
      popularServices={[
        {
          label: "Kitchen Renovations",
          href: "/services/kitchen-renovations",
          note: "The most-asked Marlton service. Most projects run 8 to 14 weeks on site.",
        },
        {
          label: "First-Floor Renovations",
          href: "/services/first-floor",
          note: "Whole-floor redesigns drawn around a new central kitchen.",
        },
        {
          label: "Home Additions",
          href: "/services/home-additions",
          note: "Family-room additions, primary-suite additions, sunrooms.",
        },
        {
          label: "Basement Remodeling",
          href: "/services/basement",
          note: "Finished basements with media, play, gym and guest zones.",
        },
      ]}
      closing={{
        headline: (
          <>
            We have done enough Marlton kitchens
            <br />
            <span className="italic text-gold-200">to walk in with a head start.</span>
          </>
        ),
        body: "When you call us about a Marlton home, we usually know the floor plan before we have walked in. That means the first hour is spent on what makes your build different. The way you cook, the way you host, the way you want the back door to land. Not on figuring out the existing layout.",
        quote: {
          text: "It turned out better than I could have imagined. The thing I appreciated most was their work ethic.",
          attribution: "Merideth Dautel, Marlton, NJ",
        },
      }}
      otherTowns={[
        { name: "Cherry Hill", href: "/service-area/cherry-hill" },
        { name: "Voorhees", href: "/service-area/voorhees" },
        { name: "Moorestown", href: "/service-area/moorestown" },
        { name: "Mt Laurel", href: "/service-area/mt-laurel" },
      ]}
    />
  );
}
