import { Metadata } from "next";
import { siteConfig } from "@/config/siteConfig";

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function generateSEO({
  title,
  description,
  path = "",
  keywords = [],
  noIndex = false,
}: SEOProps): Metadata {
  const pageTitle = title
    ? `${title} | ${siteConfig.shortName}`
    : siteConfig.defaultMetaTitle;
  const pageDescription = description ?? siteConfig.defaultMetaDescription;
  const url = `${siteConfig.domain}${path}`;
  const defaultKeywords = [
    "Lakshmi Cab Service 24/7",
    "Lakshmi Cab Coimbatore",
    "taxi service in Coimbatore",
    "cab service in Coimbatore",
    "one way taxi",
    "drop taxi",
    "outstation taxi",
  ];

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [...defaultKeywords, ...keywords],
    alternates: { canonical: url },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url,
      siteName: siteConfig.brandName,
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}
