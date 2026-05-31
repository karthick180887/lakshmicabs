import { Metadata } from "next";
import Link from "next/link";
import { generateSEO } from "@/lib/seo";
import { VehicleTariffCard } from "@/components/VehicleTariffCard";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { vehicleTypes, hourlyPackages, excludedChargesList, formatCurrency } from "@/config/fareConfig";

export const metadata: Metadata = generateSEO({
  title: "Taxi Tariff & Pricing",
  description:
    "View Lakshmi Cab Service 24/7 tariff for one way taxi, round trip, airport taxi, and tempo traveller. Transparent per km rates from Coimbatore. Call 9790671409.",
  path: "/pricing",
  keywords: ["taxi tariff Coimbatore", "cab rates", "one way taxi price", "outstation taxi fare"],
});

const pricingFAQs = [
  {
    question: "Are toll charges included?",
    answer: "No. Toll charges are billed as per actual and are excluded from the estimated fare shown on our website.",
  },
  {
    question: "What is driver bata?",
    answer: "Driver bata is a daily allowance of ₹300 for cars and ₹500 for tempo traveller, included in the fare estimate.",
  },
  {
    question: "Is there a minimum km requirement?",
    answer: "Yes. Our intercity service starts from 130 km. For shorter trips, please call 9790671409.",
  },
  {
    question: "Do you charge extra at night?",
    answer: "Night charges may apply for pickups between 10 PM and 6 AM. Contact us for details on your specific route.",
  },
  {
    question: "What is the cancellation policy?",
    answer: "Free cancellation up to 4 hours before scheduled pickup. See our cancellation policy for full details.",
  },
];

export default function PricingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{ label: "Tariff & Pricing" }]} />

      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Taxi Tariff & Pricing
        </h1>
        <p className="text-gray-600 max-w-3xl leading-relaxed">
          Transparent per km rates for all vehicle types. No surge pricing, no hidden charges.
          Toll, parking, and state permit charges are excluded and billed as per actual.
        </p>
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">One Way Taxi Rates</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {vehicleTypes.filter((v) => v.id !== "traveller").map((v) => (
            <VehicleTariffCard key={v.id} vehicle={v} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Round Trip Rates</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-semibold">Vehicle</th>
                <th className="text-left p-4 font-semibold">Seats</th>
                <th className="text-left p-4 font-semibold">Rate/km</th>
                <th className="text-left p-4 font-semibold">Driver Bata/Day</th>
              </tr>
            </thead>
            <tbody>
              {vehicleTypes.map((v) => (
                <tr key={v.id} className="border-t border-gray-100">
                  <td className="p-4 font-medium">{v.name}</td>
                  <td className="p-4">{v.seats}</td>
                  <td className="p-4 text-brand font-semibold">{formatCurrency(v.roundTripRate)}/km</td>
                  <td className="p-4">{formatCurrency(v.driverBata)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Hourly Rental Packages</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {hourlyPackages.map((p) => (
            <div key={p.id} className="bg-white border border-gray-200 rounded-xl p-6 text-center">
              <h3 className="font-bold text-lg mb-2">{p.label}</h3>
              <p className="text-2xl font-bold text-brand">{formatCurrency(p.price)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Tempo Traveller</h2>
        <VehicleTariffCard vehicle={vehicleTypes.find((v) => v.id === "traveller")!} />
      </section>

      <section className="mb-12 alert-warning p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Excluded Charges (Billed as Actual)</h2>
        <ul className="space-y-2">
          {excludedChargesList.map((charge) => (
            <li key={charge} className="text-sm text-gray-700 flex items-start gap-2">
              <span className="text-gold">•</span> {charge}
            </li>
          ))}
        </ul>
      </section>

      <FAQAccordion faqs={pricingFAQs} title="Pricing FAQ" />

      <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-24 z-30">
        <Link
          href="/booking#fare"
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-white font-semibold rounded-full shadow-lg hover:bg-brand-dark"
        >
          Check Fare
        </Link>
      </div>
    </div>
  );
}
