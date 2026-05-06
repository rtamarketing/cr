const towns = [
  { name: "Cherry Hill", note: "HQ + Showroom" },
  { name: "Voorhees", note: "Active jobs since 2009" },
  { name: "Moorestown", note: "Historic-home work" },
  { name: "Evesham", note: "Custom additions" },
  { name: "Marlton", note: "Kitchens & first floors" },
  { name: "Mt Laurel", note: "Whole-home renovations" },
];

export function ServiceArea() {
  return (
    <section id="service-area" aria-labelledby="area-heading" className="relative overflow-hidden bg-ivory-200/40 py-16 sm:py-24 lg:py-32">
      <div className="container-site grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            <span className="gold-rule" aria-hidden />
            Where We Build
          </p>
          <h2 id="area-heading" className="mt-5 text-[32px] leading-[1.05] sm:mt-6 sm:text-[44px] lg:text-[52px]">
            Rooted in <span className="italic text-gold-400">Cherry Hill</span>,
            <br />
            at home across South Jersey.
          </h2>
          <p className="mt-6 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-7 sm:leading-[1.75]">
            Our office and showroom sit in the middle of Cherry Hill, NJ. Most of the homes we build in are within a thirty-minute radius — Voorhees, Moorestown, Evesham — close enough that our crew is on site by 8 a.m. and our project manager is there by lunch.
          </p>
          <p className="mt-4 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-5 sm:leading-[1.75]">
            Outside that radius? Tell us about the project. We&rsquo;ve drawn for clients down the shore and built additions in towns we&rsquo;d never been to. Distance isn&rsquo;t the deciding factor — fit is.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-3 self-start sm:grid-cols-2 sm:gap-4 lg:col-span-7 lg:grid-cols-3">
          {towns.map((town, i) => (
            <li
              key={town.name}
              className={`group relative flex min-h-[190px] flex-col justify-between border border-charcoal-100/70 bg-ivory p-6 transition-colors hover:bg-gold-50 sm:min-h-[200px] sm:p-7 ${
                i === 0 ? "bg-ivory-200/60" : ""
              }`}
            >
              <span className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-500">
                {i === 0 ? "Headquartered in" : "Service area"}
              </span>
              <h3 className="font-serif text-[24px] leading-tight text-charcoal-500 sm:text-[26px]">
                {town.name}
                {i === 0 && <span className="text-charcoal-300">, NJ</span>}
              </h3>
              <p className="font-sans text-[13px] text-charcoal-300">{town.note}</p>

              {i === 0 && (
                <p className="mt-5 max-w-xs font-sans text-[13px] italic leading-[1.6] text-charcoal-300 sm:mt-6">
                  Where the drawings are made and the showroom is open by appointment. We&rsquo;ve been part of this town for two decades.
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ServiceArea;
