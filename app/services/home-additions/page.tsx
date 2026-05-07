import type { Metadata } from "next";
import ServiceTemplate from "@/components/site/ServiceTemplate";

export const metadata: Metadata = {
  title: "Custom Home Additions in Cherry Hill, NJ",
  description:
    "Design-build home additions in Cherry Hill, Voorhees, and Moorestown. Sunrooms, home offices, dining rooms, playrooms, and more, integrated seamlessly with your home.",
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
            Additions that look like
            <br />
            <span className="italic text-gold-400">they always belonged.</span>
          </>
        ),
        lede:
          "A well-designed addition does not announce itself. It completes a thought the original house was only halfway through. Proportions match. Rooflines resolve. Interior finishes carry forward rather than compete.",
        image: "/images/projects/additions/addition-tu-01.jpg",
        imageAlt: "Seamless home addition that matches the original architecture",
      }}
      intro={{
        eyebrow: "A New Chapter of the House",
        headline: (
          <>
            Not extra space.
            <br />
            <span className="italic text-gold-400">A new chapter of the house.</span>
          </>
        ),
        paragraphs: [
          "Most homeowners reach the conversation about an addition only after years of working around a limitation. A growing family that has outgrown its footprint. A home office that never stops competing with the dining table. A kitchen that needs to breathe. A dream of bringing the garden indoors.",
          "The wrong addition solves one problem and creates three. The right addition changes the way you live inside the entire home, not just the new room. That is the difference between a space that was bolted on and a space that feels inevitable.",
          "We approach every addition as an architectural question first, a construction question second, and a finish question third. That sequence is what allows the result to look quiet and intentional, rather than stitched together.",
        ],
      }}
      scope={{
        eyebrow: "What We Consider",
        headline: (
          <>
            What a Creative Remodeling
            <br />
            <span className="italic text-gold-400">addition considers.</span>
          </>
        ),
        items: [
          { title: "Architectural integration", body: "We study your home before we draw a single line. Roof pitch. Eave detailing. Window proportions. Siding language. The addition is then designed to speak the same architectural language." },
          { title: "Structural confidence", body: "Opening the envelope of an existing home is rarely simple. Load paths, beam sizing, foundation engineering, tie-in detailing, and HVAC and electrical rerouting are planned early." },
          { title: "Light and orientation", body: "A new room has the rare luxury of being designed around the sun from day one. We consider window placement, ceiling geometry, glazing ratio, and sightline priorities." },
          { title: "Interior continuity", body: "Flooring that resolves honestly where old meets new. Ceiling transitions that read intentional. Trim and millwork that carry the existing home&rsquo;s voice forward." },
          { title: "Permitting and code", body: "Additions bring the full weight of zoning, setback, easement, and permitting review. We manage that process carefully." },
          { title: "Sunrooms, offices, more", body: "Sunrooms, home offices, playrooms, dining rooms, garage additions, mudrooms and storage. Designed to grow with the family rather than be outgrown by it." },
        ],
      }}
      story={{
        eyebrow: "Additions We Love to Build",
        headline: (
          <>
            New square footage,
            <br />
            <span className="italic text-gold-200">same architectural language.</span>
          </>
        ),
        body: "Our addition work serves a full range of families and homes. Sunrooms and four-season rooms designed around light. Home offices engineered for quiet and daily focus. Playrooms that can absorb the beautiful chaos of childhood. Dining rooms built for the gatherings your home deserves to host. Garage additions designed to match the home rather than sit apart from it. Mudrooms and storage rooms that quietly organize everything else.",
        image: "/images/projects/additions/addition-tu-04.jpg",
        imageAlt: "Interior view of a bright open-plan home addition",
        quote: {
          text: "Joe transformed our project into a veritable showcase. Joe also has an excellent staff of professionals who provided meticulous workmanship.",
          attribution: "Bill W., Voorhees, NJ",
        },
      }}
      gallery={[
        { src: "/images/projects/additions/addition-tu-01.jpg", alt: "Butler's pantry with brass hardware", caption: "Tu butler's pantry, Mt Laurel" },
        { src: "/images/projects/additions/addition-tu-02.jpg", alt: "Modern open kitchen with art", caption: "Tu open-plan addition" },
        { src: "/images/projects/additions/addition-tu-03.jpg", alt: "Marble waterfall island with black hood", caption: "Tu kitchen island" },
        { src: "/images/projects/additions/addition-tu-04.jpg", alt: "Marble kitchen with bar seating", caption: "Tu kitchen with seating" },
      ]}
      faqs={[
        {
          q: "How long does a home addition take?",
          a: "Most additions run 4 to 7 months on site depending on size, complexity and township approval timelines. Project timelines may vary.",
        },
        {
          q: "Can you match the existing exterior exactly?",
          a: "In most cases yes. We source close matches or propose intentional blends so the final result feels cohesive from the street.",
        },
        {
          q: "Do you handle the permits and zoning approvals?",
          a: "Yes. We manage zoning, setback, and permitting review as part of our project management. You do not chase paperwork.",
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
