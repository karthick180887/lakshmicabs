import Link from "next/link";
import { HeroBookingSection } from "@/components/HeroBookingSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { HowItWorks } from "@/components/HowItWorks";
import { Testimonials } from "@/components/Testimonials";
import { FAQAccordion, homeFAQs } from "@/components/FAQAccordion";
import { PopularRoutes } from "@/components/PopularRoutes";
import { CityCoverageGrid } from "@/components/CityCoverageGrid";
import { ServiceCard } from "@/components/ServiceCard";
import { VehicleTariffCard } from "@/components/VehicleTariffCard";
import { SectionHeader } from "@/components/SectionHeader";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { getFAQSchema } from "@/lib/schema";
import { services, additionalServices } from "@/config/services";
import { vehicleTypes } from "@/config/fareConfig";
import { getPopularRoutes } from "@/config/routes";
import { siteConfig, getPhoneLink, getWhatsAppLink } from "@/config/siteConfig";

export default function HomePage() {
  const popularRoutes = getPopularRoutes(6);

  return (
    <>
      <SEOJsonLd data={getFAQSchema(homeFAQs)} />
      <HeroBookingSection />

      <WhyChooseUs />

      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeader
              label="Pricing"
              title="Tariff Snapshot"
              description="Transparent per km rates — no hidden charges, no surge pricing"
            />
            <Link href="/pricing" className="btn-secondary shrink-0 self-start sm:self-auto">
              View Full Tariff
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {vehicleTypes.filter((v) => v.id !== "traveller").slice(0, 4).map((v) => (
              <VehicleTariffCard key={v.id} vehicle={v} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="Services"
            title="Our Taxi Services"
            description="One way, drop, round trip, airport, outstation and group travel from Coimbatore"
            align="center"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <ServiceCard
                key={s.slug}
                name={s.name}
                description={s.shortDescription}
                benefits={s.benefits}
                icon={s.icon}
                href={`/services/${s.slug}`}
              />
            ))}
            {additionalServices.slice(0, 3).map((s) => (
              <ServiceCard
                key={s.name}
                name={s.name}
                description={s.description}
                icon={s.icon}
                href={s.href}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="Routes"
            title="Popular Routes from Coimbatore"
            description="Most booked one way taxi routes with transparent fare estimates"
          />
          <PopularRoutes routes={popularRoutes} title="" />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="Coverage"
            title="Cities We Serve"
            description="Intercity taxi service across Tamil Nadu, Karnataka, Kerala and Pondicherry"
            align="center"
          />
          <CityCoverageGrid />
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-navy via-navy-light to-navy text-white shadow-2xl">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 right-0 w-80 h-80 bg-brand rounded-full blur-3xl" />
            </div>
            <div className="relative grid md:grid-cols-2 gap-8 p-8 md:p-12 items-center">
              <div>
                <span className="section-label !bg-white/10 !text-emerald-200 !border-white/20 mb-4">Airport Taxi</span>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">Coimbatore Airport Taxi</h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  24/7 airport pickup and drop at Coimbatore International Airport (CJB).
                  Punctual service with flight tracking support and transparent fare.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/airport-taxi/coimbatore-airport" className="px-5 py-2.5 bg-white text-navy font-semibold rounded-xl hover:bg-brand-muted transition-colors text-sm">
                    Airport Details
                  </Link>
                  <Link href="/booking" className="px-5 py-2.5 border border-white/30 font-semibold rounded-xl hover:bg-white/10 transition-colors text-sm">
                    Book Airport Taxi
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {["24/7 Available", "Flight Tracking", "All Vehicles", "Fixed Fare"].map((item) => (
                  <div key={item} className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center text-sm font-semibold">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <SectionHeader
            label="Booking Options"
            title="Book Your Way"
            description="Choose how you want to book — online form, phone call, or WhatsApp message"
            align="center"
          />
          <div className="grid sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
            <Link href="/booking" className="card p-7 text-center group">
              <div className="w-14 h-14 bg-brand-muted rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">📱</div>
              <h3 className="font-display font-bold text-navy mb-2">Online Booking</h3>
              <p className="text-sm text-muted">Check fare and book instantly</p>
            </Link>
            <a href={getPhoneLink()} className="card p-7 text-center group">
              <div className="w-14 h-14 bg-brand-muted rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">📞</div>
              <h3 className="font-display font-bold text-navy mb-2">Phone Booking</h3>
              <p className="text-sm text-muted">Call {siteConfig.phone} anytime</p>
            </a>
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="card p-7 text-center group">
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">💬</div>
              <h3 className="font-display font-bold text-navy mb-2">WhatsApp</h3>
              <p className="text-sm text-muted">Quick booking via chat</p>
            </a>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="card-static p-8 md:p-12 text-center bg-gradient-to-br from-white to-brand-muted/30 border-brand/10">
            <span className="section-label mb-4">Safety First</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-navy mb-4">Safety & Driver Verification</h2>
            <p className="text-muted max-w-2xl mx-auto mb-8 leading-relaxed">
              Every driver is background-verified with valid license and experience on
              Tamil Nadu and Karnataka highways. All vehicles are regularly maintained
              and sanitized for your safety.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 max-w-xl mx-auto">
              {["Background Verified", "Valid License", "Regular Maintenance"].map((item) => (
                <div key={item} className="px-4 py-3 bg-white rounded-xl text-sm font-semibold text-navy border border-gray-100 shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion faqs={homeFAQs} />
    </>
  );
}
