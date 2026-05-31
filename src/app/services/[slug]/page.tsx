import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generateSEO } from "@/lib/seo";
import { getServiceBySlug, getServiceSlugs } from "@/config/services";
import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQAccordion } from "@/components/FAQAccordion";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { getServiceSchema, getBreadcrumbSchema } from "@/lib/schema";
import { siteConfig, getPhoneLink } from "@/config/siteConfig";
import { TripType } from "@/config/fareConfig";

interface Props {
  params: Promise<{ slug: string }>;
}

const tripTypeMap: Record<string, TripType> = {
  "one-way-taxi": "one-way",
  "drop-taxi": "one-way",
  "outstation-taxi": "one-way",
  "round-trip-taxi": "round-trip",
  "airport-taxi": "airport",
  traveller: "traveller",
};

export async function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return generateSEO({
    title: `${service.name} in Coimbatore`,
    description: `${service.description.slice(0, 155)}... Call ${siteConfig.phone}.`,
    path: `/services/${slug}`,
    keywords: [service.name, `${service.name} Coimbatore`, `cab ${service.name.toLowerCase()}`],
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const faqs = [
    {
      question: `How do I book ${service.name.toLowerCase()} with Lakshmi Cab?`,
      answer: `Book online through our website, call ${siteConfig.phone}, or send your trip details on WhatsApp. We are available 24/7.`,
    },
    {
      question: "What is the minimum distance for booking?",
      answer: "Our intercity service starts from 130 km. For shorter trips, please call us for special support.",
    },
  ];

  const schemas = [
    getServiceSchema(service.name, service.description),
    getBreadcrumbSchema([
      { name: "Home", url: siteConfig.domain },
      { name: "Services", url: `${siteConfig.domain}/services/one-way-taxi` },
      { name: service.name, url: `${siteConfig.domain}/services/${slug}` },
    ]),
  ];

  return (
    <>
      <SEOJsonLd data={schemas} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Breadcrumbs items={[{ label: "Services", href: "/services/one-way-taxi" }, { label: service.name }]} />

        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {service.name} in Coimbatore
            </h1>
            <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>

            <h2 className="text-xl font-bold mb-4">Benefits</h2>
            <ul className="space-y-3 mb-8">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-gray-700">
                  <span className="text-brand mt-1">✓</span> {b}
                </li>
              ))}
            </ul>

            <div className="flex gap-3">
              <Link href="/pricing" className="px-6 py-3 border border-brand text-brand font-semibold rounded-lg hover:bg-brand-muted">
                View Tariff
              </Link>
              <a href={getPhoneLink()} className="px-6 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark">
                Call {siteConfig.phone}
              </a>
            </div>
          </div>

          <BookingForm
            defaultPickup="Coimbatore"
            defaultTripType={tripTypeMap[slug] ?? "one-way"}
            compact
          />
        </div>

        <FAQAccordion faqs={faqs} />
      </div>
    </>
  );
}
