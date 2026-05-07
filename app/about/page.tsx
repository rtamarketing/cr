import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/site/PageHeader";
import CTABand from "@/components/site/CTABand";
import LionDivider from "@/components/ui/LionDivider";
import Counter from "@/components/ui/Counter";

const generations = [
  {
    roman: "I",
    title: "The Grandfather",
    era: "First Generation, Mid-Century",
    body: "A builder by trade and instinct. Hand tools, hand-cut joinery, the kind of framing you can still see when a wall comes down on one of his houses sixty years later. Joe&rsquo;s grandfather is the reason &lsquo;built right&rsquo; is not a marketing line in this family. It is a memory.",
  },
  {
    roman: "II",
    title: "The Father",
    era: "Second Generation, 1970s onward",
    body: "Took the trade into the era of subdivisions and large-scale residential. Ran his own shop, taught Joe how to read a print before he could drive, and instilled the habit of walking the site at 7:55 a.m. so the crew sees you before they hear you.",
  },
  {
    roman: "III",
    title: "Joe",
    era: "Third Generation, 2007 to today",
    body: "Founded Creative Remodeling and Design in Cherry Hill in 2007. Twenty-plus years drawing, framing and finishing South Jersey homes. The first generation in the family to draw in 3D, but he still keeps a pencil in his shirt pocket.",
  },
];

