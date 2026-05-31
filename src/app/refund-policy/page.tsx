import { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = generateSEO({
  title: "Refund Policy",
  description: "Refund policy for Lakshmi Cab Service 24/7 taxi bookings.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{ label: "Refund Policy" }]} />
      <h1 className="text-3xl font-bold mb-6">Refund Policy</h1>
      <div className="prose prose-gray text-gray-600 space-y-4">
        <ul className="list-disc pl-6 space-y-2">
          <li>Advance payments, if any, are fully refundable for cancellations made 4+ hours before pickup.</li>
          <li>Partial refunds may apply for cancellations within 4 hours, depending on driver allocation status.</li>
          <li>Refunds are processed within 5–7 business days to the original payment method.</li>
          <li>For refund queries, contact {siteConfig.phone} or {siteConfig.email}.</li>
        </ul>
      </div>
    </div>
  );
}
