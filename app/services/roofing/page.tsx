import type { Metadata } from "next";
import ServiceTemplate from "@/components/site/ServiceTemplate";

export const metadata: Metadata = {
  title: "Roofing — Cherry Hill, NJ Design-Build",
  description:
    "Architectural shingle, copper detailing, full tear-off and replacement. Roofing built by Creative Remodeling and Design to outlast the next two owners.",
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
            Built to outlast
            <br />
            <span className="italic text-gold-400">the next two owners.</span>
          </>
        ),
        lede: "We treat the roof the way we treat the kitchen — it&rsquo;s a piece of architecture, not a commodity install. Full tear-off, proper underlayment, ice and water shield where the code asks for it (and a foot or two further), flashings detailed by hand.",
        image: "/images/project-marble-foyer.jpg",
        imageAlt: "Architectural detailing on a custom-built home",
      }}
      intro={{
        eyebrow: "Why Most Roofs Fail Early",
        headline: (
          <>
            It&rsquo;s usually <span className="italic text-charcoal-300">not the shingle.</span>
            <br />
            <span className="italic text-gold-400">It&rsquo;s the detail underneath.</span>
          </>
        ),
        paragraphs: [
          "Almost every roof we replace was put on with the right shingle and the wrong details. Skimped underlayment. Step-flashing reused from the old roof. Pipe boots that age twice as fast as the field. Valleys cut tight. Drip edge missing on the gable ends.",
          "We do full tear-offs to the deck. We replace any rotten sheathing, drum-tight. We run synthetic underlayment over the whole roof, ice-and-water shield in the eaves, the valleys and around every penetration. We bend and step-flash every wall and chimney by hand. And we use architectural-grade shingles — or, where the home asks for it, copper, slate or metal.",
          "On historic homes around Moorestown and the old part of Cherry Hill, we match the original profile. On newer homes, we open the conversation up: there&rsquo;s a class of architectural shingle now that gives a slate look at a fraction of the cost.",
        ],
      }}
      scope={{
        eyebrow: "What's Included",
        headline: (
          <>
            A roof done<br />
            <span className="italic text-gold-400">to the deck.</span>
          </>
        ),
        items: [
          {
            title: "Full tear-off + sheathing",
            body: "Down to the deck. Any rotten or soft sheathing replaced. We don&rsquo;t shingle over.",
          },
          {
            title: "Underlayment + ice & water",
            body: "Synthetic underlayment over the entire field, ice-and-water shield in the eaves, valleys and around every penetration.",
          },
          {
            title: "Flashings + chimneys",
            body: "Step-flashing replaced (not reused). Counter-flashing cut into mortar joints where chimneys meet. Pipe boots replaced.",
          },
          {
            title: "Architectural shingle",
            body: "GAF, CertainTeed, Owens Corning architectural-grade shingles with a manufacturer warranty. Color matched to the home.",
          },
          {
            title: "Copper / metal where asked",
            body: "Standing-seam metal, copper bay roofs, copper gutters and downspouts on historic homes — built by hand.",
          },
          {
            title: "Ventilation + intake",
            body: "Ridge venting and proper intake at the soffits so the attic actually breathes — extends the life of the roof and keeps the upstairs cool.",
          },
        ],
      }}
      story={{
        eyebrow: "How We Sequence It",
        headline: (
          <>
            One day on,
            <br />
            <span className="italic text-gold-200">most roofs sealed by sundown.</span>
          </>
        ),
        body: "Most single-family roofs in our service area get torn off in the morning, dried-in by midday with synthetic underlayment, and finished within two to three working days. We tarp around the house overnight, ground-protect the landscaping, and clean up with a magnetic nail sweeper at the end of every day. Roofing rarely interrupts how you live in the house.",
        image: "/images/hero-kitchen-warm.jpg",
        imageAlt: "Detail of finished home craftsmanship",
      }}
      faqs={[
        {
          q: "Do you offer warranties?",
          a: "Yes. Manufacturer warranties on the shingle (typically lifetime limited) and a Creative Remodeling workmanship warranty on the install. We&rsquo;re still answering the phone for roofs we put on a decade ago.",
        },
        {
          q: "Will I need to replace gutters too?",
          a: "Sometimes. If the gutters are sagging, undersized for the roof area, or pulling away from the fascia, we&rsquo;ll quote them with the roof. Often it&rsquo;s the right time to upgrade to oversized 6-inch or to copper.",
        },
        {
          q: "Can you handle insurance claims after a storm?",
          a: "We can document the damage and work with your adjuster, but we don&rsquo;t do storm-chaser work. If the roof needs replacement, we replace it on its merits.",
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
