const stats = [
  { value: "24/7", label: "Always Available" },
  { value: "130+", label: "Km Min. Service" },
  { value: "10+", label: "Cities Covered" },
  { value: "6+", label: "Vehicle Types" },
];

export function StatsBar() {
  return (
    <section className="relative z-10 -mt-6 mx-4 sm:mx-6 max-w-5xl lg:mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-200 rounded-2xl overflow-hidden shadow-lg">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white px-4 py-5 sm:py-6 text-center hover:bg-brand-muted/50 transition-colors"
          >
            <p className="font-display text-2xl sm:text-3xl font-bold text-brand">{stat.value}</p>
            <p className="text-xs sm:text-sm text-muted mt-1 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
