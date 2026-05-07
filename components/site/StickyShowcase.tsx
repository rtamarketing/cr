import StickyScroll, { type StickyChapter } from "@/components/site/StickyScroll";

const chapters: StickyChapter[] = [
  {
    n: "I",
    pillar: "Discovery & Design",
    title: "Drawn at the table.",
    body: "Every project starts inside our Cherry Hill showroom. We sit down with you, sort scope from wish-list, and translate a half-formed idea into a 3D walkthrough you can trust before any material is ordered.",
    image: "/images/projects/kitchens/kitchen-cotardo-01.jpg",
  },
  {
    n: "II",
    pillar: "Visualisation",
    title: "Modeled in 3D.",
    body: "You walk through your future kitchen, addition, or first floor on the showroom modeling table. Every cabinet door, every stone slab, every pendant. Decisions get easier when they happen in the room with you.",
    image: "/images/projects/kitchens/kitchen-meadows-01.jpg",
  },
  {
    n: "III",
    pillar: "Construction",
    title: "Built by our crew.",
    body: "Our team shows up at 8 a.m. and works the day. One project manager, one accountable phone call, one signature on the drawings. Joe on site every working day. Cleanup before sundown.",
    image: "/images/projects/kitchens/kitchen-galam-01.jpg",
  },
  {
    n: "IV",
    pillar: "Final Reveal",
    title: "Finished with care.",
    body: "Final walkthrough, written punch list, every item closed before we leave. Six-month follow-up included. We are still answering the phone two years later, because reputation gets built that way.",
    image: "/images/projects/kitchens/kitchen-kim-01.jpg",
  },
];

export function StickyShowcase() {
  return (
    <StickyScroll
      eyebrow="How We Work"
      heading={
        <>
          One project. <span className="italic text-gold-200">Four chapters.</span>
          <br />
          <span className="text-ivory">Zero handoffs.</span>
        </>
      }
      chapters={chapters}
      variant="dark"
    />
  );
}

export default StickyShowcase;
