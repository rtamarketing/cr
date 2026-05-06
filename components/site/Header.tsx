"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Wordmark from "@/components/ui/Wordmark";

type NavChild = { href: string; label: string };
type NavItem = { href: string; label: string; children?: NavChild[] };

const NAV_ITEMS: NavItem[] = [
  {
    href: "/about",
    label: "About",
    children: [
      { href: "/about", label: "Our Story" },
      { href: "/testimonials", label: "Testimonials" },
      { href: "/journal", label: "Journal" },
    ],
  },
  {
    href: "/services",
    label: "Services",
    children: [
      { href: "/services/kitchen-renovations", label: "Kitchen Renovations" },
      { href: "/services/first-floor", label: "First-Floor Renovations" },
      { href: "/services/home-additions", label: "Home Additions" },
      { href: "/services/basement", label: "Basement Remodeling" },
      { href: "/services/roofing", label: "Roofing" },
    ],
  },
  {
    href: "/portfolio",
    label: "Portfolio",
    children: [
      { href: "/portfolio", label: "Recent Work" },
      { href: "/process", label: "Our Process" },
      { href: "/testimonials", label: "Client Reviews" },
    ],
  },
  { href: "/process", label: "Process" },
  {
    href: "/service-area",
    label: "Service Area",
    children: [
      { href: "/service-area/cherry-hill", label: "Cherry Hill" },
      { href: "/service-area/voorhees", label: "Voorhees" },
      { href: "/service-area/moorestown", label: "Moorestown" },
      { href: "/service-area/marlton", label: "Marlton" },
      { href: "/service-area/mt-laurel", label: "Mt Laurel" },
    ],
  },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() ?? "/";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open.
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-gold-300/30 bg-ivory/95 shadow-soft backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-site flex items-center justify-between gap-4 py-3.5 sm:py-4">
        <Wordmark />

        <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <div key={item.href} className="group relative">
                <a
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex items-center gap-1 whitespace-nowrap font-sans text-[13px] uppercase tracking-eyebrow transition-colors hover:text-gold-400 ${
                    active
                      ? "text-charcoal-500 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:bg-gold-400"
                      : "text-charcoal-300"
                  }`}
                >
                  {item.label}
                  {item.children && (
                    <svg
                      width="9"
                      height="6"
                      viewBox="0 0 9 6"
                      fill="none"
                      aria-hidden
                      className="text-charcoal-200 transition-transform group-hover:rotate-180"
                    >
                      <path d="M1 1l3.5 4L8 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  )}
                </a>

                {item.children && (
                  <div className="pointer-events-none invisible absolute left-0 top-full z-50 w-64 pt-3 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100 -translate-y-1">
                    <div className="border border-charcoal-100/70 bg-ivory shadow-soft-lg backdrop-blur-md">
                      <div className="border-b border-charcoal-100/60 px-4 py-3">
                        <p className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-500">
                          {item.label}
                        </p>
                      </div>
                      <ul className="py-2">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <a
                              href={child.href}
                              className="group/link flex items-center justify-between px-4 py-2.5 font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-400 transition-all hover:bg-gold-50 hover:text-charcoal-500 hover:pl-5"
                            >
                              <span>{child.label}</span>
                              <span className="text-gold-400/0 transition-all group-hover/link:text-gold-400 group-hover/link:translate-x-1" aria-hidden>
                                →
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <a href="/contact" className="btn-outline">
            Schedule a Showroom Visit
          </a>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-11 items-center gap-2 border border-charcoal-100/80 px-3 text-charcoal-500 transition-colors hover:border-charcoal-300 lg:hidden"
        >
          <span className="font-sans text-[10px] uppercase tracking-eyebrow">
            {mobileOpen ? "Close" : "Menu"}
          </span>
          <span className="relative block h-3 w-4" aria-hidden>
            <span
              className={`absolute left-0 top-0 block h-px w-full bg-current transition-all duration-200 ${
                mobileOpen ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 block h-px w-full bg-current transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 block h-px w-full bg-current transition-all duration-200 ${
                mobileOpen ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full origin-top overflow-hidden border-t border-charcoal-100/60 bg-ivory transition-[max-height,opacity] duration-300 lg:hidden ${
          mobileOpen ? "max-h-[80vh] opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav className="container-site flex flex-col py-2" aria-label="Mobile">
          {NAV_ITEMS.map((item, i) => {
            const active = isActive(item.href);
            return (
              <div key={item.href} className="border-b border-charcoal-100/50 py-4">
                <a
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between font-serif text-[24px] leading-tight transition-colors ${
                    active ? "text-charcoal-500" : "text-charcoal-400 hover:text-charcoal-500"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-sans text-[10px] uppercase tracking-eyebrow text-gold-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </span>
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden className={active ? "text-gold-400" : "text-charcoal-200"}>
                    <path d="M1 5h12m0 0L9 1m4 4l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                {item.children && (
                  <ul className="mt-3 grid grid-cols-1 gap-y-2 pl-8">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <a
                          href={child.href}
                          className="font-sans text-[11px] uppercase tracking-eyebrow text-charcoal-300 hover:text-charcoal-500"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
          <div className="mt-5 flex flex-col gap-3">
            <a href="/contact" className="btn-primary w-full" onClick={() => setMobileOpen(false)}>
              Schedule a Showroom Visit
            </a>
            <a
              href="tel:+18562347789"
              className="font-sans text-[12px] uppercase tracking-eyebrow text-charcoal-300"
              onClick={() => setMobileOpen(false)}
            >
              <span className="text-gold-400" aria-hidden>·</span> 856-234-7789
            </a>
          </div>
          <p className="mt-6 font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-200">
            Family-owned · Cherry Hill, NJ
          </p>
        </nav>
      </div>
    </header>
  );
}

export default Header;
