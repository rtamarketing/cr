import Image from "next/image";
import MagneticButton from "@/components/ui/MagneticButton";

type CTABandProps = {
  eyebrow?: string;
  title: React.ReactNode;
  body?: string;
  image?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function CTABand({
  eyebrow = "Schedule a Visit",
  title,
  body = "Bring your floor plan, your Pinterest board, your wish list. Or just bring your questions. The first conversation is at our showroom in Cherry Hill, by appointment.",
  image = "/images/projects/kitchens/kitchen-cotardo-01.jpg",
  primaryHref = "/contact",
  primaryLabel = "Schedule a Showroom Visit",
  secondaryHref = "tel:+18562347789",
  secondaryLabel = "Or call. 856-234-7789",
}: CTABandProps) {
  return (
    <section aria-labelledby="cta-heading" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-charcoal-500/85" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-500/95 via-charcoal-500/80 to-transparent" aria-hidden />
      </div>

      <div className="container-site py-16 text-ivory lg:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-ivory/70">
            <span className="block h-px w-12 bg-gold-300" aria-hidden />
            {eyebrow}
          </p>
          <h2 id="cta-heading" className="balance mt-5 font-serif text-[32px] leading-tight text-ivory sm:text-[44px] lg:text-[52px]">
            {title}
          </h2>
          <p
            className="mt-6 max-w-2xl font-sans text-[16px] leading-[1.75] text-ivory/80"
            dangerouslySetInnerHTML={{ __html: body }}
          />

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <MagneticButton href={primaryHref} strength={0.18}>
              <span className="btn-primary glow-pulse border-ivory bg-ivory text-charcoal-500 hover:bg-gold-50">
                {primaryLabel}
              </span>
            </MagneticButton>
            <a href={secondaryHref} className="btn-ghost text-ivory decoration-gold-300">
              {secondaryLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTABand;
