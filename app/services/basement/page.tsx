import type { Metadata } from "next";
import ServiceTemplate from "@/components/site/ServiceTemplate";

export const metadata: Metadata = {
  title: "Basement Remodeling — Cherry Hill, NJ Design-Build",
  description:
    "Finished basements by Creative Remodeling and Design — dry, warm, planned room by room, with the same finish quality as the rest of the house.",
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
            A floor of usable space
            <br />
            <span className="italic text-gold-400">that doesn&rsquo;t feel like a basement.</span>
          </>
        ),
        lede: "Most basements get finished as one room with a TV and beige carpet. We treat the basement the way we treat the rest of the floor — proper rooms, proper proportions, proper light, and the same finish quality as the level above.",
        image: "/images/project-bathroom.jpg",
        imageAlt: "Bright finished interior with marble tile and modern fixtures",
      }}
      intro={{
        eyebrow: "What a Finished Basement Should Be",
        headline: (
          <>
            Dry first.<br />
            <span className="italic text-gold-400">Beautiful second.</span>
          </>
        ),
        paragraphs: [
          "A basement renovation that ignores moisture is a basement renovation that gets re-done in five years. The first thing we do is read the basement honestly — sump pump, drainage, vapor barriers, water-table history, foundation cracks, mechanicals.",
          "Then we plan the rooms. A media zone, a play zone, a guest suite, a workout room, a wet bar, a pantry annex, sometimes a guest bath. Real rooms, with real walls, real ceiling heights and real lighting plans — not one large room divided by an area rug.",
          "And then we finish it the way we finish the rest of the house. Hardwood-look engineered flooring or large-format tile. Built-in millwork. Trim that matches the upstairs. Recessed lighting drawn into the ceiling plan. The upstairs and the downstairs read as one home.",
        ],
      }}
      scope={{
        eyebrow: "Typical Scope",
        headline: (
          <>
            What a basement build<br />
            <span className="italic text-gold-400">includes, end to end.</span>
          </>
        ),
        items: [
          {
            title: "Moisture + waterproofing",
            body: "Honest read of the existing condition, recommendations for waterproofing, drainage tie-ins, sump and dehumidifier sizing if needed.",
          },
          {
            title: "Layout + framing",
            body: "Proper rooms with engineered wall heights, sound-rated separations between media and play, structural sign-off on any beam relocations.",
          },
          {
            title: "Electrical + lighting plan",
            body: "Recessed lighting plan drawn into the ceiling, dedicated circuits for media, gym equipment, sub-panel upgrade if the existing service is light.",
          },
          {
            title: "HVAC + comfort",
            body: "Either tied into existing system with new returns and supplies, or a dedicated zone. Insulation behind walls so the floor doesn&rsquo;t feel cold under foot.",
          },
          {
            title: "Finish + millwork",
            body: "Engineered hardwood or large-format tile, built-in storage, wet bar cabinetry from our showroom, trim profiles that match the upstairs.",
          },
          {
            title: "Egress + safety",
            body: "Egress windows where required, smoke and CO planning, code-correct stair detailing — pulled in your township by our PM.",
          },
        ],
      }}
      story={{
        eyebrow: "A Recent Build",
        headline: (
          <>
            From a beige rec room
            <br />
            <span className="italic text-gold-200">to a real second floor.</span>
          </>
        ),
        body: "An older Voorhees Colonial had a 1,400 sq ft basement with one fluorescent fixture and a TV on a wall. We re-planned it as four rooms — media, play, gym, wet bar — added an egress window, brought in a new HVAC zone, and finished it with hardwood-look tile and built-in millwork.",
        image: "/images/project-modern-island.jpg",
        imageAlt: "Custom built-in millwork detail",
      }}
      faqs={[
        {
          q: "What if my basement has had water before?",
          a: "We&rsquo;ll tell you honestly whether it&rsquo;s ready to finish or whether waterproofing comes first. Some basements need exterior drainage or interior remediation before any framing goes in. We won&rsquo;t finish over a problem.",
        },
        {
          q: "How long does a basement take?",
          a: "Typical timelines are 10–14 weeks on site, plus 4–6 weeks of design and permits. Project timelines may vary.",
        },
        {
          q: "Can you build a guest suite or in-law setup?",
          a: "Yes — full bedrooms (with code-correct egress), guest baths, kitchenettes and dedicated entrances are common. Code requirements vary by township; we sort them out before drawings are finalized.",
        },
      ]}
      cta={{
        eyebrow: "Finish a Basement",
        title: (
          <>
            Show us your basement.
            <br />
            <span className="italic text-gold-200">We&rsquo;ll tell you what it could be.</span>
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
