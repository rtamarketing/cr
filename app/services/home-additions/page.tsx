import type { Metadata } from "next";
import ServiceTemplate from "@/components/site/ServiceTemplate";

export const metadata: Metadata = {
  title: "Home Additions — Cherry Hill, NJ Design-Build",
  description:
    "Custom home additions by Creative Remodeling and Design. New rooms, second-story expansions and seamless exterior-interior integration by one design-build team.",
  alternates: { canonical: "/services/home-additions" },
};

export default function HomeAdditionsPage() {
  return (
    <ServiceTemplate
      serviceLabel="Home Additions"
      serviceSlug="home-additions"
      hero={{
        eyebrow: "Service · Home Additions",
        title: (
          <>
            More room,
            <br />
            <span className="italic text-gold-400">as if it was always there.</span>
          </>
        ),
        lede:
          "A good addition should feel original to the home, not attached to it. We design structure, rooflines, materials and interior flow as one composition.",
        image: "/images/hero-kitchen-warm.jpg",
        imageAlt: "Expanded family home with updated kitchen and integrated addition",
      }}
      intro={{
        eyebrow: "What Makes Additions Work",
        headline: (
          <>
            Match the house,
            <br />
            <span className="italic text-gold-400">upgrade the life inside it.</span>
          </>
        ),
        paragraphs: [
          "The hardest part of an addition is not square footage. It&rsquo;s proportion: roof pitch, window rhythm, exterior materials and transition into the existing plan.",
          "We handle both architecture and execution in one team, which keeps the design intent intact through framing, envelope, interior finish and closeout.",
          "Whether it&rsquo;s a family-room addition, expanded kitchen footprint or new office wing, the goal is the same: it should feel inevitable, not obvious.",
        ],
      }}
      scope={{
        eyebrow: "Typical Scope",
        headline: (
          <>
            What an addition
            <br />
            <span className="italic text-gold-400">project includes.</span>
          </>
        ),
        items: [
          { title: "Site + zoning feasibility", body: "Setback, coverage and code checks early so design options are grounded in what can actually be approved." },
          { title: "Architecture + structural plan", body: "Plans, elevations and engineering that tie new structure into old safely and cleanly." },
          { title: "Exterior integration", body: "Roofline transitions, siding/brick/stucco matching and window language aligned to the existing home." },
          { title: "Interior reflow", body: "Updated circulation and room adjacencies so the addition improves the whole floor, not just one room." },
          { title: "MEP coordination", body: "HVAC, electrical and plumbing extensions sized correctly for new loads and long-term performance." },
          { title: "Construction + closeout", body: "Build sequencing, inspection management, punch list and final detailing with one accountable PM." },
        ],
      }}
      story={{
        eyebrow: "A Recent Build",
        headline: (
          <>
            New square footage,
            <br />
            <span className="italic text-gold-200">same architectural language.</span>
          </>
        ),
        body: "For a growing family, we added a rear wing that expanded the kitchen and created a larger family room. The new roof and window proportions were drawn to match the original house, so neighbors assume it was always built this way.",
        image: "/images/project-marble-foyer.jpg",
        imageAlt: "Interior view of a bright open-plan home addition",
      }}
      faqs={[
        {
          q: "How long does a home addition take?",
          a: "Most additions run 4-7 months on site depending on size, complexity and township approval timelines. Project timelines may vary.",
        },
        {
          q: "Can you match the existing exterior exactly?",
          a: "In most cases yes. We source close matches or propose intentional blends so the final result feels cohesive from the street.",
        },
      ]}
      cta={{
        eyebrow: "Plan an Addition",
        title: (
          <>
            Tell us what room
            <br />
            <span className="italic text-gold-200">your home is missing.</span>
          </>
        ),
      }}
      related={[
        { label: "Kitchen Renovations", href: "/services/kitchen-renovations" },
        { label: "First-Floor Renovations", href: "/services/first-floor" },
        { label: "Basement Remodeling", href: "/services/basement" },
        { label: "Roofing", href: "/services/roofing" },
      ]}
    />
  );
}
