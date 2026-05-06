import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/site/PageHeader";
import CTABand from "@/components/site/CTABand";
import ProcessChapters from "@/components/site/ProcessChapters";
import ReadingProgress from "@/components/site/ReadingProgress";
import LionDivider from "@/components/ui/LionDivider";

export const metadata: Metadata = {
  title: "The Process — How a Design-Build Project Works",
  description:
    "How Creative Remodeling and Design runs a project, from the first showroom conversation to the punch list. Drawings, demolition, framing, finish — chapter by chapter.",
  alternates: { canonical: "/process" },
};

const chapters = [
  {
    n: "I",
    title: "Discovery",
    duration: "Week 0 · One showroom conversation",
    body: "About an hour. We sit down at the showroom, walk through your house on paper, and sort out which questions are scope and which are wish-list. You leave with a real frame for what the project could be — and a real number to plan around.",
    bullets: [
      "Showroom visit by appointment in Cherry Hill",
      "Walk-through of your floor plan and photos",
      "Honest read on scope, sequence and feasibility",
      "Initial budget range, in writing",
    ],
    image: "/images/project-marble-foyer.jpg",
  },
  {
    n: "II",
    title: "Design",
    duration: "Weeks 1–6 · Drawings & 3D",
    body: "We draw the project. Floor plan, elevations, a full 3D walkthrough on the showroom modeling table. You touch the cabinet door, see the stone in your light, and walk through the kitchen before a hammer is swung. Engineering and permits start while you're refining materials.",
    bullets: [
      "Architectural drawings and structural engineering",
      "3D walkthroughs on the showroom modeling table",
      "Cabinetry, stone, tile and lighting all chosen on site",
      "Permits pulled by us in your township",
    ],
    image: "/images/project-modern-island.jpg",
  },
  {
    n: "III",
    title: "Build",
    duration: "Weeks 6–22 · On site",
    body: "Our crew shows up at 8 a.m. and works the day. The project manager runs every trade and checks in on a cadence we agree to up front. We dust-wall the work zone, run a daily clean-up, and document the build with photos and short videos so you have a record of what's behind every wall.",
    bullets: [
      "Demolition through final trim, all by our crew",
      "One project manager — one phone call",
      "Daily on-site presence, daily clean-up",
      "Behind-the-scenes documentation of every stage",
    ],
    image: "/images/hero-kitchen-warm.jpg",
  },
  {
    n: "IV",
    title: "Finish",
    duration: "Final week + 6 months",
    body: "A formal walk-through with your punch list. We close every item before we ask you to close the project. Then we follow up at six months to make sure everything still moves the way it should. We're still answering the phone two years later.",
    bullets: [
      "Final walk-through with a written punch list",
      "Every punch item closed before we leave",
      "Six-month follow-up visit, included",
      "Two-year workmanship warranty in writing",
    ],
    image: "/images/project-bathroom.jpg",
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
            Four chapters,
            <br />
            <span className="italic text-gold-400">one signature.</span>
          </>
        }
        lede="A design-build project is supposed to feel like one project, not five. Here&rsquo;s exactly how we run it from the first showroom conversation to the year-two phone call. Plain language, on purpose."
      />

      <ProcessChapters chapters={chapters} />

      <section className="bg-charcoal-500 text-ivory">
        <div className="container-site grid gap-12 py-24 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3 text-ivory/70">
              <span className="block h-px w-12 bg-gold-300" aria-hidden />
              Behind the Scenes
            </p>
            <h2 className="mt-6 font-serif text-[36px] leading-tight text-ivory sm:text-[44px] lg:text-[48px]">
              Demolition, framing,
              <br />
              <span className="italic text-gold-200">the parts no one shows.</span>
            </h2>
            <p className="mt-7 max-w-md font-sans text-[16px] leading-[1.85] text-ivory/80">
              We document the build the way our clients want to see it documented — not just the after photo. Demo days. The first-time-you-see-the-floor-from-the-yard moment when a wall comes down. The framers laughing at lunch. The PM walking the site at 7:55 a.m.
            </p>
            <p className="mt-5 max-w-md font-sans text-[16px] leading-[1.85] text-ivory/80">
              Most of it lives on{" "}
              <a className="link-underline text-ivory" href="https://www.instagram.com/luxurydesignbuild1/" target="_blank" rel="noreferrer">
                Instagram
              </a>
              . Some of the longer pieces live on YouTube. We&rsquo;re ramping that up — there&rsquo;s a lot to show.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7 lg:grid-cols-3">
            {[
              "/images/project-modern-island.jpg",
              "/images/hero-kitchen-warm.jpg",
              "/images/project-marble-foyer.jpg",
              "/images/project-bathroom.jpg",
              "/images/hero-kitchen-warm.jpg",
              "/images/project-modern-island.jpg",
            ].map((src, i) => (
              <div key={i} className="relative aspect-square overflow-hidden border border-ivory/10 bg-charcoal-600">
                <Image src={src} alt="" fill sizes="200px" className="object-cover opacity-90 transition-transform duration-700 hover:scale-105" />
                <span className="absolute bottom-2 right-2 font-sans text-[10px] uppercase tracking-eyebrow text-ivory/80">
                  / 0{i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20">
        <div className="container-site">
          <LionDivider />
          <p className="mx-auto mt-8 max-w-2xl text-center font-serif text-[24px] italic leading-[1.4] text-charcoal-400">
            &ldquo;You&rsquo;ll see the design before a hammer is swung.&rdquo;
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
