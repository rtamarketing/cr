import Image from "next/image";

export function TrustStrip() {
  return (
    <section aria-label="Trust and recognition" className="border-y border-charcoal-100/60 bg-ivory-200/50">
      <div className="container-site flex flex-col items-center justify-between gap-7 py-9 sm:py-10 lg:flex-row lg:gap-12">
        <p className="text-center font-serif text-[18px] leading-snug text-charcoal-500 sm:text-[20px] lg:max-w-xs lg:text-left">
          <span className="italic text-gold-400">Family-owned.</span>
          <span className="mx-2 text-charcoal-200" aria-hidden>/</span>
          Third-generation.
          <span className="mx-2 text-charcoal-200" aria-hidden>/</span>
          Cherry Hill, NJ.
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-5 sm:gap-x-10 lg:gap-x-14">
          <li className="flex flex-col items-center gap-2">
            <Image
              src="/images/badge-houzz.jpg"
              alt="Best of Houzz Service Award"
              width={120}
              height={66}
              className="h-10 w-auto opacity-90 sm:h-12"
            />
            <span className="font-sans text-[9px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[10px]">Best of Houzz</span>
          </li>
          <li className="flex flex-col items-center gap-2">
            <Image
              src="/images/badge-angies.png"
              alt="Angie&rsquo;s List Super Service Award"
              width={70}
              height={70}
              className="h-10 w-10 object-contain opacity-90 sm:h-12 sm:w-12"
            />
            <span className="font-sans text-[9px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[10px]">Super Service</span>
          </li>
          <li className="flex flex-col items-center gap-2">
            <Image
              src="/images/badge-bbb-aplus.jpg"
              alt="BBB Accredited Business — A+ rating"
              width={120}
              height={84}
              className="h-10 w-auto rounded-sm object-contain opacity-90 sm:h-12"
            />
            <span className="font-sans text-[9px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[10px]">BBB · A+</span>
          </li>
          <li className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-1 text-gold-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden className="sm:h-4 sm:w-4">
                  <path d="M8 0.5l2.2 4.9 5.3.5-4 3.6 1.2 5.2L8 11.9 3.3 14.7l1.2-5.2-4-3.6 5.3-.5L8 .5z" />
                </svg>
              ))}
            </div>
            <span className="font-sans text-[9px] uppercase tracking-eyebrow text-charcoal-300 sm:text-[10px]">Google · 67+ reviews</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default TrustStrip;
