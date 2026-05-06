const items = [
  "Best of Houzz · Service",
  "Best of Houzz · Design",
  "Angi Super Service Award",
  "BBB Accredited · A+",
  "Google Reviewed · 4.9★",
  "Houzz Recommended Pro",
  "Family-Owned Since 2007",
  "Third-Generation Craftsmen",
  "Cherry Hill, NJ",
  "Licensed & Insured · NJ",
];

function Track() {
  return (
    <div className="flex shrink-0 items-center">
      {items.map((label, i) => (
        <span
          key={i}
          className="flex shrink-0 items-center gap-8 px-8 font-sans text-[12px] uppercase tracking-eyebrow text-ivory/70"
        >
          {label}
          <span aria-hidden className="text-gold-300">
            ·
          </span>
        </span>
      ))}
    </div>
  );
}

export function RecognitionMarquee() {
  return (
    <section
      aria-label="Recognition and credentials"
      className="overflow-hidden border-y border-ivory/10 bg-charcoal-500 py-4"
    >
      <div className="marquee-track flex w-max">
        <Track />
        <Track />
      </div>
    </section>
  );
}

export default RecognitionMarquee;
