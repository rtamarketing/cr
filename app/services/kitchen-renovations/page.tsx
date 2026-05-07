import type { Metadata } from "next";
import ServiceTemplate from "@/components/site/ServiceTemplate";

export const metadata: Metadata = {
  title: "Kitchen Renovations in Cherry Hill, NJ",
  description:
    "Design-build kitchen renovations in Cherry Hill, Voorhees, and Moorestown. 3D design, showroom material selection, and full project management under one roof.",
  alternates: { canonical: "/services/kitchen-renovations" },
};

export default function KitchenRenovationsPage() {
  return (
    <ServiceTemplate
      serviceLabel="Kitchen Renovations"
      serviceSlug="kitchen-renovations"
      hero={{
        eyebrow: "Service · Kitchen Renovations",
        title: (
          <>
            Kitchens designed
            <br />
            <span className="italic text-gold-400">to be lived in.</span>
          </>
        ),
        lede:
          "A great kitchen handles weekday mornings without friction, holds the weight of holiday gatherings without strain, and quietly rewards the people who use it most. We design and build kitchens as the architectural heart of the home.",
        image: "/images/projects/kitchens/kitchen-cooke-01.jpg",
        imageAlt: "Custom kitchen with white oak floors and bright cabinetry by Creative Remodeling and Design",
      }}
      intro={{
        eyebrow: "More Than a Remodel",
        headline: (
          <>
            More than a remodel.
            <br />
            <span className="italic text-gold-400">A rethinking.</span>
          </>
        ),
        paragraphs: [
          "Most kitchens are not failing because they are outdated. They are failing because they were designed around a floor plan rather than the people living inside it. The dishwasher opens into the walkway. The pantry is three steps too far. The island is beautiful but cannot seat anyone comfortably.",
          "We begin every kitchen renovation by studying how you actually cook, entertain, and gather, then designing the room around those patterns. The result is a kitchen that feels almost intuitive to use, because every decision inside it was made on purpose.",
          "Because we design and build in one team, the kitchen you visualize in our showroom is the kitchen you receive.",
        ],
      }}
      scope={{
        eyebrow: "What We Consider",
        headline: (
          <>
            What a Creative Remodeling
            <br />
            <span className="italic text-gold-400">kitchen considers.</span>
          </>
        ),
        items: [
          { title: "Flow and ergonomics", body: "We study the working triangle, the prep routes, the traffic patterns during gatherings, and the places where two cooks will cross paths. Counter depths and walkway clearances are designed to feel effortless." },
          { title: "Honest materials", body: "Cabinetry, stone, tile, wood, and metal that look like what they are. We favor materials that age with grace and finishes that hold up to real family life." },
          { title: "Storage that thinks ahead", body: "Deep drawers sized for what you actually own. Interior fittings for spices, oils, tray storage, and small appliances. A pantry that organizes itself because it was planned around the way you shop." },
          { title: "Lighting in layers", body: "Ambient, task, and accent lighting designed together, so your kitchen feels like a room at every hour of the day. Under-cabinet illumination for precision work. Pendants placed to frame the island." },
          { title: "Detail at every seam", body: "Where cabinetry meets ceiling. Where countertops meet backsplash. Where a range hood integrates into a wall of panels. The moments that separate a renovated kitchen from a crafted one." },
          { title: "Build and final punch", body: "Demolition through final trim with one project manager and one accountable crew, including a closeout walkthrough and follow-up after move-in." },
        ],
      }}
      story={{
        eyebrow: "Kitchens We Love to Build",
        headline: (
          <>
            Full gut renovations
            <br />
            <span className="italic text-gold-200">to butler&rsquo;s pantries.</span>
          </>
        ),
        body: "Our kitchen work spans full gut renovations that rework the footprint from the studs out, open-plan kitchens that relate honestly to a living and dining space, classic kitchens with modern function, entertainer&rsquo;s kitchens with generous islands, and butler&rsquo;s pantries that quietly carry the workload of a beautifully kept main kitchen. Every project, regardless of scope, is handled by the same integrated team from first concept to final walkthrough.",
        image: "/images/projects/kitchens/kitchen-cotardo-01.jpg",
        imageAlt: "Open-plan kitchen by Creative Remodeling with custom millwork and stone island",
        quote: {
          text: "We went from a dingy old-fashioned kitchen to a bright modern high-tech kitchen in exactly four weeks. They promised three to four weeks and that is what they delivered.",
          attribution: "Rae M., Cherry Hill, NJ",
        },
      }}
      gallery={[
        { src: "/images/projects/kitchens/kitchen-galam-01.jpg", alt: "Black cabinetry with marble waterfall island", caption: "Galam family, Marlton" },
        { src: "/images/projects/kitchens/kitchen-cotardo-03.jpg", alt: "Luxury kitchen with chandelier", caption: "Cotardo chandelier, Voorhees" },
        { src: "/images/projects/kitchens/kitchen-cotardo-01.jpg", alt: "Marble waterfall with dramatic chandelier", caption: "Cotardo, Voorhees" },
        { src: "/images/projects/kitchens/kitchen-meadows-01.jpg", alt: "White cabinetry with marble island", caption: "Meadows, Cherry Hill" },
        { src: "/images/projects/kitchens/kitchen-kim-01.jpg", alt: "White modern kitchen with oak floor", caption: "Kim, Moorestown" },
        { src: "/images/projects/kitchens/kitchen-holmes-01.jpg", alt: "Sage green cabinetry kitchen", caption: "Holmes, Mt Laurel" },
        { src: "/images/projects/kitchens/kitchen-shapiro-detail.jpg", alt: "Marble backsplash with pot filler", caption: "Shapiro detail, Voorhees" },
        { src: "/images/projects/kitchens/kitchen-cooke-01.jpg", alt: "Bright kitchen with stone island", caption: "Cooke, Cherry Hill" },
        { src: "/images/projects/kitchens/kitchen-silvestri-01.jpg", alt: "White cabinetry with brass pendants", caption: "Silvestri, Cherry Hill" },
      ]}
      faqs={[
        {
          q: "Can we stay in the house during the kitchen renovation?",
          a: "Usually yes. We set up a temporary kitchen zone and phase the work carefully. There are noisy days, but most families remain at home.",
        },
        {
          q: "How long does a kitchen renovation take?",
          a: "Most full kitchen projects run 8 to 12 weeks on site after design and permits are approved. Project timelines may vary.",
        },
        {
          q: "Do I need permits for a kitchen remodel in Cherry Hill?",
          a: "Structural changes, electrical work, plumbing modifications, and gas line work typically require permits through the Township. We handle the permitting process as part of our project management, so you are not chasing paperwork.",
        },
        {
          q: "How is a design-build firm different from a regular contractor?",
          a: "A design-build firm handles both the design and the construction of your project. Instead of hiring a designer, a cabinet shop, and a builder separately, you work with one team that owns the entire process from concept to completion.",
        },
      ]}
      cta={{
        eyebrow: "Plan a Kitchen",
        title: (
          <>
            Bring your current layout.
            <br />
            <span className="italic text-gold-200">We will map the better one.</span>
          </>
        ),
      }}
      related={[
        { label: "First-Floor Renovations", href: "/services/first-floor" },
        { label: "Home Additions", href: "/services/home-additions" },
        { label: "Basement Remodeling", href: "/services/basement" },
        { label: "Roofing", href: "/services/roofing" },
      ]}
    />
  );
}
