import { Metadata } from "next";
import { notFound } from "next/navigation";
import { generateSEO } from "@/lib/seo";
import { getAirportBySlug, getAirportSlugs } from "@/config/airports";
import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQAccordion } from "@/components/FAQAccordion";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { getBreadcrumbSchema, getFAQSchema, getServiceSchema } from "@/lib/schema";
import { siteConfig, getPhoneLink } from "@/config/siteConfig";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAirportSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const airport = getAirportBySlug(slug);
  if (!airport) return {};
  return generateSEO({
    title: `${airport.city} Airport Taxi`,
    description: airport.description,
    path: `/airport-taxi/${slug}`,
    keywords: [
      `${airport.city} airport taxi`,
      `airport cab ${airport.city}`,
      `${airport.code} airport taxi`,
      `Coimbatore to ${airport.city} airport taxi`,
    ],
  });
}

export default async function AirportPage({ params }: Props) {
  const { slug } = await params;
  const airport = getAirportBySlug(slug);
  if (!airport) notFound();

  const schemas = [
    getServiceSchema(`${airport.city} Airport Taxi`, airport.description),
    getBreadcrumbSchema([
      { name: "Home", url: siteConfig.domain },
      { name: "Airport Taxi", url: `${siteConfig.domain}/airport-taxi/coimbatore-airport` },
      { name: `${airport.city} Airport`, url: `${siteConfig.domain}/airport-taxi/${slug}` },
    ]),
    getFAQSchema(airport.faqs),
  ].filter(Boolean);

  return (
    <>
      <SEOJsonLd data={schemas} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Breadcrumbs
          items={[
            { label: "Airport Taxi", href: "/airport-taxi/coimbatore-airport" },
            { label: `${airport.city} Airport` },
          ]}
        />

        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {airport.city} Airport Taxi ({airport.code})
            </h1>
            <p className="text-gray-600 leading-relaxed mb-6">{airport.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {["24/7 Service", "Flight Tracking", "Doorstep Pickup", "All Vehicle Types"].map((item) => (
                <div key={item} className="bg-gray-50 rounded-lg p-4 text-sm font-medium text-center">
                  {item}
                </div>
              ))}
            </div>

            <a href={getPhoneLink()} className="inline-flex px-6 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark">
              Call {siteConfig.phone}
            </a>
          </div>

          <BookingForm
            defaultPickup={airport.slug === "coimbatore-airport" ? "Coimbatore Airport" : airport.city}
            defaultDrop={airport.slug === "coimbatore-airport" ? "Coimbatore" : "Coimbatore Airport"}
            defaultTripType="airport"
            compact
          />
        </div>

        {airport.faqs.length > 0 && <FAQAccordion faqs={airport.faqs} />}
      </div>
    </>
  );
}
