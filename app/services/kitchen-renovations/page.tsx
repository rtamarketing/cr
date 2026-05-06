import type { Metadata } from "next";
import ServiceTemplate from "@/components/site/ServiceTemplate";

export const metadata: Metadata = {
  title: "Kitchen Renovations — Cherry Hill, NJ Design-Build",
  description:
    "Custom kitchen renovations by Creative Remodeling and Design in Cherry Hill, NJ. One design-build team from layout planning through final trim.",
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
            The room your family
            <br />
            <span className="italic text-gold-400">actually lives in.</span>
          </>
        ),
        lede:
          "We redesign kitchens to work at 7 a.m., at dinner, and on weekends with people over. Layout first, materials second, craftsmanship all the way through.",
        image: "/images/project-modern-island.jpg",
        imageAlt: "Custom kitchen with navy island, stone counters and warm pendant lighting",
      }}
      intro={{
        eyebrow: "How We Design Kitchens",
        headline: (
          <>
            Function first,
            <br />
            <span className="italic text-gold-400">beauty locked in.</span>
          </>
        ),
        paragraphs: [
          "Before we talk door styles, we map movement: prep zone, cook zone, clean-up zone, coffee zone, storage, and sight lines to the rest of the house.",
          "Then we dial in the finishes. Cabinet construction, stone selection, appliance integration, lighting layers and millwork detail are coordinated as one system.",
          "Because we design and build in one team, there&rsquo;s no gap between what gets drawn and what gets installed on site.",
        ],
      }}
      scope={{
        eyebrow: "Typical Scope",
        headline: (
          <>
            What a full kitchen
            <br />
            <span className="italic text-gold-400">renovation includes.</span>
          </>
        ),
        items: [
          { title: "Layout + traffic planning", body: "Reworked floor plan, circulation, island sizing and seating depth based on how your household actually uses the room." },
          { title: "Cabinetry + millwork", body: "Custom or semi-custom cabinetry packages, interior organizers, panels and trim details aligned to the architecture of your home." },
          { title: "Electrical + lighting", body: "Task, ambient and accent layers, under-cabinet lighting, dedicated appliance circuits and switch planning that makes sense in daily use." },
          { title: "Plumbing + appliance integration", body: "Sink placement, pot filler planning, venting strategy and built-in appliance integration coordinated before rough-in." },
          { title: "Surfaces + finishes", body: "Countertop and backsplash pairing, flooring transitions and hardware schedules so every finish feels intentional, not pieced together." },
          { title: "Build + final punch", body: "Demolition to final trim with one PM and one accountable crew, including closeout walk and post-completion follow-up." },
        ],
      }}
      story={{
        eyebrow: "A Recent Build",
        headline: (
          <>
            From closed-off galley
            <br />
            <span className="italic text-gold-200">to center of the home.</span>
          </>
        ),
        body: "For a Cherry Hill family, we removed two partitions, shifted the sink wall, and built a new island that anchors the entire first floor. The result: cleaner circulation, better storage, and a kitchen that finally matches how they live.",
        image: "/images/hero-kitchen-warm.jpg",
        imageAlt: "Warm kitchen remodel with custom cabinetry and stone island",
      }}
      faqs={[
        {
          q: "Can we stay in the house during the kitchen renovation?",
          a: "Usually yes. We set up a temporary kitchen zone and phase the work carefully. There are noisy days, but most families remain at home.",
        },
        {
          q: "How long does a kitchen renovation take?",
          a: "Most full kitchen projects run 8-12 weeks on site after design and permits are approved. Project timelines may vary.",
        },
      ]}
      cta={{
        eyebrow: "Plan a Kitchen",
        title: (
          <>
            Bring your current layout.
            <br />
            <span className="italic text-gold-200">We&rsquo;ll map the better one.</span>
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
