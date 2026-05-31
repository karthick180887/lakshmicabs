import { SectionHeader } from "./SectionHeader";

const features = [
  { icon: "⏰", title: "On-Time Pickup", description: "Punctual doorstep pickup across Coimbatore and all service cities. We value your time." },
  { icon: "✅", title: "Verified Drivers", description: "Background-verified, experienced drivers who know Tamil Nadu and Karnataka routes well." },
  { icon: "💰", title: "Transparent Fare", description: "See your fare breakdown before booking. No surge pricing, no hidden charges ever." },
  { icon: "→", title: "No Return Fare", description: "Pay only for one-way travel. Our drop taxi service saves you money on intercity trips." },
  { icon: "📞", title: "24/7 Booking", description: "Book anytime by calling 9790671409 or WhatsApp. Instant support round the clock." },
  { icon: "🚗", title: "Clean Vehicles", description: "Well-maintained, AC-equipped cars and SUVs for comfortable long-distance travel." },
  { icon: "🗺", title: "Route Experts", description: "Expert knowledge of Coimbatore, Chennai, Bangalore, Ooty, and all South India routes." },
  { icon: "🏠", title: "Doorstep Service", description: "We pick you up from your home, office, or hotel and drop at your exact destination." },
  { icon: "👨‍👩‍👧", title: "Family Friendly", description: "Ideal for family vacations, business travel, airport transfers, and pilgrimage trips." },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          label="Why Us"
          title="Why Choose Lakshmi Cab Service 24/7"
          description="Coimbatore's trusted taxi service for one way, drop, round trip, airport, and outstation travel across South India."
          align="center"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`group p-6 rounded-2xl border border-gray-100 bg-cream hover:bg-white hover:shadow-lg hover:border-brand/20 transition-all duration-300 animate-fade-in-up stagger-${(i % 5) + 1}`}
            >
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform border border-gray-100">
                {f.icon}
              </div>
              <h3 className="font-display font-bold text-navy mb-2">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
