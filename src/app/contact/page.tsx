import { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig, getPhoneLink, getWhatsAppLink } from "@/config/siteConfig";

export const metadata: Metadata = generateSEO({
  title: "Contact Us",
  description:
    "Contact Lakshmi Cab Service 24/7 for taxi booking in Coimbatore. Call or WhatsApp 9790671409. Available 24/7 for one way, drop, round trip and airport taxi.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Contact Lakshmi Cab Service 24/7</h1>
      <p className="text-gray-600 mb-8 leading-relaxed">
        Reach us anytime for taxi booking, fare enquiries, or support. We are available
        24/7 for one way taxi, drop taxi, round trip, airport taxi and outstation cab booking.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="font-bold text-lg mb-4">Call Us</h2>
          <a href={getPhoneLink()} className="text-2xl font-bold text-brand hover:underline">
            {siteConfig.phone}
          </a>
          <p className="text-sm text-gray-500 mt-2">Available 24/7</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="font-bold text-lg mb-4">WhatsApp</h2>
          <a
            href={getWhatsAppLink("Hi, I need taxi booking with Lakshmi Cab Service 24/7.")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl font-bold text-green-600 hover:underline"
          >
            {siteConfig.whatsapp}
          </a>
          <p className="text-sm text-gray-500 mt-2">Quick booking via chat</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="font-bold text-lg mb-4">Location</h2>
          <p className="text-gray-700">{siteConfig.location}</p>
          <a
            href={siteConfig.googleMapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-brand mt-2 inline-block hover:underline"
          >
            View on Google Maps
          </a>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="font-bold text-lg mb-4">Email</h2>
          <a href={`mailto:${siteConfig.email}`} className="text-brand hover:underline">
            {siteConfig.email}
          </a>
          <p className="text-sm text-gray-500 mt-2">Business hours: {siteConfig.businessHours}</p>
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
        <h2 className="font-bold text-lg mb-2">{siteConfig.brandName}</h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          {siteConfig.location}<br />
          Phone / WhatsApp: {siteConfig.phone}<br />
          Available 24/7 for one way taxi, drop taxi, round trip, airport taxi and outstation cab booking.
        </p>
      </div>
    </div>
  );
}
