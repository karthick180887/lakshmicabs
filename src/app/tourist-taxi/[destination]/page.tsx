import { Metadata } from "next";
import { notFound } from "next/navigation";
import { generateSEO } from "@/lib/seo";
import { getTouristBySlug, getTouristSlugs } from "@/config/touristDestinations";
import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { getBreadcrumbSchema, getServiceSchema } from "@/lib/schema";
import { siteConfig, getPhoneLink } from "@/config/siteConfig";

interface Props {
  params: Promise<{ destination: string }>;
}

export async function generateStaticParams() {
  return getTouristSlugs().map((destination) => ({ destination }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { destination } = await params;
  const dest = getTouristBySlug(destination);
  if (!dest) return {};
  return generateSEO({
    title: `${dest.name} Tourist Taxi from Coimbatore`,
    description: dest.description,
    path: `/tourist-taxi/${destination}`,
    keywords: [
      `${dest.name} taxi from Coimbatore`,
      `Coimbatore to ${dest.name} cab`,
      `${dest.name} tour taxi`,
    ],
  });
}

export default async function TouristPage({ params }: Props) {
  const { destination } = await params;
  const dest = getTouristBySlug(destination);
  if (!dest) notFound();

  const schemas = [
    getServiceSchema(`${dest.name} Tourist Taxi`, dest.description),
    getBreadcrumbSchema([
      { name: "Home", url: siteConfig.domain },
      { name: "Tourist Taxi", url: `${siteConfig.domain}/tourist-taxi/ooty` },
      { name: dest.name, url: `${siteConfig.domain}/tourist-taxi/${destination}` },
    ]),
  ];

  return (
    <>
      <SEOJsonLd data={schemas} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Breadcrumbs
          items={[
            { label: "Tourist Taxi", href: "/tourist-taxi/ooty" },
            { label: dest.name },
          ]}
        />

        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {dest.name} Tourist Taxi from Coimbatore
            </h1>
            <p className="text-gray-600 leading-relaxed mb-6">{dest.description}</p>

            <p className="text-sm text-gray-500 mb-4">
              Distance from {dest.nearestCity}: ~{dest.distanceFromNearest} km
            </p>

            <h2 className="text-xl font-bold mb-3">Highlights</h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {dest.highlights.map((h) => (
                <span key={h} className="px-3 py-1.5 bg-brand-muted text-brand text-sm rounded-full">
                  {h}
                </span>
              ))}
            </div>

            <a href={getPhoneLink()} className="inline-flex px-6 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark">
              Call {siteConfig.phone}
            </a>
          </div>

          <BookingForm
            defaultPickup="Coimbatore"
            defaultDrop={dest.name}
            defaultTripType="one-way"
            compact
          />
        </div>
      </div>
    </>
  );
}
