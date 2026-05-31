"use client";

import Link from "next/link";
import { siteConfig, getPhoneLink, getWhatsAppLink } from "@/config/siteConfig";
import { cities } from "@/config/cities";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-[min(320px,85vw)] bg-white shadow-2xl overflow-y-auto animate-slide-in-right">
        <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-cream">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center text-white font-bold text-sm">L</div>
            <span className="font-display font-bold text-navy">{siteConfig.shortName}</span>
          </div>
          <button onClick={onClose} aria-label="Close menu" className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
            <svg className="w-5 h-5 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="p-4 space-y-1">
          {[
            { href: "/", label: "Home", icon: "🏠" },
            { href: "/about", label: "About Us", icon: "ℹ️" },
            { href: "/services/one-way-taxi", label: "Services", icon: "🚕" },
            { href: "/pricing", label: "Tariff", icon: "💰" },
            { href: "/booking", label: "Book Now", icon: "📅" },
            { href: "/contact", label: "Contact", icon: "📞" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3.5 text-navy hover:text-brand hover:bg-brand-muted rounded-xl font-medium transition-colors"
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-100">
          <p className="text-[10px] font-bold text-muted uppercase tracking-wider mb-3 px-1">Popular Cities</p>
          <div className="grid grid-cols-2 gap-1">
            {cities.slice(0, 8).map((city) => (
              <Link
                key={city.slug}
                href={`/cities/${city.slug}`}
                onClick={onClose}
                className="px-3 py-2 text-sm text-muted hover:text-brand hover:bg-brand-muted rounded-lg transition-colors"
              >
                {city.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="p-4 space-y-2.5 border-t border-gray-100 mt-auto">
          <a href={getPhoneLink()} className="btn-secondary w-full">
            Call {siteConfig.phone}
          </a>
          <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
            WhatsApp Booking
          </a>
        </div>
      </div>
    </div>
  );
}
