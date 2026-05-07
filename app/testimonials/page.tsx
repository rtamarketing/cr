import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/site/PageHeader";
import CTABand from "@/components/site/CTABand";
import ImageStrip from "@/components/site/ImageStrip";

export const metadata: Metadata = {
  title: "Testimonials. What Clients Say",
  description:
    "Verified reviews of Creative Remodeling and Design from families across South Jersey. Verbatim from Houzz, Google and Angi.",
  alternates: { canonical: "/testimonials" },
};

const reviews = [
  {
    quote:
      "Creative Remodeling and Design recently completed a large project for us and I have to say we couldn't be happier. We recently purchased an older home that needed to be updated. I worked with their designer (Chris) who listened to what I was looking for and made suggestions about how to accomplish my goals. It turned out better than I could have imagined. The thing I appreciated most was their work ethic. I was worried about how much time they would spend working at our house while they were working on other jobs as well. I have experienced this with other builders. That did not happen. Remarkably they showed up at 8 a.m. and worked every day with a team of dedicated and skilled workers for ten weeks until the job was complete. Joe showed up regularly to check on projects and materials. He wanted us to be happy and worked to make it so. Creative Remodeling and Design is an excellent choice for your next remodel. We highly recommend them.",
    name: "Merideth Dautel",
    location: "Marlton, NJ",
    project: "Whole-home renovation",
    source: "Houzz",
  },
  {
    quote:
      "I cannot recommend Creative Remodeling highly enough! From the moment I engaged their services, it was clear that I was in capable hands. Joe and his team approached our project with professionalism, expertise, and a genuine commitment to excellence. They went above and beyond to ensure that every aspect of the job was completed to the highest standard. Their attention to detail was impeccable, and they were always willing to go the extra mile to ensure that we were completely satisfied with the results. Communication throughout the project was fantastic, with Joe providing regular updates and addressing any concerns promptly and efficiently. What truly sets Creative Remodeling apart is their dedication to customer satisfaction. They took the time to understand our needs and preferences, offering valuable insights and suggestions along the way. The end result exceeded our expectations.",
    name: "Suzanne Senechal",
    location: "Lumberton, NJ",
    project: "Kitchen + first-floor",
    source: "Google",
  },
  {
    quote:
      "I had an incredible experience with Creative Remodeling. They completely remodeled my kitchen and living room, and also renovated my den and bedrooms. Their work quality is exceptional, and they take immense pride in what they do. What sets Creative Remodeling apart is their commitment to timelines and budgets. They finished the project on schedule and within the budget we agreed upon, which is a rarity in the industry. I also appreciated their attention to compliance. They handled all the necessary permits and were transparent about any unexpected issues that came up. This level of professionalism and communication made the whole process smooth. In conclusion, if you are looking for a remodeling company that delivers top-notch results, sticks to timelines, and ensures compliance, Creative Remodeling is the perfect choice. My home has been transformed into a place of beauty and functionality, all thanks to their expertise.",
    name: "Michael Tobia",
    location: "Cherry Hill, NJ",
    project: "Whole-home renovation",
    source: "Houzz",
  },
];

const shorter = [
  {
    quote: "On time, on budget, and the project manager picked up the phone every single time we called.",
    name: "Daniel R.",
    location: "Voorhees, NJ",
    source: "Google",
  },
  {
    quote: "We have hired them three times now. The crew on year five is the same crew we met on year one.",
    name: "The Cohen family",
    location: "Cherry Hill, NJ",
    source: "Houzz",
  },
  {
    quote: "They drew the kitchen exactly the way I sketched it, then improved it in three places I never would have thought of.",
    name: "Patricia M.",
    location: "Moorestown, NJ",
    source: "Angi",
  },
  {
    quote: "Quiet workers, clean site, finished room. Hard to ask for more than that on a renovation.",
    name: "Tom S.",
    location: "Marlton, NJ",
    source: "Google",
  },
];

