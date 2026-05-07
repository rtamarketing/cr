import type { Metadata } from "next";
import LocationTemplate from "@/components/site/LocationTemplate";

export const metadata: Metadata = {
  title: "Marlton, NJ. Design-Build Renovations",
  description:
    "Kitchen, first-floor and addition projects in Marlton (Evesham Township), NJ. Established neighborhoods near Evesboro Downs, Black Run Preserve, and the Heritage Park area.",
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
        lede: "Marlton sits at the heart of Evesham Township, and we know the area well. From the established neighborhoods near Evesboro Downs to the wooded edges around Black Run Preserve, the housing stock varies widely. We are also familiar with the newer developments near Heritage Park and the building styles documented by the Evesham Historical Society.",
        image: "/images/projects/kitchens/kitchen-cooke-03.jpg",
        imageAlt: "A warm kitchen with custom cabinetry in a Marlton, NJ home",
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
          "Some of the homes near Evesboro Downs are mid-century builds with closed-off layouts that feel cramped by today's standards. The newer constructions closer to Heritage Park often have open layouts but builder-grade finishes that start to feel generic after a few years. We handle both, and everything in between.",
          "Our most common Marlton brief is a kitchen and family room redesign. That means opening the kitchen wall, redrawing sight-lines into the family room, often re-doing the back door and mudroom along the way. We finish with one continuous hardwood floor and one trim profile so the floor reads as a single floor.",
          "Marlton clients tend to have a strong sense of what they want. We come into the first meeting with drawings, options and trade-offs. Not a sales pitch.",
        ],
      }}
      housingStock={[
        {
          title: "Evesboro Downs neighborhoods",
          body: "Mid-century builds with closed-off layouts. Almost universally the project is a kitchen and family-room redesign with a wall opened to the dining area.",
        },
        {
          title: "Heritage Park area",
          body: "Newer construction with open layouts but builder-grade finishes. Selective re-trim, kitchen redesign, and millwork upgrades to bring the home to a higher standard.",
        },
        {
          title: "Black Run Preserve edges",
          body: "Wooded lots and larger homes. Whole-home renovations and additions tied into existing rooflines. Sympathetic to the natural setting.",
        },
        {
          title: "Established Marlton subdivisions",
          body: "1980s and 90s Colonials. Whole-floor redesigns drawn around a new central kitchen with a primary-suite addition often added in year two.",
        },
        {
          title: "Townhomes near 70 and 73",
          body: "Compact kitchen and bath work inside larger projects, custom cabinetry where every inch is fought for.",
        },
        {
          title: "Custom builds across Evesham",
          body: "Larger custom homes where the brief is whole-home renovation or a sympathetic primary-suite addition.",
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
      gallery={[
        { src: "/images/projects/kitchens/kitchen-galam-01.jpg", alt: "Black cabinetry kitchen with gold pendants", caption: "Galam, Marlton" },
        { src: "/images/projects/kitchens/kitchen-cooke-03.jpg", alt: "Open kitchen with dining table", caption: "Marlton family kitchen" },
        { src: "/images/projects/basements/basement-silvestri-01.jpg", alt: "Finished basement with stone fireplace", caption: "Basement lounge" },
        { src: "/images/projects/kitchens/kitchen-meadows-01.jpg", alt: "Marble island with dark hood", caption: "Meadows kitchen" },
        { src: "/images/projects/additions/addition-tu-04.jpg", alt: "Modern marble kitchen island", caption: "Marlton open kitchen" },
      ]}
      faqs={[
        {
          q: "Do I need permits for a kitchen renovation in Evesham Township?",
          a: "Yes, most kitchen renovations in Marlton require permits, especially if you are moving plumbing, electrical, or load-bearing walls. We handle the permit process with Evesham Township as part of our project management.",
        },
        {
          q: "What is the benefit of using a design-build firm over a designer plus a separate contractor?",
          a: "One team, one contract, one point of accountability. You avoid the common problem of a beautiful design that the contractor later says is not buildable, or a contractor blaming the designer when something does not fit. We design what we build and build what we design.",
        },
        {
          q: "What areas do you serve besides Marlton?",
          a: "We serve Marlton and the rest of Evesham Township, along with Cherry Hill, Voorhees, Moorestown, and nearby South Jersey communities.",
        },
        {
          q: "How do I get started?",
          a: "The first step is a consultation at our Cabinet Design Center in Cherry Hill. You can schedule through our website or reach out to our team directly.",
        },
      ]}
      otherTowns={[
        { name: "Cherry Hill", href: "/service-area/cherry-hill" },
        { name: "Voorhees", href: "/service-area/voorhees" },
        { name: "Moorestown", href: "/service-area/moorestown" },
        { name: "Mt Laurel", href: "/service-area/mt-laurel" },
      ]}
    />
  );
}
