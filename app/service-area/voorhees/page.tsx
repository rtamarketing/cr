import type { Metadata } from "next";
import LocationTemplate from "@/components/site/LocationTemplate";

export const metadata: Metadata = {
  title: "Voorhees, NJ. Design-Build Renovations",
  description:
    "Creative Remodeling and Design serves Voorhees Township from our Cherry Hill studio. Kitchens, first-floor and addition projects across The Ritz Center area, Lake Hazel, Brooke Mulford Pond and surrounding neighborhoods.",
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
        lede: "Cherry Hill and Voorhees blur into each other on the map and on our schedule. We work with homeowners across the township, from the streets near The Ritz Center and the neighborhoods close to Sandpiper Drive Playground, to the communities around Lake Hazel and the quieter pockets near Brooke Mulford Pond.",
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
          "Voorhees is a mix of established colonials, townhomes, and newer construction, and every style calls for a slightly different approach to kitchen design. Most homes here were drawn before the open-plan kitchen was a thing. Sealed-off kitchens, formal dining and living rooms that nobody actually uses, and family rooms with a wall in the wrong place.",
          "Our most common Voorhees project is the conversion of that frozen formal layout into a floor that actually lives. The kitchen comes forward. The dining room becomes a flex space. A homework room, a second office, a music room. The family room opens up so the kids can be heard from the kitchen.",
          "Voorhees is a fifteen-minute run from the studio. We are on site daily, and the showroom in Cherry Hill is a quick drive when you want to feel a slab in person.",
        ],
      }}
      housingStock={[
        {
          title: "Streets near The Ritz Center",
          body: "Established colonials with sealed-off kitchens. Most start as a kitchen project and become first-floor projects by the second meeting.",
        },
        {
          title: "Sandpiper Drive Playground area",
          body: "Family neighborhoods where opening the kitchen to the family room is the most-asked move. Often paired with mudroom and back-door reworks.",
        },
        {
          title: "Lake Hazel community",
          body: "Larger lots and bigger homes. Common briefs: primary-suite additions, sunroom additions, finished basements with media and guest zones.",
        },
        {
          title: "Brooke Mulford Pond pockets",
          body: "Quieter mature neighborhoods. Whole-home renovations and additions tied into existing rooflines.",
        },
        {
          title: "Townhomes across Voorhees",
          body: "Compact kitchens that punch above their square footage with custom cabinetry, panel-ready appliances and clever storage.",
        },
        {
          title: "Newer custom builds",
          body: "Selective millwork and finish upgrades on post-2000 homes whose layout works but whose finish has plateaued.",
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
      gallery={[
        { src: "/images/projects/kitchens/kitchen-cotardo-01.jpg", alt: "Marble waterfall island kitchen", caption: "Cotardo family, Voorhees" },
        { src: "/images/projects/bathrooms/bathroom-tober-01.jpg", alt: "Primary bath with marble shower bench", caption: "Tober primary bathroom" },
        { src: "/images/projects/kitchens/kitchen-shapiro-detail.jpg", alt: "Marble backsplash with pot filler", caption: "Shapiro kitchen detail" },
        { src: "/images/projects/kitchens/kitchen-cotardo-02.jpg", alt: "Marble island with dramatic chandelier", caption: "Cotardo waterfall island" },
        { src: "/images/projects/bathrooms/bathroom-tober-02.jpg", alt: "Double vanity with grey marble", caption: "Tober double vanity" },
        { src: "/images/projects/kitchens/kitchen-shapiro-02.jpg", alt: "Pro range with calacatta backsplash", caption: "Shapiro pro kitchen" },
      ]}
      faqs={[
        {
          q: "Do I need a permit for a kitchen renovation in Voorhees Township?",
          a: "Most significant kitchen renovations that involve plumbing, electrical, or structural changes require permits through Voorhees Township. We manage that paperwork as part of our project management service so you do not have to navigate it alone.",
        },
        {
          q: "Will you help me pick cabinets, counters, and finishes?",
          a: "Absolutely. That is one of the biggest reasons clients choose a design-build firm. You meet with our designer at the Cherry Hill showroom, see everything in person, and finalize selections with expert guidance. No running from store to store.",
        },
        {
          q: "How do I get started?",
          a: "The best first step is scheduling a consultation at our Cherry Hill design showroom so you can see materials, meet the team, and begin the 3D design conversation.",
        },
      ]}
      otherTowns={[
        { name: "Cherry Hill", href: "/service-area/cherry-hill" },
        { name: "Moorestown", href: "/service-area/moorestown" },
        { name: "Marlton", href: "/service-area/marlton" },
        { name: "Mt Laurel", href: "/service-area/mt-laurel" },
      ]}
    />
  );
}
