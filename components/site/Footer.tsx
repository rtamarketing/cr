import Wordmark from "@/components/ui/Wordmark";
import LionDivider from "@/components/ui/LionDivider";
import SubscribeForm from "@/components/site/SubscribeForm";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-500 text-ivory">
      <div className="container-site pt-20">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-ivory/70">
              <span className="block h-px w-12 bg-gold-300" aria-hidden />
              From the Studio
            </p>
            <h2 className="mt-5 font-serif text-[32px] leading-tight text-ivory sm:text-[40px] lg:text-[48px]">
              Quiet notes on craft, materials
              <br />
              and the homes <span className="italic text-gold-200">we&rsquo;re building.</span>
            </h2>
            <p className="mt-5 max-w-xl font-sans text-[14px] leading-[1.7] text-ivory/70">
              One essay a quarter. No catch, no upsell. Unsubscribe in one click.
            </p>
          </div>
          <div className="lg:col-span-5">
            <SubscribeForm />
          </div>
        </div>

        <LionDivider variant="dark" className="mt-16" />
      </div>

      <div className="container-site pb-10 pt-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Wordmark variant="footer" />
            <p className="mt-6 max-w-xs font-sans text-[14px] leading-relaxed text-ivory/70">
              A third-generation design-build firm in Cherry Hill, New Jersey. Drawn, planned and built by one team — from the first sketch to the last finished detail.
            </p>
            <p className="mt-6 font-sans text-[12px] uppercase tracking-eyebrow text-gold-200">
              Family-owned · Since 2007
            </p>
            <ul className="mt-7 flex flex-wrap gap-x-4 gap-y-2 font-sans text-[10px] uppercase tracking-eyebrow text-ivory/55">
              <li>Best of Houzz</li>
              <li className="text-gold-300/60" aria-hidden>·</li>
              <li>Angi Super Service</li>
              <li className="text-gold-300/60" aria-hidden>·</li>
              <li>BBB · A+</li>
              <li className="text-gold-300/60" aria-hidden>·</li>
              <li>Licensed &amp; Insured</li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-sans text-[11px] uppercase tracking-eyebrow text-ivory/50">Services</p>
            <ul className="mt-4 space-y-3 font-sans text-[14px] text-ivory/85">
              <li><a className="hover:text-gold-200" href="/services/kitchen-renovations">Kitchen Renovations</a></li>
              <li><a className="hover:text-gold-200" href="/services/first-floor">First-Floor Renovations</a></li>
              <li><a className="hover:text-gold-200" href="/services/home-additions">Home Additions</a></li>
              <li><a className="hover:text-gold-200" href="/services/basement">Basement Remodeling</a></li>
              <li><a className="hover:text-gold-200" href="/services/roofing">Roofing</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-sans text-[11px] uppercase tracking-eyebrow text-ivory/50">Service Area</p>
            <ul className="mt-4 space-y-3 font-sans text-[14px] text-ivory/85">
              <li><a className="hover:text-gold-200" href="/service-area/cherry-hill">Cherry Hill</a></li>
              <li><a className="hover:text-gold-200" href="/service-area/voorhees">Voorhees</a></li>
              <li><a className="hover:text-gold-200" href="/service-area/moorestown">Moorestown</a></li>
              <li><a className="hover:text-gold-200" href="/service-area/marlton">Marlton</a></li>
              <li><a className="hover:text-gold-200" href="/service-area/mt-laurel">Mt Laurel</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-sans text-[11px] uppercase tracking-eyebrow text-ivory/50">The Studio</p>
            <ul className="mt-4 space-y-3 font-sans text-[14px] text-ivory/85">
              <li><a className="hover:text-gold-200" href="/about">About Us</a></li>
              <li><a className="hover:text-gold-200" href="/portfolio">Portfolio</a></li>
              <li><a className="hover:text-gold-200" href="/process">The Process</a></li>
              <li><a className="hover:text-gold-200" href="/testimonials">Testimonials</a></li>
              <li><a className="hover:text-gold-200" href="/journal">Journal</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-sans text-[11px] uppercase tracking-eyebrow text-ivory/50">Visit / Contact</p>
            <ul className="mt-4 space-y-3 font-sans text-[14px] text-ivory/85">
              <li>
                <span className="block text-ivory">By appointment</span>
                <span className="text-ivory/70">Cherry Hill, NJ</span>
              </li>
              <li>
                <a className="hover:text-gold-200" href="tel:+18562347789">856-234-7789</a>
              </li>
              <li>
                <a className="hover:text-gold-200" href="mailto:creative_remodeling@yahoo.com">creative_remodeling@yahoo.com</a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-4 text-ivory/80">
              <a href="https://www.instagram.com/luxurydesignbuild1/" aria-label="Instagram" target="_blank" rel="noreferrer" className="hover:text-gold-200">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.4" />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a href="https://www.facebook.com/creative.remodeling" aria-label="Facebook" target="_blank" rel="noreferrer" className="hover:text-gold-200">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M14 8h2.5V5H14c-2 0-3.5 1.5-3.5 3.5V11H8v3h2.5v6h3v-6H16l.5-3h-3V9c0-.6.4-1 1-1z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="https://www.youtube.com/user/Creativerd1" aria-label="YouTube" target="_blank" rel="noreferrer" className="hover:text-gold-200">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <rect x="2.5" y="6" width="19" height="12" rx="3" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M10.5 9.5l4.5 2.5-4.5 2.5z" fill="currentColor" />
                </svg>
              </a>
              <a href="https://www.houzz.com/professionals/design-build-firms/creative-remodeling-and-design-pfvwus-pf~402676355" aria-label="Houzz" target="_blank" rel="noreferrer" className="hover:text-gold-200">
                <svg width="18" height="20" viewBox="0 0 18 20" fill="none" aria-hidden>
                  <path d="M2 2v16M16 2v16M2 10h14" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M9 10v8" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-[12px] text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Creative Remodeling and Design, LLC. All rights reserved.</p>
          <p className="italic text-ivory/50">Project timelines and results may vary.</p>
          <p>
            Site by{" "}
            <a className="link-underline text-ivory/80 hover:text-gold-200" href="https://rta.marketing" target="_blank" rel="noreferrer">
              RTA Marketing
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
