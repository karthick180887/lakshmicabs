import { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = generateSEO({
  title: "Privacy Policy",
  description: "Privacy policy for Lakshmi Cab Service 24/7 taxi booking website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      <div className="prose prose-gray text-gray-600 space-y-4">
        <p>{siteConfig.brandName} respects your privacy. Information collected through our booking form (name, phone, trip details) is used solely to process your taxi booking and provide customer support.</p>
        <p>We do not sell or share your personal information with third parties except as required to fulfil your booking (e.g., assigning a driver).</p>
        <p>For questions, contact us at {siteConfig.phone} or {siteConfig.email}.</p>
      </div>
    </div>
  );
}
