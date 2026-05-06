import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import LeadForm from "@/components/site/LeadForm";

export const metadata: Metadata = {
  title: "Contact — Creative Remodeling and Design",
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
            Tell us about
            <br />
            <span className="italic text-gold-400">your home.</span>
          </>
        }
        lede="Send us a few details and we&rsquo;ll be in touch within one business day. Most first conversations happen at our Cherry Hill showroom, by appointment — about an hour, with coffee, no obligation."
      />

      <section className="container-site grid gap-10 py-16 sm:gap-12 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <aside className="lg:col-span-4">
          <div className="border-l-2 border-gold-400 bg-ivory-200/40 p-6 sm:p-8">
            <p className="eyebrow">Three Ways to Reach Us</p>
            <ul className="mt-6 space-y-6 font-sans text-[14px] text-charcoal-500 sm:space-y-7">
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

          <p className="mt-7 font-sans text-[13px] italic leading-[1.7] text-charcoal-300 sm:mt-8">
            Prefer a home visit? We do that too &mdash; a small consultation fee, fully credited back when we&rsquo;re hired.
          </p>

          <div className="mt-8 border-t border-charcoal-100/60 pt-6 sm:mt-10 sm:pt-7">
            <p className="eyebrow">Service Area</p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 font-sans text-[13px] text-charcoal-500">
              <li><a className="hover:text-gold-400" href="/service-area/cherry-hill">Cherry Hill</a></li>
              <li><a className="hover:text-gold-400" href="/service-area/voorhees">Voorhees</a></li>
              <li><a className="hover:text-gold-400" href="/service-area/moorestown">Moorestown</a></li>
              <li><a className="hover:text-gold-400" href="/service-area/marlton">Marlton</a></li>
              <li><a className="hover:text-gold-400" href="/service-area/mt-laurel">Mt Laurel</a></li>
              <li className="text-charcoal-300">+ surrounding South Jersey</li>
            </ul>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <LeadForm bare />
        </div>
      </section>

      <section className="bg-ivory-200/40 py-16 sm:py-20">
        <div className="container-site grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              Before You Reach Out
            </p>
            <h2 className="mt-5 font-serif text-[28px] leading-tight sm:mt-6 sm:text-[36px] lg:text-[40px]">
              A short list
              <br />
              <span className="italic text-gold-400">to make the first call easier.</span>
            </h2>
            <p className="mt-6 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-7 sm:leading-[1.75]">
              You don&rsquo;t need any of this to call us. But if you happen to have it, the first conversation moves quicker.
            </p>
          </div>

          <ul className="grid gap-5 sm:gap-6 lg:col-span-7 sm:grid-cols-2">
            {[
              ["Photos of the room", "A few from your phone — wide and detail. Helps us read the space before you arrive."],
              ["A floor plan, if you have one", "Even a rough sketch with rough dimensions. Old listing PDFs are great too."],
              ["Your wish list", "What stays. What goes. The annoyance you live with daily."],
              ["A budget you&rsquo;d like to live inside", "A range is fine. We&rsquo;ll be honest about whether the brief and the number match."],
              ["A timeline", "When you&rsquo;d like to be cooking in the new kitchen, hosting in the new room, or sleeping in the new addition."],
              ["Your block / town", "We&rsquo;ll often know the floor plan before we&rsquo;ve walked in."],
            ].map(([title, body]) => (
              <li key={title} className="border-t border-charcoal-100/60 pt-5">
                <h3
                  className="font-serif text-[18px] leading-tight text-charcoal-500 sm:text-[20px]"
                  dangerouslySetInnerHTML={{ __html: title }}
                />
                <p
                  className="mt-2 font-sans text-[13px] leading-[1.6] text-charcoal-300 sm:leading-[1.65]"
                  dangerouslySetInnerHTML={{ __html: body }}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
