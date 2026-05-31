export interface Airport {
  slug: string;
  name: string;
  city: string;
  citySlug: string;
  code: string;
  description: string;
  faqs: { question: string; answer: string }[];
}

export const airports: Airport[] = [
  {
    slug: "coimbatore-airport",
    name: "Coimbatore International Airport",
    city: "Coimbatore",
    citySlug: "coimbatore",
    code: "CJB",
    description:
      "Book Coimbatore airport taxi with Lakshmi Cab Service 24/7. 24/7 airport pickup and drop with flight tracking, transparent fare, and verified drivers.",
    faqs: [
      {
        question: "Do you provide Coimbatore airport pickup?",
        answer:
          "Yes. We offer 24/7 Coimbatore International Airport (CJB) pickup and drop with doorstep service across the city.",
      },
      {
        question: "Can I book airport taxi at midnight?",
        answer: "Absolutely. Lakshmi Cab Service 24/7 operates round the clock including late night and early morning flights.",
      },
    ],
  },
  {
    slug: "chennai-airport",
    name: "Chennai International Airport",
    city: "Chennai",
    citySlug: "chennai",
    code: "MAA",
    description:
      "Coimbatore to Chennai airport taxi and Chennai airport pickup/drop service with transparent fare.",
    faqs: [],
  },
  {
    slug: "bangalore-airport",
    name: "Kempegowda International Airport",
    city: "Bangalore",
    citySlug: "bangalore",
    code: "BLR",
    description:
      "Coimbatore to Bangalore airport taxi service. Comfortable long-distance airport transfer with Lakshmi Cab Service 24/7.",
    faqs: [],
  },
];

export function getAirportBySlug(slug: string): Airport | undefined {
  return airports.find((a) => a.slug === slug);
}

export function getAirportSlugs(): string[] {
  return airports.map((a) => a.slug);
}
