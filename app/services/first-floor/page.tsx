import type { Metadata } from "next";
import ServiceTemplate from "@/components/site/ServiceTemplate";

export const metadata: Metadata = {
  title: "First-Floor Renovations — Cherry Hill, NJ Design-Build",
  description:
    "First-floor redesign and renovation by Creative Remodeling and Design. Open plans, structural changes, cohesive finishes and single-team project management.",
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
            Open the walls,
            <br />
            <span className="italic text-gold-400">keep the character.</span>
          </>
        ),
        lede:
          "When families say they need more space, they often need better space. We redesign the first floor so kitchen, dining and living areas finally work as one.",
        image: "/images/project-marble-foyer.jpg",
        imageAlt: "Bright first-floor interior with large-format tile and updated entry sequence",
      }}
      intro={{
        eyebrow: "What Changes",
        headline: (
          <>
            Better flow,
            <br />
            <span className="italic text-gold-400">without losing warmth.</span>
          </>
        ),
        paragraphs: [
          "We start with structure and circulation: which walls can move, where beams need to go, and how traffic moves from entry to kitchen to family room.",
          "Then we unify the entire level. Flooring, trim profiles, stair details and lighting are coordinated so the floor reads as one thoughtful composition.",
          "The result isn&rsquo;t just more open square footage. It&rsquo;s a calmer first floor that performs better every day.",
        ],
      }}
      scope={{
        eyebrow: "Typical Scope",
        headline: (
          <>
            End-to-end first-floor
            <br />
            <span className="italic text-gold-400">replanning and build.</span>
          </>
        ),
        items: [
          { title: "Structural redesign", body: "Wall removals, beam engineering and township approvals coordinated before demo begins." },
          { title: "Kitchen + family-room integration", body: "Layout rework so kitchen, seating and dining zones connect naturally without bottlenecks." },
          { title: "Flooring continuity", body: "Seamless transitions across old and new areas, with finish selections that hold up in high-traffic family use." },
          { title: "Lighting and ceiling strategy", body: "Layered lighting plan and ceiling updates that remove dark corners and improve proportion." },
          { title: "Millwork and trim language", body: "Consistent casing, base, panel and built-in detailing so additions feel original to the house." },
          { title: "Managed execution", body: "Single project manager and coordinated trade sequencing from first demolition to final punch list." },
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
        image: "/images/project-modern-island.jpg",
        imageAlt: "Open first-floor view connecting kitchen, dining and living spaces",
      }}
      faqs={[
        {
          q: "Do first-floor renovations require permits?",
          a: "Yes, especially when structural changes are involved. We handle permit drawings, coordination and inspections.",
        },
        {
          q: "Can you phase work if we need to stay home?",
          a: "Yes. We build a phased schedule and temporary-use plan so daily life can continue as smoothly as possible.",
        },
      ]}
      cta={{
        eyebrow: "Replan the First Floor",
        title: (
          <>
            Bring your current layout.
            <br />
            <span className="italic text-gold-200">Let&rsquo;s redraw the floor.</span>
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
