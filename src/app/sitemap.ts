import { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";
import { getCitySlugs } from "@/config/cities";
import { getRouteSlugs } from "@/config/routes";
import { getServiceSlugs } from "@/config/services";
import { getAirportSlugs } from "@/config/airports";
import { getTouristSlugs } from "@/config/touristDestinations";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.domain;
  const now = new Date();

  const staticPages = [
    "",
    "/about",
    "/booking",
    "/contact",
    "/pricing",
    "/privacy-policy",
    "/terms",
    "/cancellation-policy",
    "/refund-policy",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const cityPages = getCitySlugs().map((city) => ({
    url: `${base}/cities/${city}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: city === "coimbatore" ? 0.9 : 0.7,
  }));

  const routePages = getRouteSlugs().map((slug) => ({
    url: `${base}/routes/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const servicePages = getServiceSlugs().map((slug) => ({
    url: `${base}/services/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const airportPages = getAirportSlugs().map((slug) => ({
    url: `${base}/airport-taxi/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const touristPages = getTouristSlugs().map((slug) => ({
    url: `${base}/tourist-taxi/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...cityPages,
    ...routePages,
    ...servicePages,
    ...airportPages,
    ...touristPages,
  ];
}