export const metadata: Metadata = {
  title: "About. Three Generations of Craftsmen",
  description:
    "Creative Remodeling and Design is a third-generation, family-owned design-build firm in Cherry Hill, NJ. Meet Joe Sananes, the team, and the way we work.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    n: "I",
    title: "Drawn before it is built",
    body: "Every project gets full architectural drawings, 3D walkthroughs and a real materials list before demolition. The drawing is the contract. No surprises after the wall comes down.",
  },
  {
    n: "II",
    title: "One firm, one signature",
    body: "Design, planning, permits, demolition, framing, finish carpentry. Under one roof. You do not mediate between a designer and a contractor, because they are the same family of people.",
  },
  {
    n: "III",
    title: "On site, every working day",
    body: "Our crew shows up at 8 a.m. and works the day. Joe walks the site regularly. The project manager is one phone call. Not a queue.",
  },
  {
    n: "IV",
    title: "Accountable to the room",
    body: "If a finish does not sit right, we redo it. We answer the phone in year one and in year five. The reviews online are written by the families who actually lived through it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the Studio"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About" },
        ]}
        title={
          <>
            A family of craftsmen,{" "}
            <span className="italic text-gold-400">now in its third generation.</span>
          </>
        }
        lede="Creative Remodeling and Design is the family business Joe Sananes was raised inside. His grandfather was a builder. His father was a builder. Joe started swinging a hammer when most kids were studying for the SATs. The studio in Cherry Hill is where that twenty-plus years of craft now sits down with a pencil and a 3D modeling table."
        image={{ src: "/images/projects/kitchens/kitchen-cotardo-01.jpg", alt: "A finished Creative Remodeling kitchen" }}
      />

      <section className="container-site grid gap-8 py-12 sm:gap-10 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3">
            <span className="gold-rule" aria-hidden />
            What Design-Build Actually Means
          </p>
          <h2 className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[40px] lg:text-[48px]">
            We are a design-build firm,
            <br />
            <span className="italic text-charcoal-300">which is a long way of saying:</span>{" "}
            <span className="italic text-gold-400">we do not hand you off.</span>
          </h2>
          <div className="mt-6 space-y-4 font-sans text-[15px] leading-[1.8] text-charcoal-300 sm:mt-7 sm:text-[16px] sm:leading-[1.85]">
            <p>
              Most remodeling projects fail in the gaps between people. An architect draws. A contractor builds something slightly different. A cabinet store sells pieces that do not quite match. A homeowner spends weekends chasing estimates, comparing tile samples, and trying to stitch it all together.
            </p>
            <p>
              We built our company to close those gaps. As a design-build firm, we are responsible for every stage of your project under one roof. Concept, layout, 3D visualization, material selection, permitting, demolition, construction, finish carpentry, and the final walkthrough all live with us.
            </p>
            <p>
              You meet with one team. You approve one vision. You hold one company accountable from the first sketch to the last detail.
            </p>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="border-l-2 border-gold-400 bg-ivory-200/40 p-6 shadow-soft sm:p-7">
            <p className="eyebrow">By the numbers</p>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:gap-x-8">
              <div data-reveal data-reveal-delay="100">
                <dt className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">Generations</dt>
                <dd className="mt-1 font-serif text-[28px] text-charcoal-500 sm:text-[32px]">III</dd>
              </div>
              <div data-reveal data-reveal-delay="200">
                <dt className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">Years of craft</dt>
                <dd className="mt-1 font-serif text-[28px] text-charcoal-500 sm:text-[32px]"><Counter value={20} suffix="+" /></dd>
              </div>
              <div data-reveal data-reveal-delay="300">
                <dt className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">Projects delivered</dt>
                <dd className="mt-1 font-serif text-[28px] text-charcoal-500 sm:text-[32px]"><Counter value={600} suffix="+" /></dd>
              </div>
              <div data-reveal data-reveal-delay="400">
                <dt className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">Referrals</dt>
                <dd className="mt-1 font-serif text-[28px] text-charcoal-500 sm:text-[32px]"><Counter value={85} suffix="%" /></dd>
              </div>
            </dl>
          </div>

          <figure className="mt-7 border-l-2 border-charcoal-200/60 pl-5 sm:mt-8 sm:pl-6">
            <blockquote className="font-serif text-[20px] leading-snug italic text-charcoal-500 sm:text-[22px]">
              &ldquo;We believe in integrity, reputation, and client relationships. We pride ourselves on being honest and accountable in our business dealings.&rdquo;
            </blockquote>
            <figcaption className="mt-4 flex flex-wrap items-center gap-4">
              <Image
                src="/images/joe-signature.png"
                alt="Signature of Joe Sananes"
                width={140}
                height={70}
                className="h-10 w-auto object-contain sm:h-12"
              />
              <span className="font-sans text-[11px] uppercase tracking-eyebrow text-charcoal-300">
                Joe Sananes, Owner
              </span>
            </figcaption>
          </figure>
        </aside>
      </section>

      <section aria-labelledby="lineage-heading" className="border-y border-charcoal-100/60 bg-ivory-200/40 py-12 sm:py-20 lg:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow inline-flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              The Lineage
              <span className="gold-rule" aria-hidden />
            </p>
            <h2 id="lineage-heading" className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[40px] lg:text-[48px]">
              Three generations,
              <br />
              <span className="italic text-gold-400">one workbench.</span>
            </h2>
            <p className="mt-5 font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-6 sm:text-[16px] sm:leading-[1.75]">
              The trade was passed down at the kitchen table the same way most families pass down recipes. Joe is the third generation in his family to build with his hands. His grandfather did this work. His father did this work. Below is the short version.
            </p>
          </div>

          <ol className="relative mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {generations.map((g, i) => (
              <li
                key={g.roman}
                data-reveal
                data-reveal-delay={i * 150}
                className="tilt-card relative flex flex-col gap-4 border border-charcoal-100/60 bg-ivory p-6 shadow-soft hover:shadow-soft-lg sm:p-8"
              >
                <span className="font-serif text-[56px] leading-none text-gold-400/80 sm:text-[60px]">
                  {g.roman}
                </span>
                <p className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">
                  {g.era}
                </p>
                <h3 className="font-serif text-[22px] leading-tight text-charcoal-500 sm:text-[26px]">
                  {g.title}
                </h3>
                <p
                  className="font-sans text-[14px] leading-[1.7] text-charcoal-300 sm:leading-[1.75]"
                  dangerouslySetInnerHTML={{ __html: g.body }}
                />
              </li>
            ))}
          </ol>

          <LionDivider className="mt-10 sm:mt-12" />
          <p className="mt-6 text-center font-serif text-[18px] italic text-charcoal-400 sm:mt-7 sm:text-[20px]">
            &ldquo;Family-owned businesses matter. People look for them. They do not want a cookie cutter.&rdquo;
          </p>
        </div>
      </section>

      <section className="bg-charcoal-500 text-ivory">
        <div className="container-site grid items-center gap-8 py-12 sm:gap-10 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3 text-ivory/70">
              <span className="block h-px w-10 bg-gold-300 sm:w-12" aria-hidden />
              Meet Joe
            </p>
            <h2 className="balance mt-4 font-serif text-[28px] leading-[1.08] text-ivory sm:mt-5 sm:text-[40px] lg:text-[48px]">
              The third generation,<br />
              <span className="italic text-gold-200">on the floor every day.</span>
            </h2>
            <div className="mt-5 space-y-4 font-sans text-[15px] leading-[1.8] text-ivory/80 sm:mt-6 sm:text-[16px] sm:leading-[1.85]">
              <p>
                Joe (Assaf) Sananes leads every Creative Remodeling project. He started in his father&rsquo;s shop, learned framing and finish carpentry from his grandfather, and has been drawing kitchens for South Jersey families for more than twenty years.
              </p>
              <p>
                Clients come to him to walk through a half-formed idea. They leave with a plan, a sequence and a price they can actually live inside. He is the reason the same families keep calling back when the next room needs work.
              </p>
            </div>

            <div className="mt-7 sm:mt-8">
              <Image
                src="/images/joe-signature.png"
                alt="Signature of Joe Sananes"
                width={357}
                height={201}
                className="h-16 w-auto object-contain invert sm:h-20"
              />
              <p className="mt-3 font-sans text-[10px] uppercase tracking-eyebrow text-gold-200 sm:text-[11px]">
                Joe (Assaf) Sananes <span className="text-ivory/40" aria-hidden>·</span> Owner, Third Generation
              </p>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <div className="img-frame relative col-span-2 aspect-[5/3] w-full border-0">
                <Image
                  src="/images/projects/kitchens/kitchen-galam-01.jpg"
                  alt="A finished Creative Remodeling kitchen with black cabinetry, marble waterfall island, and gold pendants"
                  fill
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="img-frame relative aspect-square w-full border-0">
                <Image
                  src="/images/projects/bathrooms/bathroom-tober-01.jpg"
                  alt="Primary bath with marble shower bench"
                  fill
                  sizes="(min-width: 1024px) 28vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="img-frame relative aspect-square w-full border-0">
                <Image
                  src="/images/projects/basements/basement-silvestri-01.jpg"
                  alt="Finished basement with stone fireplace"
                  fill
                  sizes="(min-width: 1024px) 28vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <p className="mt-3 font-sans text-[11px] uppercase tracking-eyebrow text-ivory/55 sm:mt-4 sm:text-[12px]">
              Recent builds, Marlton + Voorhees + Cherry Hill
            </p>
          </div>
        </div>
      </section>

      <section className="container-site py-12 sm:py-20 lg:py-24">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              What We Stand For
            </p>
            <h2 className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[40px] lg:text-[44px]">
              Four principles<br />
              we do not bend.
            </h2>
            <p className="mt-5 max-w-xs font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-6 sm:leading-[1.75]">
              Anyone can claim quality. These are the four things our clients can hold us to. Written down, in plain English. More than eighty-five percent of our new projects come from client referrals. That number is the outcome of treating every home as if the next homeowner in the neighborhood is already watching.
            </p>
          </div>

          <ol className="grid gap-6 sm:gap-7 lg:col-span-8 lg:grid-cols-2">
            {principles.map((p) => (
              <li key={p.n} className="border-t border-charcoal-100/60 pt-5 sm:pt-6">
                <p className="font-serif text-[32px] leading-none text-gold-400/80 sm:text-[36px]">{p.n}</p>
                <h3 className="mt-3 font-serif text-[20px] leading-tight text-charcoal-500 sm:text-[22px]">
                  {p.title}
                </h3>
                <p className="mt-3 font-sans text-[14px] leading-[1.65] text-charcoal-300 sm:leading-[1.7]">
                  {p.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABand
        eyebrow="Visit the Studio"
        title={
          <>
            Bring your floor plan.<br />
            <span className="italic text-gold-200">We will bring the pencil.</span>
          </>
        }
        body="The first conversation is at our Cherry Hill showroom, by appointment. About an hour. You leave with answers, not a brochure."
      />
    </>
  );
}
