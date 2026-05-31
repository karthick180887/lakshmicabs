import Link from "next/link";
import { Route } from "@/config/routes";
import { calculateFare, formatCurrency } from "@/config/fareConfig";

interface RouteCardProps {
  route: Route;
}

export function RouteCard({ route }: RouteCardProps) {
  const startingFare = calculateFare({
    tripType: "one-way",
    distanceKm: route.distanceKm,
    vehicleTypeId: "sedan",
  });

  return (
    <Link
      href={`/routes/${route.slug}`}
      className="card block p-5 group no-underline"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-display font-bold text-navy group-hover:text-brand transition-colors">{route.from}</span>
            <svg className="w-4 h-4 text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            <span className="font-display font-bold text-navy group-hover:text-brand transition-colors">{route.to}</span>
          </div>
          <p className="text-xs text-muted font-medium">One Way Taxi</p>
        </div>
        <span className="px-2.5 py-1 bg-brand-muted text-brand text-xs font-bold rounded-lg border border-brand/10">
          {route.distanceKm} km
        </span>
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {route.travelTime}
        </div>
        <span className="font-display font-bold text-brand">
          From {formatCurrency(startingFare.estimatedTotal)}
        </span>
      </div>
    </Link>
  );
}

interface PopularRoutesProps {
  routes: Route[];
  title?: string;
}

export function PopularRoutes({ routes, title = "Popular Routes" }: PopularRoutesProps) {
  return (
    <section>
      {title && (
        <h2 className="font-display text-2xl md:text-3xl font-bold text-navy mb-6">{title}</h2>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {routes.map((route) => (
          <RouteCard key={route.slug} route={route} />
        ))}
      </div>
    </section>
  );
}
