import { siteConfig } from "@/config/siteConfig";

interface LocalBusinessSchemaProps {
  name?: string;
  description?: string;
}

export function getLocalBusinessSchema(props?: LocalBusinessSchemaProps) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "TaxiService"],
    name: props?.name ?? siteConfig.brandName,
    description:
      props?.description ??
      "Coimbatore-based 24/7 taxi service for one way taxi, drop taxi, round trip, airport transfer, and outstation cab booking across South India.",
    telephone: `+91${siteConfig.phone}`,
    email: siteConfig.email,
    url: siteConfig.domain,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed: siteConfig.serviceArea.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    openingHours: "Mo-Su 00:00-23:59",
    priceRange: "₹₹",
    image: `${siteConfig.domain}/og-image.jpg`,
  };
}

export function getBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  if (faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getProductSchema(
  name: string,
  description: string,
  price: number
) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price,
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: siteConfig.brandName,
      },
    },
  };
}

export function getServiceSchema(name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.brandName,
      telephone: `+91${siteConfig.phone}`,
    },
    areaServed: {
      "@type": "Place",
      name: "South India",
    },
  };
}
