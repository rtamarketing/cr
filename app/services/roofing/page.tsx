import type { Metadata } from "next";
import ServiceTemplate from "@/components/site/ServiceTemplate";

export const metadata: Metadata = {
  title: "Custom Roofing in Cherry Hill, NJ",
  description:
    "Design-build roofing in Cherry Hill, Voorhees, and Moorestown. A quiet architectural envelope built to protect your home and complement its character for decades.",
  alternates: { canonical: "/services/roofing" },
};

export default function RoofingPage() {
  return (
    <ServiceTemplate
      serviceLabel="Roofing"
      serviceSlug="roofing"
      hero={{
        eyebrow: "Service · Roofing",
        title: (
          <>
            A roof deserves the same
            <br />
            <span className="italic text-gold-400">design discipline as the home.</span>
          </>
        ),
        lede: "A well-built roof is one of the most consequential and least celebrated parts of a home. It disappears visually when it is done right, performs silently for decades, and quietly protects every investment living underneath it.",
        image: "/images/projects/kitchens/kitchen-cotardo-01.jpg",
        imageAlt: "Refined roofline with crisp ridge and architectural shingle work",
      }}
      intro={{
        eyebrow: "Roofing Is Architecture",
        headline: (
          <>
            Roofing is architecture,
            <br />
            <span className="italic text-gold-400">not a commodity.</span>
          </>
        ),
        paragraphs: [
          "Most roofing conversations begin and end with the same question. How much will it cost, and how quickly can it be done? That framing is exactly why so many roofs look and behave like afterthoughts.",
          "We design and build roofs with the same discipline we bring to a kitchen, a first floor, or an addition. Pitch, proportion, material selection, ridge and valley geometry, ventilation, underlayment, flashing, and fastener detail are considered together.",
          "The goal is quiet. A roof that protects without failing, performs without noise, and complements without calling attention to itself.",
        ],
      }}
      scope={{
        eyebrow: "What We Consider",
        headline: (
          <>
            What a Creative Remodeling
            <br />
            <span className="italic text-gold-400">roof considers.</span>
          </>
        ),
        items: [
          {
            title: "Architectural integration",
            body: "A roof is part of the face of the house. Pitch, overhang, ridge detail, and shingle profile are treated as design decisions rather than defaults. The finished roof should feel native to the home.",
          },
          {
            title: "Structural confidence",
            body: "Decking condition, structural framing, fastener pull-out, and deflection are evaluated early. Where deficiencies exist, they are addressed and resolved before the new system goes on.",
          },
          {
            title: "Weather barrier strategy",
            body: "Underlayment, ice and water shield at vulnerable zones, drip edge detailing, and valley lining specified and installed with the attention that quietly determines how a roof performs in its twentieth year.",
          },
          {
            title: "Flashing as craftsmanship",
            body: "Chimneys, walls, skylights, vents, and dormers are where most roofs fail. We treat flashing as a craft rather than a checkbox, with step and counter detailing executed honestly.",
          },
          {
            title: "Ventilation and longevity",
            body: "A properly ventilated attic protects the roof system, the framing below it, and the climate inside the home. Intake and exhaust balanced intentionally.",
          },
          {
            title: "Architectural shingle, copper or metal",
            body: "Architectural-grade shingles with a manufacturer warranty, or standing-seam metal and copper where the home asks for it. Color matched to the home.",
          },
        ],
      }}
      story={{
        eyebrow: "Roofs We Love to Build",
        headline: (
          <>
            Full replacements
            <br />
            <span className="italic text-gold-200">to problem-solving roofs.</span>
          </>
        ),
        body: "Our roofing work serves a wide range of homes. Complete roof system replacements where the existing roof has reached the end of its service life. Roof work coordinated with a larger first-floor renovation, home addition, or full-home remodel. Architectural upgrades that take the opportunity to improve the home&rsquo;s presence. And problem-solving roofs inherited with previous errors, chronic leaks, or improvised flashing.",
        image: "/images/projects/kitchens/kitchen-cooke-03.jpg",
        imageAlt: "Detail of finished home roof and exterior craftsmanship",
        quote: {
          text: "His thought process is impeccable and he has never led us down the wrong path. His craftsmanship lives up to the standard of perfection.",
          attribution: "Michael H., Burlington, NJ",
        },
      }}
      gallery={[
        { src: "/images/projects/kitchens/kitchen-galam-01.jpg", alt: "Architectural detail on a Marlton home", caption: "Architectural quality detail" },
        { src: "/images/projects/kitchens/kitchen-shapiro-detail.jpg", alt: "Refined material detail", caption: "Material craftsmanship" },
      ]}
      faqs={[
        {
          q: "Do you offer warranties?",
          a: "Yes. Manufacturer warranties on the shingle (typically lifetime limited) and a Creative Remodeling workmanship warranty on the install. We are still answering the phone for roofs we put on a decade ago.",
        },
        {
          q: "Will I need to replace gutters too?",
          a: "Sometimes. If the gutters are sagging, undersized for the roof area, or pulling away from the fascia, we will quote them with the roof. Often it is the right time to upgrade to oversized 6-inch or to copper.",
        },
        {
          q: "Can you handle insurance claims after a storm?",
          a: "We can document the damage and work with your adjuster, but we do not do storm-chaser work. If the roof needs replacement, we replace it on its merits.",
        },
      ]}
      cta={{
        eyebrow: "Walk the Roof",
        title: (
          <>
            Get an honest read
            <br />
            <span className="italic text-gold-200">on what your roof needs.</span>
          </>
        ),
      }}
      related={[
        { label: "Kitchen Renovations", href: "/services/kitchen-renovations" },
        { label: "First-Floor Renovations", href: "/services/first-floor" },
        { label: "Home Additions", href: "/services/home-additions" },
        { label: "Basement Remodeling", href: "/services/basement" },
      ]}
    />
  );
}
