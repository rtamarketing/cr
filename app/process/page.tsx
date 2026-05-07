import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/site/PageHeader";
import CTABand from "@/components/site/CTABand";
import ProcessChapters from "@/components/site/ProcessChapters";
import ReadingProgress from "@/components/site/ReadingProgress";
import LionDivider from "@/components/ui/LionDivider";

export const metadata: Metadata = {
  title: "The Process. How a Design-Build Project Works",
  description:
    "How Creative Remodeling and Design runs a project, from the first showroom conversation to the punch list. Drawings, demolition, framing, finish, chapter by chapter.",
  alternates: { canonical: "/process" },
};

const chapters = [
  {
    n: "I",
    title: "Discovery",
    duration: "Week 0. One showroom conversation",
    body: "About an hour. We sit down at the showroom, walk through your house on paper, and sort out which questions are scope and which are wish-list. You leave with a real frame for what the project could be, and a real number to plan around.",
    bullets: [
      "Showroom visit by appointment in Cherry Hill",
      "Walk-through of your floor plan and photos",
      "Honest read on scope, sequence and feasibility",
      "Initial budget range, in writing",
    ],
    image: "/images/projects/kitchens/kitchen-cooke-01.jpg",
  },
  {
    n: "II",
    title: "Design and 3D",
    duration: "Weeks 1 to 6. Drawings and 3D",
    body: "We draw the project. Floor plan, elevations, a full 3D walkthrough on the showroom modeling table. You touch the cabinet door, see the stone in your light, and walk through the kitchen before a hammer is swung. Engineering and permits start while you are refining materials.",
    bullets: [
      "Architectural drawings and structural engineering",
      "3D walkthroughs on the showroom modeling table",
      "Cabinetry, stone, tile and lighting all chosen on site",
      "Permits pulled by us in your township",
    ],
    image: "/images/projects/kitchens/kitchen-cotardo-01.jpg",
  },
  {
    n: "III",
    title: "Agreement",
    duration: "Week 6. Scope and contract",
    body: "When the design feels right and the material direction is clear, we prepare a transparent scope, a detailed estimate, and a project plan that accounts for timeline, sequencing, permitting, and the realistic moments a renovation tends to reveal. Our design agreement is a professional step, not a sales tactic.",
    bullets: [
      "Detailed written scope and estimate",
      "Project schedule with sequencing and milestones",
      "Final material orders placed",
      "Permits secured before demolition",
    ],
    image: "/images/process/process-02.jpg",
  },
  {
    n: "IV",
    title: "Demolition",
    duration: "Week 7. Protection then teardown",
    body: "The physical work begins with protection, not destruction. Floors are covered. Adjacent rooms are sealed. Dust containment is set up before a single wall is opened. Then, with care and control, the existing space is taken down to reveal the structural and mechanical reality the design has been planned around.",
    bullets: [
      "Floor and adjacent-room protection",
      "Dust containment with plastic walls",
      "Controlled demolition to reveal structure",
      "Daily clean-up and waste removal",
    ],
    image: "/images/process/process-01.jpg",
  },
  {
    n: "V",
    title: "Construction",
    duration: "Weeks 8 to 22. On site, every working day",
    body: "Our crew shows up at 8 a.m. and works the day. The project manager runs every trade and checks in on a cadence we agree to up front. Joe visits active projects regularly, often more than once a day. We document the build with photos and short videos so you have a record of what is behind every wall.",
    bullets: [
      "Framing, mechanicals, finish carpentry by our crew",
      "One project manager. One phone call",
      "Daily on-site presence, daily clean-up",
      "Behind-the-scenes documentation of every stage",
    ],
    image: "/images/projects/before-after/cooke-kitchen-after.jpg",
  },
  {
    n: "VI",
    title: "Final Reveal",
    duration: "Final week plus 6 months",
    body: "A formal walk-through with your punch list. We close every item before we ask you to close the project. Then we follow up at six months to make sure everything still moves the way it should. We are still answering the phone two years later.",
    bullets: [
      "Final walk-through with a written punch list",
      "Every punch item closed before we leave",
      "Six-month follow-up visit, included",
      "Two-year workmanship warranty in writing",
    ],
    image: "/images/projects/kitchens/kitchen-cooke-03.jpg",
  },
];

