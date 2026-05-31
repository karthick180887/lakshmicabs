import Link from "next/link";
import { siteConfig, getPhoneLink, getWhatsAppLink } from "@/config/siteConfig";
import { cities } from "@/config/cities";
import { getPopularRoutes } from "@/config/routes";
import { services } from "@/config/services";
import { airports } from "@/config/airports";

export function Footer() {
  const popularRoutes = getPopularRoutes(6);

  return (
    <footer className="bg-navy text-gray-400 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand via-brand-light to-brand" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center text-white font-bold">L</div>
              <div>
                <p className="font-display font-bold text-white text-sm">{siteConfig.shortName}</p>
                <p className="text-[10px] text-brand-light font-semibold tracking-wider">SERVICE 24/7</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-5">
              Coimbatore-based 24/7 taxi service for one way taxi, drop taxi, round trip,
              airport transfer, and outstation cab booking across South India.
            </p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <span className="text-brand">📍</span> {siteConfig.location}
              </p>
              <p>
                <a href={getPhoneLink()} className="text-brand-light hover:text-white font-semibold transition-colors">
                  📞 {siteConfig.phone}
                </a>
              </p>
              <p className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-500/10 text-green-400 rounded-lg text-xs font-semibold">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                Available 24/7
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-brand-light transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-brand/50 group-hover:bg-brand transition-colors" />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">Popular Cities</h4>
            <ul className="space-y-2.5 text-sm">
              {cities.slice(0, 8).map((city) => (
                <li key={city.slug}>
                  <Link href={`/cities/${city.slug}`} className="hover:text-brand-light transition-colors">
                    Taxi in {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">Popular Routes</h4>
            <ul className="space-y-2.5 text-sm mb-6">
              {popularRoutes.map((route) => (
                <li key={route.slug}>
                  <Link href={`/routes/${route.slug}`} className="hover:text-brand-light transition-colors">
                    {route.from} → {route.to}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-display font-bold text-white mb-3 text-sm uppercase tracking-wider">Airport Taxi</h4>
            <ul className="space-y-2.5 text-sm">
              {airports.map((a) => (
                <li key={a.slug}>
                  <Link href={`/airport-taxi/${a.slug}`} className="hover:text-brand-light transition-colors">
                    {a.city} Airport
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/cancellation-policy" className="hover:text-white transition-colors">Cancellation</Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">Refund</Link>
          </div>
          <div className="flex gap-3">
            <a href={getPhoneLink()} className="btn-primary !py-2 !px-4 !text-sm">Call Now</a>
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !py-2 !px-4 !text-sm">WhatsApp</a>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
