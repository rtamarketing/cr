import type { Metadata } from "next";
import LocationTemplate from "@/components/site/LocationTemplate";

export const metadata: Metadata = {
  title: "Cherry Hill, NJ. Design-Build Renovations",
  description:
    "Creative Remodeling and Design is headquartered in Cherry Hill, NJ. Kitchen, first-floor and addition projects across the Cherry Hill Mall corridor, Wallworth Pond, Kresson Trails, Cherry Valley Park and surrounding neighborhoods.",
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
            Cherry Hill is home.
            <br />
            <span className="italic text-gold-400">Two decades of building here.</span>
          </>
        ),
        lede: "Our office and showroom sit in the middle of Cherry Hill. We have drawn kitchens near the Cherry Hill Mall corridor, around Wallworth Pond, on the quieter streets near Kresson Trails, and over by Cherry Valley Park. The crew is local, the materials are local, and Joe knows the back roads better than your GPS.",
        image: "/images/projects/kitchens/kitchen-cooke-02.jpg",
        imageAlt: "A finished kitchen renovation in Cherry Hill, NJ",
      }}
      intro={{
        headline: (
          <>
            Cherry Hill homes are
            <br />
            <span className="italic text-gold-400">our hometown problem.</span>
          </>
        ),
        paragraphs: [
          "From mid-century splits and colonials near the Cherry Hill Mall corridor to mature footprints around Wallworth Pond, Cherry Hill has a housing stock with a clear pattern. Rooms that were sized for the way families lived two generations ago. The kitchen is its own room. The dining room is its own room. The family room sits behind a wall.",
          "Almost every Cherry Hill project we draw is a redesign, not a refresh. We open the floor where it can be opened, hold the rooms where it should not be, and bring the materials into one family so the home reads as a single home, not a stack of upgrades.",
          "The advantage of being in Cherry Hill: we can be on your site for a quick look in twenty minutes. The project manager swings by twice a day during the build. The Cabinet Design Center showroom is a five-minute drive when you want to look at one more cabinet sample.",
        ],
      }}
      housingStock={[
        {
          title: "Cherry Hill Mall corridor",
          body: "Mid-century splits and colonials that benefit from opened-up layouts and smarter storage. The most common project here becomes a first-floor redesign anchored by a new kitchen.",
        },
        {
          title: "Wallworth Pond and Kresson Trails",
          body: "Mature footprints that respond well to thoughtful additions and a reworked kitchen core. Quiet streets, established landscapes, and homes ready to fit the next generation.",
        },
        {
          title: "Cherry Valley Park",
          body: "A mix of traditional and transitional styles that give us plenty of room to create distinctive, livable kitchens. Often paired with first-floor flow improvements.",
        },
        {
          title: "1960s ranches",
          body: "Original kitchens, low ceiling heights, and walls in places that no longer make sense. Most calls here become first-floor redesigns with a new central kitchen.",
        },
        {
          title: "Newer Cherry Hill builds",
          body: "Layout works but finish quality has plateaued. Selective re-trim, kitchen redesign, and millwork upgrades to bring the home to a higher standard.",
        },
        {
          title: "Custom homes across Cherry Hill",
          body: "Larger custom builds where the brief is whole-home renovation or a sympathetic addition tied into existing rooflines and trim language.",
        },
      ]}
      popularServices={[
        {
          label: "Kitchen Renovations",
          href: "/services/kitchen-renovations",
          note: "Our most-asked Cherry Hill service. Most builds run 8 to 14 weeks on site after permits.",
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
            <span className="italic text-gold-200">from most Cherry Hill projects.</span>
          </>
        ),
        body: "The studio is on Harrowgate Drive in Cherry Hill. The Cabinet Design Center showroom, where the 3D modeling table lives, is a few minutes from the studio. We invite every Cherry Hill prospect to start there. Coffee is on us.",
        quote: {
          text: "Creative Remodeling completely remodeled my kitchen and living room, and also renovated my den and bedrooms. They finished on schedule and within budget. A rarity in the industry.",
          attribution: "Michael Tobia, Cherry Hill, NJ",
        },
      }}
      gallery={[
        { src: "/images/projects/kitchens/kitchen-cooke-01.jpg", alt: "Bright Cherry Hill kitchen with stone island", caption: "Cooke residence, Cherry Hill" },
        { src: "/images/projects/kitchens/kitchen-meadows-01.jpg", alt: "Open-plan kitchen with marble island", caption: "Meadows family, Cherry Hill" },
        { src: "/images/projects/kitchens/kitchen-cooke-02.jpg", alt: "Kitchen island with bar seating", caption: "From galley to gathering room" },
        { src: "/images/projects/basements/basement-silvestri-01.jpg", alt: "Finished basement with stone fireplace", caption: "Silvestri basement renovation" },
        { src: "/images/projects/kitchens/kitchen-silvestri-01.jpg", alt: "White kitchen with brass pendants", caption: "Silvestri kitchen, Cherry Hill" },
      ]}
      faqs={[
        {
          q: "Do I need permits for a kitchen remodel in Cherry Hill Township?",
          a: "Structural changes, electrical work, plumbing modifications, and gas line work typically require permits through the Township. We handle the permitting process as part of our project management, so you are not chasing paperwork.",
        },
        {
          q: "What is a design‑build company, and how is it different from a standard contractor?",
          a: "A design‑build firm handles both the design and the construction of your project. Instead of hiring a designer, a cabinet shop, and a builder separately, you work with one team that owns the entire process from concept to completion.",
        },
        {
          q: "Do you work on projects beyond the kitchen?",
          a: "We do. Along with kitchens, we handle first-floor additions, large-scale design‑build projects, basements, and roofing. Many kitchen renovations naturally connect with broader layout changes.",
        },
        {
          q: "How do I get started?",
          a: "The first step is a showroom consultation. You will see cabinet samples, walk through finish options, and meet the team who will design and build your kitchen.",
        },
      ]}
      otherTowns={[
        { name: "Voorhees", href: "/service-area/voorhees" },
        { name: "Moorestown", href: "/service-area/moorestown" },
        { name: "Marlton", href: "/service-area/marlton" },
        { name: "Mt Laurel", href: "/service-area/mt-laurel" },
      ]}
    />
  );
}
