import Image from "next/image";

type Crumb = { href: string; label: string };

type PageHeaderProps = {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  crumbs?: Crumb[];
  image?: { src: string; alt: string };
  align?: "left" | "center";
  variant?: "ivory" | "dark";
};

export function PageHeader({
  eyebrow,
  title,
  lede,
  crumbs,
  image,
  align = "left",
  variant = "ivory",
}: PageHeaderProps) {
  const isDark = variant === "dark";

  return (
    <section
      aria-labelledby="page-title"
      className={`relative isolate overflow-hidden ${
        isDark ? "bg-charcoal-500 text-ivory" : "bg-ivory text-charcoal-500"
      }`}
    >
      {image && (
        <>
          <div className="absolute inset-0 -z-10">
            <Image src={image.src} alt={image.alt} fill className="object-cover" priority />
          </div>
          <div
            aria-hidden
            className={`absolute inset-0 -z-10 ${
              isDark
                ? "bg-gradient-to-r from-charcoal-500/95 via-charcoal-500/80 to-charcoal-500/45"
                : "bg-ivory/85"
            }`}
          />
        </>
      )}

      <div className={`container-site py-16 sm:py-20 lg:py-28 ${align === "center" ? "text-center" : ""}`}>
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
            <ol className={`flex flex-wrap items-center gap-2 font-sans text-[11px] uppercase tracking-eyebrow ${isDark ? "text-ivory/60" : "text-charcoal-300"} ${align === "center" ? "justify-center" : ""}`}>
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden className={isDark ? "text-gold-200" : "text-gold-400"}>·</span>}
                  {i < crumbs.length - 1 ? (
                    <a className={`hover:underline underline-offset-4 ${isDark ? "decoration-gold-200" : "decoration-gold-400"}`} href={c.href}>
                      {c.label}
                    </a>
                  ) : (
                    <span className={isDark ? "text-ivory" : "text-charcoal-500"}>{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <p className={`eyebrow flex ${align === "center" ? "justify-center" : ""} items-center gap-3 ${isDark ? "text-ivory/70" : ""}`}>
          <span className={`block h-px w-10 sm:w-12 ${isDark ? "bg-gold-300" : "bg-gold-400"}`} aria-hidden />
          {eyebrow}
          {align === "center" && <span className={`block h-px w-10 sm:w-12 ${isDark ? "bg-gold-300" : "bg-gold-400"}`} aria-hidden />}
        </p>

        <h1
          id="page-title"
          className={`mt-5 max-w-4xl break-words text-[32px] leading-[1.04] sm:mt-6 sm:text-[48px] lg:text-[60px] xl:text-[72px] ${align === "center" ? "mx-auto" : ""} ${isDark ? "text-ivory" : ""}`}
        >
          {title}
        </h1>

        {lede && (
          <p
            className={`mt-6 max-w-2xl font-sans text-[15px] leading-[1.7] sm:mt-7 sm:text-[16px] sm:leading-[1.75] ${
              align === "center" ? "mx-auto" : ""
            } ${isDark ? "text-ivory/80" : "text-charcoal-300"}`}
            dangerouslySetInnerHTML={{ __html: lede }}
          />
        )}
      </div>
    </section>
  );
}

export default PageHeader;
