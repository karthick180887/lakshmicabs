import { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = generateSEO({
  title: "Cancellation Policy",
  description: "Cancellation policy for Lakshmi Cab Service 24/7 taxi bookings.",
  path: "/cancellation-policy",
});

export default function CancellationPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{ label: "Cancellation Policy" }]} />
      <h1 className="text-3xl font-bold mb-6">Cancellation Policy</h1>
      <div className="prose prose-gray text-gray-600 space-y-4">
        <ul className="list-disc pl-6 space-y-2">
          <li>Free cancellation up to 4 hours before scheduled pickup time.</li>
          <li>Cancellations within 4 hours of pickup may attract a nominal cancellation fee.</li>
          <li>No-show without prior notice may be charged up to 50% of the estimated fare.</li>
          <li>To cancel, call or WhatsApp {siteConfig.phone} with your booking reference.</li>
        </ul>
      </div>
    </div>
  );
}