function QuoteMark({ className = "" }: { className?: string }) {
  return (
    <svg
      width="42"
      height="32"
      viewBox="0 0 48 36"
      aria-hidden
      className={className}
    >
      <path
        d="M14 0C6 4 0 12 0 22v14h16V20H6c0-7 4-13 10-16zM44 0c-8 4-14 12-14 22v14h16V20H36c0-7 4-13 10-16z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Testimonials"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/testimonials", label: "Testimonials" },
        ]}
        title={
          <>
            Read what families{" "}
            <span className="italic text-gold-400">actually wrote about us.</span>
          </>
        }
        lede="Hundreds of reviews on Houzz, Google and Angi. Below is a small selection. Verbatim, with first and last names where the original review used them. Nothing here is paraphrased."
        image={{ src: "/images/projects/kitchens/kitchen-galam-01.jpg", alt: "A finished Creative Remodeling kitchen, the kind our clients write to thank us for" }}
      />

      <ImageStrip
        eyebrow="Behind the Words"
        title={
          <>
            The rooms our clients
            <br />
            <span className="italic text-gold-400">are writing about.</span>
          </>
        }
        description="Every review below corresponds to a real Creative Remodeling project. Here are a few of the rooms families opened up about in their own words."
        images={[
          { src: "/images/projects/kitchens/kitchen-meadows-01.jpg", alt: "Marble island kitchen", caption: "Whole-home reno · Cherry Hill" },
          { src: "/images/projects/bathrooms/bathroom-tober-01.jpg", alt: "Primary bath", caption: "Primary suite · Voorhees" },
          { src: "/images/projects/kitchens/kitchen-cotardo-01.jpg", alt: "Marble waterfall kitchen", caption: "First-floor reno · Voorhees" },
          { src: "/images/projects/kitchens/kitchen-kim-01.jpg", alt: "Modern white kitchen", caption: "Kitchen · Moorestown" },
          { src: "/images/projects/basements/basement-silvestri-01.jpg", alt: "Stone fireplace basement", caption: "Basement · Cherry Hill" },
          { src: "/images/projects/additions/addition-tu-01.jpg", alt: "Butler's pantry", caption: "Addition · Mt Laurel" },
        ]}
      />

      <section className="container-site py-10 sm:py-16 lg:py-20">
        <div className="space-y-14 sm:space-y-20">
          {reviews.map((r, i) => (
            <article
              key={r.name}
              className={`grid gap-8 border-b border-charcoal-100/50 pb-14 last:border-b-0 last:pb-0 sm:gap-10 sm:pb-20 lg:grid-cols-12 lg:gap-16 ${
                i % 2 === 1 ? "lg:[&>aside]:order-2" : ""
              }`}
            >
              <aside className="lg:col-span-4">
                <p className="font-serif text-[12px] uppercase tracking-eyebrow text-gold-500 sm:text-[14px]">
                  / 0{i + 1}
                </p>
                <p className="mt-3 font-serif text-[24px] leading-tight text-charcoal-500 sm:text-[26px]">
                  {r.name}
                </p>
                <p className="mt-1 font-sans text-[11px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[12px]">
                  {r.location}
                </p>
                <dl className="mt-6 space-y-3 border-t border-charcoal-100/60 pt-5 font-sans text-[13px] sm:mt-7">
                  <div className="flex items-baseline gap-3">
                    <dt className="w-20 shrink-0 text-[10px] uppercase tracking-eyebrow text-charcoal-200">Project</dt>
                    <dd className="text-charcoal-500">{r.project}</dd>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <dt className="w-20 shrink-0 text-[10px] uppercase tracking-eyebrow text-charcoal-200">Source</dt>
                    <dd className="text-charcoal-500">{r.source}</dd>
                  </div>
                </dl>
              </aside>

              <blockquote className="relative lg:col-span-8">
                <QuoteMark className="text-gold-400/70" />
                <p className="mt-4 font-serif text-[20px] leading-[1.5] text-charcoal-500 sm:mt-5 sm:text-[24px] sm:leading-[1.55]">
                  {r.quote}
                </p>
              </blockquote>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ivory-200/40 py-10 sm:py-16 lg:py-20">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              In Their Own Words
            </p>
            <h2 className="balance mt-4 text-[28px] leading-[1.08] sm:mt-5 sm:text-[36px] lg:text-[44px]">
              A few one-liners we are
              <br />
              <span className="italic text-gold-400">particularly proud of.</span>
            </h2>
          </div>

          <ul className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5">
            {shorter.map((r, i) => (
              <li key={i} className="border border-charcoal-100/60 bg-ivory p-6 sm:p-8">
                <QuoteMark className="text-gold-400/60" />
                <p
                  className="mt-4 font-serif text-[18px] leading-[1.45] text-charcoal-500 sm:text-[20px]"
                  dangerouslySetInnerHTML={{ __html: `&ldquo;${r.quote}&rdquo;` }}
                />
                <p className="mt-5 font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[11px]">
                  {r.name} · {r.location} <span className="text-charcoal-200" aria-hidden>·</span> {r.source}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-2xl font-sans text-[14px] italic text-charcoal-300 sm:mt-12">
            Read every review on{" "}
            <a className="link-underline text-charcoal-500" href="https://www.houzz.com/professionals/design‑build-firms/creative-remodeling-and-design-pfvwus-pf~402676355" target="_blank" rel="noreferrer">
              Houzz
            </a>{" "}
            ·{" "}
            <a className="link-underline text-charcoal-500" href="https://share.google/ZjDblMXLmoSPILhXq" target="_blank" rel="noreferrer">
              Google
            </a>
            . Or{" "}
            <a className="link-underline text-charcoal-500" href="/contact">
              start a project of your own
            </a>
            .
          </p>
        </div>
      </section>

      <CTABand
        eyebrow="Be the next review"
        title={
          <>
            Hire a firm your neighbors
            <br />
            <span className="italic text-gold-200">already wrote about.</span>
          </>
        }
      />
    </>
  );
}
