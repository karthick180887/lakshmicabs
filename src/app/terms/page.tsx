import { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = generateSEO({
  title: "Terms & Conditions",
  description: "Terms and conditions for Lakshmi Cab Service 24/7 taxi booking.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
      <h1 className="text-3xl font-bold mb-6">Terms & Conditions</h1>
      <div className="prose prose-gray text-gray-600 space-y-4">
        <p>By booking with {siteConfig.brandName}, you agree to the following terms:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Fares shown on the website are approximate. Final fare may vary based on actual route, tolls, parking, and permits.</li>
          <li>Toll, parking, state permit, and interstate charges are excluded unless stated otherwise.</li>
          <li>Minimum intercity booking distance is {siteConfig.minimumDistanceKm} km.</li>
          <li>Driver bata is included in the fare estimate as per our tariff.</li>
          <li>We reserve the right to assign an equivalent vehicle if the selected type is unavailable.</li>
        </ul>
        <p>Contact: {siteConfig.phone}</p>
      </div>
    </div>
  );
}
