import { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = generateSEO({
  title: "Book Taxi Online",
  description:
    "Book one way taxi, drop taxi, round trip, airport taxi and outstation cab online with Lakshmi Cab Service 24/7. Check fare instantly. Call 9790671409.",
  path: "/booking",
  keywords: ["book taxi Coimbatore", "online cab booking", "taxi booking form"],
});

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-br from-navy to-navy-light text-white py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Book Taxi" }]} />
          <SectionHeader
            label="Online Booking"
            title="Book Your Taxi"
            description="Fill in your trip details, get an instant fare estimate, and confirm your booking."
            light
          />
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-4 pb-12">
        <BookingForm defaultPickup="Coimbatore" />
      </div>
    </div>
  );
}
