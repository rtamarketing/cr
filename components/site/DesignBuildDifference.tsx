const standardRow = [
  "Your designer hands you a render. The build is someone else's problem.",
  "You spend weekends in tile stores, slab yards and lighting showrooms.",
  "Plumbing, electrical, framing — three contractors, three calendars, three excuses.",
  "Change orders show up after demolition, when changing course costs the most.",
];

const usRow = [
  "We design it, plan it and build it. One firm, one signature on the drawings.",
  "Materials are pulled from our in-house showroom and 3D-modeled before you commit.",
  "Our project manager runs every trade. You hear from one person, on a regular cadence.",
  "We work the budget and the build sequence together — so changes are caught at the table.",
];

export function DesignBuildDifference() {
  return (
    <section id="design-build" aria-labelledby="design-build-heading" className="container-site py-16 sm:py-24 lg:py-32">
      <div className="grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
        <header className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            <span className="gold-rule" aria-hidden />
            What Design-Build Means
          </p>
          <h2 id="design-build-heading" className="mt-5 text-[32px] leading-[1.05] sm:mt-6 sm:text-[44px] lg:text-[52px]">
            Most renovations are
            <br />
            <span className="italic text-charcoal-300">a relay race.</span>
            <br />
            Ours <span className="italic text-gold-400">isn&rsquo;t.</span>
          </h2>
          <p className="mt-6 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-7 sm:leading-[1.75]">
            A design-build firm is one company doing all of it — the design, the planning, the construction. Not a designer who hands you off to a contractor, then hopes the contractor reads the drawings the way it was drawn.
          </p>
          <p className="mt-4 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-5 sm:leading-[1.75]">
            That&rsquo;s the short version. The long version is what happens when you live in your house during a renovation, and there&rsquo;s exactly one person who can answer every question.
          </p>
        </header>

        <div className="lg:col-span-7">
          <div className="grid gap-px bg-charcoal-100/60 sm:grid-cols-2">
            <div className="bg-ivory p-6 sm:p-8">
              <p className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-200">
                How most renovations go
              </p>
              <ul className="mt-5 space-y-4 font-sans text-[14px] leading-[1.65] text-charcoal-300 sm:mt-6 sm:space-y-5 sm:leading-[1.7]">
                {standardRow.map((line, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 inline-block h-px w-3 shrink-0 bg-charcoal-200" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative bg-ivory-200/40 p-6 sm:p-8">
              <span className="absolute right-5 top-5 font-serif text-[11px] uppercase tracking-eyebrow text-gold-400 sm:right-6 sm:top-6 sm:text-[12px]">
                Our Way
              </span>
              <p className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-500">
                How we run yours
              </p>
              <ul className="mt-5 space-y-4 font-sans text-[14px] leading-[1.65] text-charcoal-500 sm:mt-6 sm:space-y-5 sm:leading-[1.7]">
                {usRow.map((line, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 inline-block h-px w-3 shrink-0 bg-gold-400" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-7 max-w-2xl font-sans text-[14px] italic leading-[1.7] text-charcoal-300 sm:mt-8">
            &ldquo;This isn&rsquo;t a construction company — it&rsquo;s a design-build company. When people call, they don&rsquo;t always know the difference. So we educate them, and then they decide they want to take that path.&rdquo;
            <span className="mt-3 block not-italic font-sans text-[11px] uppercase tracking-eyebrow text-charcoal-200">
              — Yafit Sananes, Co-owner
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default DesignBuildDifference;
