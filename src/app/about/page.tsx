import { Metadata } from "next";
import Link from "next/link";
import { generateSEO } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig, getPhoneLink } from "@/config/siteConfig";

export const metadata: Metadata = generateSEO({
  title: "About Us",
  description:
    "Lakshmi Cab Service 24/7 is a Coimbatore-based 24/7 taxi service offering one way taxi, drop taxi, round trip, airport and outstation cab booking across South India.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{ label: "About Us" }]} />
      <h1 className="text-3xl font-bold text-gray-900 mb-6">About {siteConfig.brandName}</h1>

      <div className="prose prose-gray max-w-none space-y-6 text-gray-600 leading-relaxed">
        <p>
          {siteConfig.brandName} is a Coimbatore-based taxi and cab service providing reliable
          24/7 transportation across Tamil Nadu, Karnataka, Kerala, Pondicherry, and nearby
          South India routes.
        </p>
        <p>
          We specialise in one way taxi and drop taxi services — so you pay only for the distance
          you travel, not for the driver&apos;s return journey. Whether you need a cab from
          Coimbatore to Chennai, Bangalore, Madurai, Ooty, or any major city, we offer transparent
          fare, verified drivers, and doorstep pickup.
        </p>

        <h2 className="text-xl font-bold text-gray-900">Our Services</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>One Way Taxi & Drop Taxi</li>
          <li>Round Trip Taxi</li>
          <li>Airport Pickup & Drop (Coimbatore, Chennai, Bangalore)</li>
          <li>Outstation Cab Booking</li>
          <li>Hourly Rental Packages</li>
          <li>Tempo Traveller for Groups</li>
          <li>Corporate & Pilgrimage Taxi</li>
        </ul>

        <h2 className="text-xl font-bold text-gray-900">Why Customers Trust Us</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Transparent fare with no hidden charges</li>
          <li>Background-verified professional drivers</li>
          <li>Clean, well-maintained AC vehicles</li>
          <li>24/7 phone and WhatsApp booking support</li>
          <li>Expert knowledge of South India routes</li>
        </ul>

        <div className="flex gap-4 pt-4">
          <Link href="/booking" className="px-6 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-dark">
            Book Now
          </Link>
          <a href={getPhoneLink()} className="px-6 py-3 border border-brand text-brand font-semibold rounded-lg hover:bg-brand-muted">
            Call {siteConfig.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
