import type { Metadata } from "next";
import Link from "next/link";
import { LionMark } from "@/components/ui/LionMark";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-ivory">
      <div aria-hidden className="diag-stripe pointer-events-none absolute inset-x-0 top-0 h-24 opacity-50" />
      <div className="container-site grid items-center gap-12 py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3">
            <span className="gold-rule" aria-hidden />
            404 · Page Not Found
          </p>
          <h1 className="balance mt-6 text-[56px] leading-[1.05] sm:text-[80px] lg:text-[100px]">
            <span className="text-gold-400">/ </span>
            Lost.
            <br />
            <span className="italic text-charcoal-300">But still in good company.</span>
          </h1>
          <p className="mt-6 max-w-md font-sans text-[16px] leading-[1.75] text-charcoal-300">
            The page you are looking for has either moved, been redrawn, or never existed in our blueprints. Try one of these instead.
          </p>

          <ul className="mt-10 grid grid-cols-1 gap-px bg-charcoal-100/40 sm:grid-cols-2">
            {[
              { href: "/services", label: "Services" },
              { href: "/portfolio", label: "Portfolio" },
              { href: "/process", label: "The Process" },
              { href: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.href} className="bg-ivory">
                <Link
                  href={l.href}
                  className="group flex items-center justify-between p-6 transition-colors hover:bg-gold-50"
                >
                  <span className="font-serif text-[20px] text-charcoal-500">{l.label}</span>
                  <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden className="text-gold-400 transition-transform group-hover:translate-x-1">
                    <path d="M1 5h15m0 0L12 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-10 font-sans text-[13px] text-charcoal-300">
            Or just{" "}
            <Link href="/" className="link-underline text-charcoal-500">
              go home
            </Link>
            .
          </p>
        </div>

        <div className="hidden lg:col-span-5 lg:block">
          <div className="relative mx-auto max-w-sm">
            <span aria-hidden className="absolute -inset-8 rounded-full bg-gold-50 blur-3xl" />
            <LionMark className="relative h-72 w-72 text-gold-400" title="Creative Remodeling and Design" />
          </div>
        </div>
      </div>
    </section>
  );
}
