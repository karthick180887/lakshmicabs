"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { siteConfig, getPhoneLink } from "@/config/siteConfig";
import { cities } from "@/config/cities";
import { MobileNav } from "./MobileNav";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services/one-way-taxi", label: "Services" },
  { href: "/pricing", label: "Tariff" },
  { href: "/routes/coimbatore-to-chennai-taxi", label: "Routes" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [citiesOpen, setCitiesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass border-b border-gray-200/80 shadow-sm"
          : "bg-white/95 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 lg:h-[4.5rem]">
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center text-white font-display font-bold text-lg shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all">
              L
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />
            </div>
            <div className="hidden sm:block">
              <div className="font-display font-bold text-navy text-sm leading-tight">
                {siteConfig.shortName}
              </div>
              <div className="text-[11px] text-brand font-semibold tracking-wide">
                SERVICE 24/7
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                  isActive(link.href)
                    ? "text-brand bg-brand-muted"
                    : "text-gray-600 hover:text-brand hover:bg-brand-muted/60"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div
              className="relative"
              onMouseEnter={() => setCitiesOpen(true)}
              onMouseLeave={() => setCitiesOpen(false)}
            >
              <button
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all flex items-center gap-1 ${
                  pathname.startsWith("/cities")
                    ? "text-brand bg-brand-muted"
                    : "text-gray-600 hover:text-brand hover:bg-brand-muted/60"
                }`}
              >
                Cities
                <svg
                  className={`w-3.5 h-3.5 transition-transform ${citiesOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {citiesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
                  <div className="w-80 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 grid grid-cols-2 gap-0.5 animate-fade-in">
                    <p className="col-span-2 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                      Popular Cities
                    </p>
                    {cities.map((city) => (
                      <Link
                        key={city.slug}
                        href={`/cities/${city.slug}`}
                        className="px-3 py-2 text-sm text-gray-700 hover:text-brand hover:bg-brand-muted rounded-lg transition-colors"
                      >
                        {city.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <a href={getPhoneLink()} className="btn-secondary !py-2 !px-4 !text-sm">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {siteConfig.phone}
            </a>
            <Link href="/booking" className="btn-primary !py-2 !px-5 !text-sm">
              Book Now
            </Link>
          </div>

          <button
            className="lg:hidden p-2.5 rounded-xl hover:bg-gray-100 transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <svg className="w-6 h-6 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
