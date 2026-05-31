import { SectionHeader } from "./SectionHeader";

const testimonials = [
  { name: "Rajesh K.", location: "Coimbatore", text: "Booked Coimbatore to Chennai one way taxi. Driver was punctual, car was clean, and fare was exactly as quoted. Highly recommend!", rating: 5 },
  { name: "Priya M.", location: "Coimbatore", text: "Used their airport taxi for early morning flight. Driver reached on time and helped with luggage. Very professional service.", rating: 5 },
  { name: "Suresh B.", location: "Salem", text: "Round trip from Coimbatore to Ooty for family vacation. Comfortable Innova, experienced hill route driver. Will book again.", rating: 5 },
  { name: "Anitha R.", location: "Coimbatore", text: "Transparent pricing with no hidden charges. Booked via WhatsApp and got instant confirmation. Best cab service in Coimbatore.", rating: 5 },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand/20 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          label="Reviews"
          title="What Our Customers Say"
          description="Trusted by hundreds of travellers across Tamil Nadu and Karnataka"
          align="center"
          light
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-gold-light text-sm">★</span>
                ))}
              </div>
              <p className="text-sm text-gray-300 mb-5 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center text-white font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
