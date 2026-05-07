export function TopBar() {
  return (
    <div className="hidden border-b border-charcoal-100/60 bg-charcoal-500 text-ivory lg:block">
      <div className="container-site flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2.5 text-[12px]">
        <p className="font-sans tracking-wide text-ivory/80">
          Showroom by appointment
          <span className="mx-3 text-gold-300" aria-hidden>
            ·
          </span>
          Cherry Hill, NJ
          <span className="mx-3 text-gold-300" aria-hidden>
            ·
          </span>
          Award-winning design‑build
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href="mailto:creative_remodeling@yahoo.com"
            className="font-sans uppercase tracking-eyebrow text-[11px] text-ivory hover:text-gold-200"
          >
            Email the studio
          </a>
          <a href="tel:+18562347789" className="font-sans tracking-wide text-ivory hover:text-gold-200">
            856-234-7789
          </a>
          <a
            href="/contact"
            className="font-sans uppercase tracking-eyebrow text-[11px] text-ivory hover:text-gold-200"
          >
            Visit Our Showroom
          </a>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
