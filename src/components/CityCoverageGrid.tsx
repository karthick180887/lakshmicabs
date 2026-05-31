import Link from "next/link";
import { cities } from "@/config/cities";

export function CityCoverageGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
      {cities.map((city) => (
        <Link
          key={city.slug}
          href={`/cities/${city.slug}`}
          className="group flex items-center gap-2.5 px-4 py-3.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-navy hover:text-brand hover:border-brand/30 hover:bg-brand-muted hover:shadow-md transition-all"
        >
          <span className="w-2 h-2 rounded-full bg-brand/40 group-hover:bg-brand transition-colors" />
          {city.name}
        </Link>
      ))}
    </div>
  );
}
