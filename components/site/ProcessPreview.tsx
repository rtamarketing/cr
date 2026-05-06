type Step = {
  number: string;
  title: string;
  caption: string;
  detail: string;
};

const steps: Step[] = [
  {
    number: "I",
    title: "Discovery",
    caption: "We listen first.",
    detail: "A 60-minute showroom conversation — your house, your habits, your timeline, the budget you actually want to live inside.",
  },
  {
    number: "II",
    title: "Design",
    caption: "Drawn at our table.",
    detail: "Floor plans, elevations and 3D walkthroughs. You touch the cabinet door, see the stone in your light, and approve before we cost a single change order.",
  },
  {
    number: "III",
    title: "Build",
    caption: "Our crew, our calendar.",
    detail: "Demolition through final trim, run by one project manager. We&rsquo;re on site every working day. Updates land on a schedule, not when you ask.",
  },
  {
    number: "IV",
    title: "Finish",
    caption: "We don&rsquo;t leave loose ends.",
    detail: "A final walk-through with your punch list. We follow up at six months, and we answer the phone two years later.",
  },
];

export function ProcessPreview() {
  return (
    <section aria-labelledby="process-heading" className="bg-ivory-200/40 py-16 sm:py-24 lg:py-32">
      <div className="container-site">
        <div className="grid items-end gap-7 sm:gap-8 lg:grid-cols-12 lg:gap-16">
          <header className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              The Process
            </p>
            <h2 id="process-heading" className="mt-5 text-[32px] leading-[1.05] sm:mt-6 sm:text-[44px] lg:text-[52px]">
              Four chapters, <span className="italic text-gold-400">one signature.</span>
            </h2>
          </header>
          <p className="font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:text-[16px] sm:leading-[1.75] lg:col-span-5">
            We document everything in plain language so the people living through the renovation always know which chapter we&rsquo;re in. The full breakdown — drawings, demolition videos, time-lapse — lives on{" "}
            <a href="/process" className="link-underline">our process page</a>.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-px bg-charcoal-100/50 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <li
              key={step.title}
              className="group relative flex flex-col gap-3 bg-ivory p-7 transition-colors hover:bg-ivory-200/60 sm:p-8"
            >
              <span className="font-serif text-[40px] leading-none text-gold-400/80 sm:text-[44px]">
                {step.number}
              </span>
              <span className="absolute right-5 top-5 font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-200 sm:right-6 sm:top-6">
                Step 0{idx + 1}
              </span>
              <h3 className="mt-2 font-serif text-[24px] leading-tight text-charcoal-500 sm:text-[26px]">
                {step.title}
              </h3>
              <p className="font-sans text-[12px] uppercase tracking-eyebrow text-gold-500 sm:text-[13px]">
                {step.caption}
              </p>
              <p
                className="font-sans text-[14px] leading-[1.65] text-charcoal-300"
                dangerouslySetInnerHTML={{ __html: step.detail }}
              />
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col items-start gap-5 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md font-serif text-[18px] italic text-charcoal-400 sm:text-[20px]">
            &ldquo;You&rsquo;ll see the design before a hammer is swung.&rdquo;
          </p>
          <a href="/process" className="btn-outline">
            See the full process
          </a>
        </div>
      </div>
    </section>
  );
}

export default ProcessPreview;
