import type { Metadata } from "next";
import ServiceTemplate from "@/components/site/ServiceTemplate";

export const metadata: Metadata = {
  title: "Basement Remodeling in Cherry Hill, NJ",
  description:
    "Design-build basement renovations in Cherry Hill, Voorhees, and Moorestown. Transform your lower level into a refined, durable, and truly livable part of your home.",
  alternates: { canonical: "/services/basement" },
};

export default function BasementPage() {
  return (
    <ServiceTemplate
      serviceLabel="Basement Remodeling"
      serviceSlug="basement"
      hero={{
        eyebrow: "Service · Basement Remodeling",
        title: (
          <>
            Basements designed
            <br />
            <span className="italic text-gold-400">to be loved.</span>
          </>
        ),
        lede: "An unfinished basement is potential space waiting for direction. We treat the lower level with the same architectural discipline we bring to the main floor, so the basement becomes one of the most used and most flexible rooms in the home.",
        image: "/images/projects/basements/basement-silvestri-01.jpg",
        imageAlt: "Finished basement with built-in millwork and warm layered lighting",
      }}
      intro={{
        eyebrow: "More Than Finished",
        headline: (
          <>
            More than finished.
            <br />
            <span className="italic text-gold-400">Fully considered.</span>
          </>
        ),
        paragraphs: [
          "Most basements feel like basements long after they are technically complete. Ceilings sit too low because mechanicals were never planned around. Lighting compensates for a lack of daylight rather than embracing it. Moisture is treated as a surprise rather than a given. Finishes are chosen defensively, as if the room expects to disappoint.",
          "We design basements that do none of those things. We plan around structural and mechanical reality from day one, we choose materials that thrive in a lower-level environment, and we build rooms you would genuinely choose to spend time in, even when the rest of the house is empty.",
          "Your project begins inside our Cherry Hill showroom. Using 3D design software, our designers walk you through your future lower level before a single line is scored into the existing slab.",
        ],
      }}
      scope={{
        eyebrow: "What We Consider",
        headline: (
          <>
            What a Creative Remodeling
            <br />
            <span className="italic text-gold-400">basement considers.</span>
          </>
        ),
        items: [
          {
            title: "Ceiling planning around reality",
            body: "Ductwork, beams, sprinklers, and plumbing rarely cooperate with a perfectly flat ceiling. We study your mechanicals early and design ceilings that resolve those realities into something intentional.",
          },
          {
            title: "Moisture and envelope strategy",
            body: "A lower level that stays dry and quiet is the product of decisions made inside the walls long before the finishes go on. Vapor management, insulation, sump coordination, and subfloor systems handled during construction.",
          },
          {
            title: "Lighting that behaves like daylight",
            body: "Recessed ambient, wall washers, cove detailing, task lighting for work and play zones, and feature fixtures that anchor each area. The room should feel good at any hour without reminding you where you are.",
          },
          {
            title: "Acoustic and thermal comfort",
            body: "Insulation between floors, attention to HVAC zoning, and honest material choices make the difference between a basement that is used occasionally and one that is used daily.",
          },
          {
            title: "Durable finishes with design integrity",
            body: "Flooring that resists moisture without looking defensive about it. Wall systems that detail cleanly. Millwork engineered for where it lives. Cabinetry chosen for longevity first.",
          },
          {
            title: "Egress and safety",
            body: "Egress windows where required, smoke and CO planning, code-correct stair detailing, all coordinated with your township by our project manager.",
          },
        ],
      }}
      story={{
        eyebrow: "Basements We Love to Build",
        headline: (
          <>
            From a beige rec room
            <br />
            <span className="italic text-gold-200">to a real second floor.</span>
          </>
        ),
        body: "Our lower-level work serves a wide range of homes. Full second living rooms with refined seating and architectural millwork. Private guest suites with comfortable bedrooms and well-designed baths. Home theaters with proper acoustics and sightlines. Recreation and game spaces. Flexible multi-use basements that quietly serve as a playroom today, a home gym in the morning, and a hosting space on weekends.",
        image: "/images/projects/basements/basement-silvestri-01.jpg",
        imageAlt: "Custom built-in millwork detail in a finished basement",
        quote: {
          text: "Their work quality is exceptional, and they take immense pride in what they do. They finished the project on schedule and within the budget we agreed upon, a rarity in the industry.",
          attribution: "Michael T., Cherry Hill, NJ",
        },
      }}
      gallery={[
        { src: "/images/projects/basements/basement-silvestri-01.jpg", alt: "Finished basement with stone fireplace and navy millwork", caption: "Silvestri basement, Cherry Hill" },
        { src: "/images/projects/basements/basement-silvestri-bar-02.jpg", alt: "Basement bar lounge area", caption: "Silvestri bar lounge" },
      ]}
      faqs={[
        {
          q: "What if my basement has had water before?",
          a: "We will tell you honestly whether it is ready to finish or whether waterproofing comes first. Some basements need exterior drainage or interior remediation before any framing goes in. We will not finish over a problem.",
        },
        {
          q: "How long does a basement take?",
          a: "Typical timelines are 10 to 14 weeks on site, plus 4 to 6 weeks of design and permits. Project timelines may vary.",
        },
        {
          q: "Can you build a guest suite or in-law setup?",
          a: "Yes. Full bedrooms with code-correct egress, guest baths, kitchenettes and dedicated entrances are common. Code requirements vary by township. We sort them out before drawings are finalized.",
        },
      ]}
      cta={{
        eyebrow: "Finish a Basement",
        title: (
          <>
            Show us your basement.
            <br />
            <span className="italic text-gold-200">We will tell you what it could be.</span>
          </>
        ),
      }}
      related={[
        { label: "Kitchen Renovations", href: "/services/kitchen-renovations" },
        { label: "First-Floor Renovations", href: "/services/first-floor" },
        { label: "Home Additions", href: "/services/home-additions" },
        { label: "Roofing", href: "/services/roofing" },
      ]}
    />
  );
}
