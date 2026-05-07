import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/site/PageHeader";
import LeadForm from "@/components/site/LeadForm";
import ImageStrip from "@/components/site/ImageStrip";

export const metadata: Metadata = {
  title: "Contact. Creative Remodeling and Design",
  description:
    "Talk to Creative Remodeling and Design. Phone, email and a contact form for projects in Cherry Hill, Voorhees, Moorestown, Marlton and Mt Laurel, NJ.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/contact", label: "Contact" },
        ]}
        title={
          <>
            Tell us about{" "}
            <span className="italic text-gold-400">your home.</span>
          </>
        }
        lede="Send us a few details and we will be in touch within one business day. Most first conversations happen at our Cherry Hill showroom, by appointment. About an hour, with coffee, no obligation."
        image={{ src: "/images/projects/kitchens/kitchen-cotardo-01.jpg", alt: "A finished Creative Remodeling kitchen interior" }}
      />

      <section className="container-site py-10 sm:py-14 lg:py-16">
        <div className="grid gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5" data-rise>
          <div className="img-frame relative aspect-[4/3] w-full border-0 lg:row-span-2 lg:aspect-[3/4]">
            <Image src="/images/projects/kitchens/kitchen-galam-01.jpg" alt="Black-cabinetry kitchen with marble waterfall" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-500/45 via-transparent to-transparent" aria-hidden />
            <span className="absolute bottom-4 left-4 right-4 text-ivory">
              <span className="block h-px w-8 bg-gold-300" />
              <span className="mt-2 block font-serif text-[14px] sm:text-[16px]">The kind of room a first conversation can become.</span>
            </span>
          </div>
          <div className="img-frame relative aspect-[4/3] w-full border-0">
            <Image src="/images/projects/kitchens/kitchen-meadows-01.jpg" alt="Marble island kitchen" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
          </div>
          <div className="img-frame relative aspect-[4/3] w-full border-0">
            <Image src="/images/projects/bathrooms/bathroom-tober-01.jpg" alt="Primary bathroom" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
          </div>
          <div className="img-frame relative aspect-[4/3] w-full border-0">
            <Image src="/images/projects/kitchens/kitchen-shapiro-detail.jpg" alt="Marble backsplash detail" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
          </div>
          <div className="img-frame relative aspect-[4/3] w-full border-0">
            <Image src="/images/projects/basements/basement-silvestri-01.jpg" alt="Finished basement with stone fireplace" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="container-site grid gap-8 py-12 sm:gap-10 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <aside className="lg:col-span-4">
          <div className="border-l-2 border-gold-400 bg-ivory-200/40 p-6 shadow-soft sm:p-7">
            <p className="eyebrow">Three Ways to Reach Us</p>
            <ul className="mt-5 space-y-5 font-sans text-[14px] text-charcoal-500 sm:mt-6 sm:space-y-6">
              <li>
                <p className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">
                  Phone
                </p>
                <p className="mt-1.5 font-serif text-[22px] text-charcoal-500 sm:text-[24px]">
                  <a className="hover:text-gold-400" href="tel:+18562347789">
                    856-234-7789
                  </a>
                </p>
                <p className="mt-1 font-sans text-[12px] text-charcoal-300">
                  Yafit and Christopher both pick up.
                </p>
              </li>
              <li>
                <p className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">
                  Email
                </p>
                <p className="mt-1.5 font-sans text-[14px] sm:text-[15px]">
                  <a className="break-all text-charcoal-500 hover:text-gold-400" href="mailto:creative_remodeling@yahoo.com">
                    creative_remodeling@yahoo.com
                  </a>
                </p>
                <p className="mt-1 font-sans text-[12px] text-charcoal-300">
                  Replies inside one business day.
                </p>
              </li>
              <li>
                <p className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">
                  Showroom
                </p>
                <p className="mt-1.5 font-serif text-[20px] text-charcoal-500">
                  Cherry Hill, NJ
                </p>
                <p className="mt-1 font-sans text-[12px] text-charcoal-300">
                  By appointment. Address shared at booking.<br />
                  Convenient parking on site.
                </p>
              </li>
            </ul>
          </div>

          <p className="mt-6 font-sans text-[13px] italic leading-[1.7] text-charcoal-300 sm:mt-7">
            Prefer a home visit? We do that too. A small consultation fee, fully credited back when we are hired.
          </p>

          <div className="mt-7 border-t border-charcoal-100/60 pt-6 sm:mt-8">
            <p className="eyebrow">Service Area</p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 font-sans text-[13px] text-charcoal-500">
              <li><a className="hover:text-gold-400" href="/service-area/cherry-hill">Cherry Hill</a></li>
              <li><a className="hover:text-gold-400" href="/service-area/voorhees">Voorhees</a></li>
              <li><a className="hover:text-gold-400" href="/service-area/moorestown">Moorestown</a></li>
              <li><a className="hover:text-gold-400" href="/service-area/marlton">Marlton</a></li>
              <li><a className="hover:text-gold-400" href="/service-area/mt-laurel">Mt Laurel</a></li>
              <li className="text-charcoal-300">Plus surrounding South Jersey</li>
            </ul>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <LeadForm bare />
        </div>
      </section>

      <section className="bg-ivory-200/40 py-12 sm:py-16">
        <div className="container-site grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              What Happens After You Reach Out
            </p>
            <h2 className="balance mt-4 font-serif text-[26px] leading-tight sm:mt-5 sm:text-[34px] lg:text-[38px]">
              A short list
              <br />
              <span className="italic text-gold-400">to make the first call easier.</span>
            </h2>
            <p className="mt-5 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-6 sm:leading-[1.75]">
              You do not need any of this to call us. But if you happen to have it, the first conversation moves quicker. We treat the first contact with the same care we bring to the final walkthrough.
            </p>
          </div>

          <ul className="grid gap-5 sm:gap-6 lg:col-span-7 sm:grid-cols-2">
            {[
              ["Photos of the room", "A few from your phone, wide and detail. Helps us read the space before you arrive."],
              ["A floor plan, if you have one", "Even a rough sketch with rough dimensions. Old listing PDFs are great too."],
              ["Your wish list", "What stays. What goes. The annoyance you live with daily."],
              ["A budget you would like to live inside", "A range is fine. We will be honest about whether the brief and the number match."],
              ["A timeline", "When you would like to be cooking in the new kitchen, hosting in the new room, or sleeping in the new addition."],
              ["Your block and town", "We will often know the floor plan before we have walked in."],
            ].map(([title, body]) => (
              <li key={title} className="border-t border-charcoal-100/60 pt-5">
                <h3 className="font-serif text-[18px] leading-tight text-charcoal-500 sm:text-[20px]">
                  {title}
                </h3>
                <p className="mt-2 font-sans text-[13px] leading-[1.6] text-charcoal-300 sm:leading-[1.65]">
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-site py-10 sm:py-14">
        <div className="border-l-2 border-gold-400 bg-ivory pl-6 py-4 shadow-soft sm:pl-8">
          <p className="eyebrow flex items-center gap-3">
            <span className="gold-rule" aria-hidden />
            A Note on Privacy
          </p>
          <p className="mt-3 max-w-3xl font-sans text-[14px] leading-[1.7] text-charcoal-300 sm:text-[15px]">
            We respect the time and trust it takes to reach out to a design-build firm. Any information you share with us through this page, by phone, or by email is used strictly to respond to your inquiry and serve your project. Your information is never sold or shared with any third parties.
          </p>
        </div>
      </section>
    </>
  );
}
