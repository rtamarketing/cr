import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/site/PageHeader";
import CTABand from "@/components/site/CTABand";
import SubscribeForm from "@/components/site/SubscribeForm";

export const metadata: Metadata = {
  title: "Journal. Notes from the Studio",
  description:
    "Notes on design‑build renovations, materials and the way South Jersey homes are evolving. From the Creative Remodeling and Design studio in Cherry Hill, NJ.",
  alternates: { canonical: "/journal" },
};

const planned = [
  {
    category: "Field Notes",
    title: "What &lsquo;design‑build&rsquo; actually means (and what it doesn&rsquo;t)",
    teaser:
      "Half the questions we get on a first call are still about the difference between a contractor, a designer and a design‑build firm. So we wrote it down once and for all.",
    eta: "March",
    image: "/images/projects/kitchens/kitchen-cotardo-01.jpg",
  },
  {
    category: "Materials",
    title: "Why we&rsquo;re drawing more quartzite and less marble in 2026",
    teaser:
      "Marble is still beautiful. Quartzite is still durable. The choice between them is more involved than the standard showroom advice. Worth writing about.",
    eta: "April",
    image: "/images/projects/kitchens/kitchen-shapiro-detail.jpg",
  },
  {
    category: "Behind the Scenes",
    title: "A fourteen-week first floor, in fourteen photographs",
    teaser:
      "Demolition day, the moment the load-bearing wall came down, the day the new island arrived. The build, told as a sequence.",
    eta: "April",
    image: "/images/projects/kitchens/kitchen-galam-01.jpg",
  },
  {
    category: "Field Notes",
    title: "The four questions to ask any remodeler before you sign",
    teaser:
      "Useful even if you do not hire us. Especially if you do not hire us.",
    eta: "May",
    image: "/images/projects/bathrooms/bathroom-tober-01.jpg",
  },
];

export default function JournalPage() {
  return (
    <>
      <PageHeader
        eyebrow="Journal"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/journal", label: "Journal" },
        ]}
        title={
          <>
            Notes from the studio.
          </>
        }
        lede="A short, slow-moving collection of pieces about the design‑build trade. Materials we love, mistakes we have learned to draw around, and the parts of a renovation no one explains until you are standing in the middle of one. The first essays publish in the first quarter."
        image={{ src: "/images/projects/kitchens/kitchen-shapiro-detail.jpg", alt: "Marble backsplash detail, the kind of moment our journal lingers on" }}
      />

      <section className="container-site py-10 sm:py-16 lg:py-20">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              Coming Soon
            </p>
            <h2 className="balance mt-4 font-serif text-[26px] leading-tight sm:mt-5 sm:text-[34px] lg:text-[38px]">
              Four pieces
              <br />
              <span className="italic text-gold-400">we are drafting now.</span>
            </h2>
            <p className="mt-5 max-w-xs font-sans text-[14px] leading-[1.7] text-charcoal-300 sm:mt-6 sm:leading-[1.75]">
              We would rather publish four good essays a year than forty thin ones. If there is a topic you would like us to write about,{" "}
              <a className="link-underline text-charcoal-500" href="/contact">
                tell us
              </a>
              .
            </p>
          </aside>

          <ul className="grid gap-4 self-start sm:gap-5 lg:col-span-8">
            {planned.map((p, i) => (
              <li
                key={i}
                data-rise
                data-reveal-delay={Math.min(i * 100, 400)}
                className="image-cinematic group grid grid-cols-1 overflow-hidden rounded-2xl border border-charcoal-100/60 bg-ivory shadow-soft transition-shadow duration-500 hover:shadow-soft-lg sm:grid-cols-5"
              >
                <div className="relative aspect-[4/3] sm:col-span-2 sm:aspect-auto">
                  <Image
                    src={p.image}
                    alt={p.title.replace(/&[a-z]+;/g, "")}
                    fill
                    sizes="(min-width: 640px) 240px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col p-6 sm:col-span-3 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-6">
                    <span className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-500">
                      {p.category}
                    </span>
                    <span className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">
                      Planned · {p.eta} 2026
                    </span>
                  </div>
                  <h3
                    className="mt-4 font-serif text-[22px] leading-tight text-charcoal-500 sm:text-[24px]"
                    dangerouslySetInnerHTML={{ __html: p.title }}
                  />
                  <p
                    className="mt-3 font-sans text-[14px] leading-[1.65] text-charcoal-300 sm:leading-[1.7]"
                    dangerouslySetInnerHTML={{ __html: p.teaser }}
                  />
                  <p className="mt-5 font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-200 sm:text-[11px]">
                    Drafting in the studio
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ivory-200/40 py-12 sm:py-16">
        <div className="container-site grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              Be the first to read them
            </p>
            <h2 className="balance mt-4 font-serif text-[26px] leading-tight sm:mt-5 sm:text-[34px] lg:text-[38px]">
              Subscribe. One essay
              <br />
              <span className="italic text-gold-400">in your inbox at a time.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <SubscribeForm />
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Or skip the reading"
        title={
          <>
            Tell us about a project
            <br />
            <span className="italic text-gold-200">you are thinking through.</span>
          </>
        }
      />
    </>
  );
}
