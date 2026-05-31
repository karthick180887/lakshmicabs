import { SectionHeader } from "./SectionHeader";

const steps = [
  { step: 1, title: "Choose Trip Type", description: "One way, round trip, hourly, airport, or tempo traveller.", icon: "🚕" },
  { step: 2, title: "Enter Details", description: "Pickup, drop, date, time, and your contact number.", icon: "📝" },
  { step: 3, title: "Get Fare", description: "Transparent breakdown with base fare, driver bata, and exclusions.", icon: "💰" },
  { step: 4, title: "Confirm", description: "Book online, call 9790671409, or send details on WhatsApp.", icon: "✅" },
  { step: 5, title: "Enjoy Ride", description: "Verified driver arrives on time. Safe, comfortable travel.", icon: "🛣" },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-gradient-to-b from-cream to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          label="Simple Process"
          title="How Booking Works"
          description="Book your taxi in 5 easy steps — takes less than 2 minutes"
          align="center"
        />
        <div className="relative">
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-brand/20 via-brand to-brand/20" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((s) => (
              <div key={s.step} className="relative text-center group">
                <div className="relative mx-auto w-16 h-16 mb-4">
                  <div className="absolute inset-0 bg-brand/20 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform" />
                  <div className="relative w-full h-full bg-gradient-to-br from-brand to-brand-dark rounded-2xl flex flex-col items-center justify-center text-white shadow-lg shadow-brand/25 group-hover:scale-105 transition-transform">
                    <span className="text-lg">{s.icon}</span>
                    <span className="text-[10px] font-bold opacity-80">STEP {s.step}</span>
                  </div>
                </div>
                <h3 className="font-display font-bold text-navy mb-2 text-sm">{s.title}</h3>
                <p className="text-xs text-muted leading-relaxed px-2">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
