import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generateSEO } from "@/lib/seo";
import { getRouteBySlug, getRouteSlugs } from "@/config/routes";
import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VehicleTariffCard } from "@/components/VehicleTariffCard";
import { FAQAccordion } from "@/components/FAQAccordion";
import { RouteCard } from "@/components/PopularRoutes";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { getBreadcrumbSchema, getFAQSchema } from "@/lib/schema";
import { calculateFare, vehicleTypes, formatCurrency } from "@/config/fareConfig";
import { siteConfig, getPhoneLink } from "@/config/siteConfig";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getRouteSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const route = getRouteBySlug(slug);
  if (!route) return {};
  return generateSEO({
    title: `${route.from} to ${route.to} One Way Taxi`,
    description: route.description,
    path: `/routes/${slug}`,
    keywords: [
      `${route.from} to ${route.to} taxi`,
      `one way cab from ${route.from} to ${route.to}`,
      `drop taxi ${route.from} ${route.to}`,
      `taxi fare ${route.from} to ${route.to}`,
    ],
  });
}

export default async function RoutePage({ params }: Props) {
  const { slug } = await params;
  const route = getRouteBySlug(slug);
  if (!route) notFound();

  const startingFare = calculateFare({
    tripType: "one-way",
    distanceKm: route.distanceKm,
    vehicleTypeId: "sedan",
  });

  const relatedRoutes = getRouteSlugs()
    .filter((s) => s !== slug && (s.includes(route.fromSlug) || s.includes(route.toSlug)))
    .slice(0, 4)
    .map((s) => getRouteBySlug(s)!)
    .filter(Boolean);

  const schemas = [
    getBreadcrumbSchema([
      { name: "Home", url: siteConfig.domain },
      { name: "Routes", url: `${siteConfig.domain}/routes/coimbatore-to-chennai-taxi` },
      { name: `${route.from} to ${route.to}`, url: `${siteConfig.domain}/routes/${slug}` },
    ]),
    getFAQSchema(route.faqs),
  ].filter(Boolean);

  return (
    <>
      <SEOJsonLd data={schemas} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Breadcrumbs
          items={[
            { label: "Routes", href: "/routes/coimbatore-to-chennai-taxi" },
            { label: `${route.from} to ${route.to}` },
          ]}
        />

        <div className="grid lg:grid-cols-2 gap-10 mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {route.from} to {route.to} One Way Taxi
            </h1>
            <p className="text-gray-600 leading-relaxed mb-6">{route.description}</p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-brand">{route.distanceKm}</p>
                <p className="text-xs text-gray-500">km</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-lg font-bold text-gray-900">{route.travelTime}</p>
                <p className="text-xs text-gray-500">travel time</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-lg font-bold text-brand">{formatCurrency(startingFare.estimatedTotal)}</p>
                <p className="text-xs text-gray-500">from (Sedan)</p>
              </div>
            </div>

            <h2 className="text-xl font-bold mb-3">Why Book This Route</h2>
            <ul className="space-y-2 mb-6">
              {route.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-gray-700 text-sm">
                  <span className="text-brand">✓</span> {h}
                </li>
              ))}
            </ul>

            <p className="text-sm text-muted alert-warning p-4 mb-6">
              Toll and parking charges are excluded and billed as per actual during the trip.
            </p>

            <div className="flex gap-2 mb-6">
              <Link href={`/cities/${route.fromSlug}`} className="text-sm text-brand hover:underline">
                Taxi in {route.from}
              </Link>
              <span className="text-gray-300">|</span>
              <Link href={`/cities/${route.toSlug}`} className="text-sm text-brand hover:underline">
                Taxi in {route.to}
              </Link>
            </div>

            <a href={getPhoneLink()} className="inline-flex px-6 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark">
              Call {siteConfig.phone}
            </a>
          </div>

          <BookingForm
            defaultPickup={route.from}
            defaultDrop={route.to}
            defaultTripType="one-way"
            compact
          />
        </div>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Vehicle Options</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {vehicleTypes.filter((v) => v.id !== "traveller").map((v) => {
              const fare = calculateFare({
                tripType: "one-way",
                distanceKm: route.distanceKm,
                vehicleTypeId: v.id,
              });
              return (
                <div key={v.id}>
                  <VehicleTariffCard vehicle={v} />
                  <p className="text-center text-sm font-semibold text-brand mt-2">
                    Est. {formatCurrency(fare.estimatedTotal)}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {relatedRoutes.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Related Routes</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {relatedRoutes.map((r) => (
                <RouteCard key={r.slug} route={r} />
              ))}
            </div>
          </section>
        )}

        {route.faqs.length > 0 && (
          <FAQAccordion faqs={route.faqs} title="Route FAQ" />
        )}
      </div>
    </>
  );
}
