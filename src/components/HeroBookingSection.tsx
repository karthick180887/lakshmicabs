import Link from "next/link";
import { siteConfig, getPhoneLink, getWhatsAppLink } from "@/config/siteConfig";
import { BookingForm } from "./BookingForm";
import { StatsBar } from "./StatsBar";

const trustBadges = [
  { icon: "📍", text: "Coimbatore Based" },
  { icon: "🕐", text: "24/7 Booking" },
  { icon: "↔", text: "One & Round Trip" },
  { icon: "✈", text: "Airport Transfer" },
  { icon: "🛣", text: "Outstation Experts" },
  { icon: "💰", text: "Transparent Fare" },
];

export function HeroBookingSection() {
  return (
    <>
      <section className="relative hero-pattern road-lines text-white overflow-hidden pb-16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-brand/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-accent/15 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-10 lg:pt-14 pb-8">
          <div className="grid lg:grid-cols-[1fr,420px] xl:grid-cols-[1fr,460px] gap-10 lg:gap-12 items-start">
            <div className="space-y-7 animate-fade-in-up">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-sm font-medium backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                </span>
                Available 24/7 in Coimbatore
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15] tracking-tight">
                One Way Taxi &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-light to-emerald-200">
                  Outstation Cab
                </span>{" "}
                in Coimbatore
              </h1>

              <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-xl">
                Book reliable one way taxi, drop taxi, round trip, airport taxi and outstation
                cab from Coimbatore — transparent fare, verified drivers, instant phone &amp;
                WhatsApp support.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link href="/booking#fare" className="btn-primary">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  Check Fare
                </Link>
                <a href={getPhoneLink()} className="inline-flex items-center gap-2 px-5 py-3 font-semibold text-sm text-white border border-white/25 rounded-[0.625rem] hover:bg-white/10 transition-all backdrop-blur-sm">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call {siteConfig.phone}
                </a>
                <a
                  href={getWhatsAppLink("Hi, I want to book a taxi with Lakshmi Cab Service 24/7.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  Book on WhatsApp
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                {trustBadges.map((badge, i) => (
                  <div
                    key={badge.text}
                    className={`flex items-center gap-2 px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs sm:text-sm text-gray-200 backdrop-blur-sm animate-fade-in-up stagger-${i + 1}`}
                  >
                    <span className="text-base">{badge.icon}</span>
                    {badge.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:sticky lg:top-24 animate-fade-in-up stagger-3">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-brand/40 to-accent/30 rounded-[1.25rem] blur-sm" />
                <div className="relative rounded-[1.125rem] overflow-hidden shadow-2xl ring-1 ring-white/20">
                  <div className="bg-gradient-to-r from-brand to-brand-dark px-5 py-3.5 flex items-center justify-between">
                    <div>
                      <p className="font-display font-bold text-white text-sm">Quick Booking</p>
                      <p className="text-emerald-100 text-xs">Get fare estimate in seconds</p>
                    </div>
                    <span className="px-2.5 py-1 bg-white/20 rounded-full text-[10px] font-bold text-white uppercase tracking-wide">
                      Free Quote
                    </span>
                  </div>
                  <BookingForm compact defaultPickup="Coimbatore" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <StatsBar />
    </>
  );
}