export default function ProcessPage() {
  return (
    <>
      <ReadingProgress />
      <PageHeader
        eyebrow="The Process"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/process", label: "Process" },
        ]}
        title={
          <>
            Six chapters,{" "}
            <span className="italic text-gold-400">one signature.</span>
          </>
        }
        lede="A design‑build project is supposed to feel like one project, not five. Here is exactly how we run it from the first showroom conversation to the year-two phone call. Plain language, on purpose."
        image={{ src: "/images/projects/kitchens/kitchen-cotardo-02.jpg", alt: "A finished Creative Remodeling project" }}
      />

      <ProcessChapters chapters={chapters} />

      <section className="bg-ivory-200/40 py-10 sm:py-16 lg:py-20">
        <div className="container-site grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              Tools That Keep Your Project On Track
            </p>
            <h2 className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[36px] lg:text-[44px]">
              Our process is not a promise.
              <br />
              <span className="italic text-gold-400">It is a system.</span>
            </h2>
          </div>
          <ul className="grid gap-5 sm:gap-6 lg:col-span-7 sm:grid-cols-2">
            {[
              { t: "Professional 3D Design", d: "You see your future space before it exists. Layouts, lighting, finishes, and proportions reviewed in visual form." },
              { t: "Construction Management", d: "Every phase of your project is tracked, documented, and communicated through a system built for exactly this purpose." },
              { t: "Secure Client Portal", d: "Selections. Approvals. Progress photos. Schedule updates. Direct communication with our team. Everything visible and recorded." },
              { t: "On-Site Project Manager", d: "Joe visits active projects regularly. The project manager is a phone call away. Updates land on a schedule, not when you ask." },
            ].map((tool) => (
              <li key={tool.t} className="border-t border-charcoal-100/60 pt-5 sm:pt-6">
                <h3 className="font-serif text-[20px] leading-tight text-charcoal-500 sm:text-[22px]">{tool.t}</h3>
                <p className="mt-2 font-sans text-[14px] leading-[1.65] text-charcoal-300 sm:leading-[1.7]">{tool.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-charcoal-500 text-ivory">
        <div className="container-site grid gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3 text-ivory/70">
              <span className="block h-px w-12 bg-gold-300" aria-hidden />
              Behind the Scenes
            </p>
            <h2 className="balance mt-5 font-serif text-[28px] leading-tight text-ivory sm:text-[36px] lg:text-[44px]">
              Demolition, framing,
              <br />
              <span className="italic text-gold-200">the parts no one shows.</span>
            </h2>
            <p className="mt-6 max-w-md font-sans text-[15px] leading-[1.85] text-ivory/80 sm:text-[16px]">
              We document the build the way our clients want to see it documented. Not just the after photo. Demo days. The first-time-you-see-the-floor-from-the-yard moment when a wall comes down. The framers laughing at lunch. The PM walking the site at 7:55 a.m.
            </p>
            <p className="mt-4 max-w-md font-sans text-[15px] leading-[1.85] text-ivory/80 sm:text-[16px]">
              Most of it lives on{" "}
              <a className="link-underline text-ivory" href="https://www.instagram.com/luxurydesignbuild1/" target="_blank" rel="noreferrer">
                Instagram
              </a>
              . Some of the longer pieces live on YouTube. We are ramping that up. There is a lot to show.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7 lg:grid-cols-3">
            {[
              "/images/projects/kitchens/kitchen-cooke-02.jpg",
              "/images/projects/kitchens/kitchen-silvestri-01.jpg",
              "/images/projects/before-after/budic-04.jpg",
              "/images/projects/basements/basement-silvestri-bar-02.jpg",
              "/images/projects/additions/addition-tu-04.jpg",
              "/images/projects/kitchens/kitchen-cooke-03.jpg",
            ].map((src, i) => (
              <div key={i} className="img-frame relative aspect-square border-ivory/10">
                <Image src={src} alt="" fill sizes="200px" className="object-cover opacity-95 transition-transform duration-700 hover:scale-105" />
                <span className="absolute bottom-2 right-2 font-sans text-[10px] uppercase tracking-eyebrow text-ivory/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                  / 0{i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-12 sm:py-16">
        <div className="container-site">
          <LionDivider />
          <p className="mx-auto mt-7 max-w-2xl text-center font-serif text-[22px] italic leading-[1.4] text-charcoal-400 sm:text-[24px]">
            &ldquo;You will see the design before a hammer is swung.&rdquo;
          </p>
        </div>
      </section>

      <CTABand
        eyebrow="Start the Process"
        title={
          <>
            Chapter one is
            <br />
            <span className="italic text-gold-200">a showroom conversation.</span>
          </>
        }
      />
    </>
  );
}
