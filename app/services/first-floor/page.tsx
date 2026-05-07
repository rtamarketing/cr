import type { Metadata } from "next";
import ServiceTemplate from "@/components/site/ServiceTemplate";

export const metadata: Metadata = {
  title: "First-Floor Renovations in Cherry Hill, NJ",
  description:
    "Design-build first-floor renovations in Cherry Hill, Voorhees, and Moorestown. Reimagine flow, light, and finishes across your main level as one cohesive space.",
  alternates: { canonical: "/services/first-floor" },
};

export default function FirstFloorPage() {
  return (
    <ServiceTemplate
      serviceLabel="First-Floor Renovations"
      serviceSlug="first-floor"
      hero={{
        eyebrow: "Service · First-Floor Renovations",
        title: (
          <>
            A first floor that finally works
            <br />
            <span className="italic text-gold-400">the way you live.</span>
          </>
        ),
        lede:
          "The main level of a home carries more weight than any other. It is where mornings begin, where guests are welcomed, and where the rhythm of daily life plays out. We reimagine entire first floors as one coherent experience.",
        image: "/images/projects/kitchens/kitchen-silvestri-01.jpg",
        imageAlt: "Open first-floor renovation with kitchen, dining and living spaces flowing into one another",
      }}
      intro={{
        eyebrow: "Piecemeal Fixes Rarely Solve It",
        headline: (
          <>
            Why piecemeal fixes
            <br />
            <span className="italic text-gold-400">rarely solve the problem.</span>
          </>
        ),
        paragraphs: [
          "Most first floors that feel tired are not suffering from bad rooms. They are suffering from bad connections between rooms. A wall that interrupts sightlines. A kitchen that turns its back on the living space. A formal dining room no one enters. A narrow hallway that makes the whole floor feel smaller than it is.",
          "Renovating one room at a time tends to deepen the issue. A brand new kitchen inside an unchanged layout is often the moment homeowners realize the layout itself was the problem.",
          "We approach the first floor as a single design challenge. Flow, daylight, ceiling geometry, material continuity, and furniture planning are considered together, so the finished result feels both larger and calmer without adding a single square foot.",
        ],
      }}
      scope={{
        eyebrow: "What We Consider",
        headline: (
          <>
            What a Creative Remodeling
            <br />
            <span className="italic text-gold-400">first floor considers.</span>
          </>
        ),
        items: [
          { title: "Flow and circulation", body: "We study the routes your household actually uses. Entry to kitchen. Kitchen to dining. Living to outdoors. The layout is designed so those routes feel effortless rather than negotiated." },
          { title: "Sightlines and daylight", body: "What you see when you walk in the front door, what you see from the kitchen island, what the back of the house reveals at golden hour. Windows, openings, and ceiling heights treated as a single daylight strategy." },
          { title: "Structural confidence", body: "Opening up a first floor is rarely as simple as removing a wall. Load paths, beam sizing, HVAC rerouting, electrical and plumbing repositioning are engineered early." },
          { title: "Material continuity", body: "One flooring language across the main level. Ceiling transitions that resolve cleanly. Trim and millwork that carry a consistent voice from room to room." },
          { title: "Rooms that earn their place", body: "A dining room that is actually used. A formal living space that hosts. A mudroom sized for real family life. A powder room that greets guests with intention." },
          { title: "Build and final punch", body: "Demolition, framing, mechanicals, finish carpentry and final walkthrough run by one project manager and one accountable crew." },
        ],
      }}
      story={{
        eyebrow: "A Recent Build",
        headline: (
          <>
            A split-level,
            <br />
            <span className="italic text-gold-200">replanned for now.</span>
          </>
        ),
        body: "We removed two structural walls in a Cherry Hill split-level, realigned the kitchen and introduced one continuous flooring and trim package across the entire level. The home now feels larger without adding a single square foot.",
        image: "/images/projects/before-after/cooke-kitchen-after.jpg",
        imageAlt: "Open first-floor view connecting kitchen, dining and living spaces",
        quote: {
          text: "We recently purchased an older home that needed to be updated. I worked with their designer who listened to what I was looking for and made suggestions about how to accomplish my goals. It turned out better than I could have imagined.",
          attribution: "Merideth D., Marlton, NJ",
        },
      }}
      gallery={[
        { src: "/images/projects/additions/addition-tu-02.jpg", alt: "Modern open-plan kitchen with art", caption: "Tu first floor, Mt Laurel" },
        { src: "/images/projects/additions/addition-tu-03.jpg", alt: "Marble island with black hood", caption: "Tu open kitchen, Mt Laurel" },
        { src: "/images/projects/kitchens/kitchen-cooke-03.jpg", alt: "Open kitchen with dining table", caption: "Cooke, Cherry Hill" },
        { src: "/images/projects/kitchens/kitchen-galam-01.jpg", alt: "Black cabinetry first-floor", caption: "Galam, Marlton" },
        { src: "/images/projects/kitchens/kitchen-meadows-01.jpg", alt: "Open marble kitchen", caption: "Meadows, Cherry Hill" },
      ]}
      faqs={[
        {
          q: "Do first-floor renovations require permits?",
          a: "Yes, especially when structural changes are involved. We handle permit drawings, coordination and inspections.",
        },
        {
          q: "Can you phase work if we need to stay home?",
          a: "Yes. We build a phased schedule and temporary-use plan so daily life can continue as smoothly as possible.",
        },
        {
          q: "How long does a first-floor renovation take?",
          a: "Most projects run 12 to 20 weeks on site after design and permits are approved. Project timelines may vary based on scope and structural conditions.",
        },
      ]}
      cta={{
        eyebrow: "Replan the First Floor",
        title: (
          <>
            Bring your current layout.
            <br />
            <span className="italic text-gold-200">Let us redraw the floor.</span>
          </>
        ),
      }}
      related={[
        { label: "Kitchen Renovations", href: "/services/kitchen-renovations" },
        { label: "Home Additions", href: "/services/home-additions" },
        { label: "Basement Remodeling", href: "/services/basement" },
        { label: "Roofing", href: "/services/roofing" },
      ]}
    />
  );
}
