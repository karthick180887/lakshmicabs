import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generateSEO } from "@/lib/seo";
import { getCityBySlug, getCitySlugs } from "@/config/cities";
import { getRoutesFromCity } from "@/config/routes";
import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VehicleTariffCard } from "@/components/VehicleTariffCard";
import { FAQAccordion } from "@/components/FAQAccordion";
import { RouteCard } from "@/components/PopularRoutes";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { getLocalBusinessSchema, getBreadcrumbSchema, getFAQSchema } from "@/lib/schema";
import { vehicleTypes } from "@/config/fareConfig";
import { siteConfig, getPhoneLink } from "@/config/siteConfig";
import { services } from "@/config/services";

interface Props {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return getCitySlugs().map((city) => ({ city }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) return {};
  return generateSEO({
    title: `Taxi Service in ${city.name}`,
    description: city.description,
    path: `/cities/${citySlug}`,
    keywords: [
      `taxi service in ${city.name}`,
      `cab service in ${city.name}`,
      `one way taxi ${city.name}`,
      `Lakshmi Cab ${city.name}`,
    ],
  });
}

export default async function CityPage({ params }: Props) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) notFound();

  const routesFromCity = getRoutesFromCity(citySlug);
  const allFaqs = city.faqs.length > 0 ? city.faqs : [
    {
      question: `How do I book a taxi in ${city.name}?`,
      answer: `Call or WhatsApp ${siteConfig.phone}, or use our online booking form to check fare and confirm your trip.`,
    },
  ];

  const schemas = [
    getLocalBusinessSchema({
      name: `${siteConfig.brandName} - ${city.name}`,
      description: city.description,
    }),
    getBreadcrumbSchema([
      { name: "Home", url: siteConfig.domain },
      { name: "Cities", url: `${siteConfig.domain}/cities/coimbatore` },
      { name: city.name, url: `${siteConfig.domain}/cities/${citySlug}` },
    ]),
    getFAQSchema(allFaqs),
  ].filter(Boolean);

  return (
    <>
      <SEOJsonLd data={schemas} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Breadcrumbs items={[{ label: "Cities", href: "/cities/coimbatore" }, { label: city.name }]} />

        <div className="grid lg:grid-cols-2 gap-10 mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Taxi Service in {city.name}
            </h1>
            <p className="text-gray-600 leading-relaxed mb-6">{city.intro}</p>

            <h2 className="text-xl font-bold mb-4">Available Services</h2>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {services.slice(0, 6).map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="px-3 py-2 text-sm bg-gray-50 rounded-lg hover:bg-brand-muted hover:text-brand transition-colors"
                >
                  {s.name}
                </Link>
              ))}
            </div>

            <a href={getPhoneLink()} className="inline-flex px-6 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark">
              Call {siteConfig.phone}
            </a>
          </div>
          <BookingForm defaultPickup={city.name} compact />
        </div>

        {routesFromCity.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Popular Routes from {city.name}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {routesFromCity.map((route) => (
                <RouteCard key={route.slug} route={route} />
              ))}
            </div>
          </section>
        )}

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Fare Table</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {vehicleTypes.filter((v) => v.id !== "traveller").slice(0, 3).map((v) => (
              <VehicleTariffCard key={v.id} vehicle={v} />
            ))}
          </div>
        </section>

        {city.nearbyDestinations.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Nearby Destinations</h2>
            <div className="flex flex-wrap gap-2">
              {city.nearbyDestinations.map((dest) => (
                <span key={dest} className="px-4 py-2 bg-gray-100 rounded-lg text-sm text-gray-700">
                  {dest}
                </span>
              ))}
            </div>
          </section>
        )}

        <FAQAccordion faqs={allFaqs} title={`${city.name} Taxi FAQ`} />
      </div>
    </>
  );
}
