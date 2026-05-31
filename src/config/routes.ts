export interface Route {
  slug: string;
  from: string;
  fromSlug: string;
  to: string;
  toSlug: string;
  distanceKm: number;
  travelTime: string;
  description: string;
  highlights: string[];
  faqs: { question: string; answer: string }[];
}

export const routes: Route[] = [
  {
    slug: "coimbatore-to-chennai-taxi",
    from: "Coimbatore",
    fromSlug: "coimbatore",
    to: "Chennai",
    toSlug: "chennai",
    distanceKm: 510,
    travelTime: "7–8 hours",
    description:
      "Book Coimbatore to Chennai one way taxi with Lakshmi Cab Service 24/7. Pay only for one-way travel with transparent fare, verified drivers, and 24/7 phone/WhatsApp booking.",
    highlights: [
      "No return fare on one way booking",
      "Doorstep pickup in Coimbatore",
      "Drop anywhere in Chennai",
      "Multiple vehicle options from Mini to Innova Crysta",
    ],
    faqs: [
      {
        question: "What is the Coimbatore to Chennai taxi fare?",
        answer:
          "Fare depends on vehicle type. Sedan one way starts around ₹6,630 + driver bata. Use our fare calculator for exact estimate.",
      },
      {
        question: "Can I book a one way taxi from Coimbatore to Chennai?",
        answer:
          "Yes. Our specialty is one way drop taxi — you pay only for the distance travelled, not for the return empty trip.",
      },
    ],
  },
  {
    slug: "coimbatore-to-bangalore-taxi",
    from: "Coimbatore",
    fromSlug: "coimbatore",
    to: "Bangalore",
    toSlug: "bangalore",
    distanceKm: 365,
    travelTime: "7–8 hours",
    description:
      "Coimbatore to Bangalore one way cab service with Lakshmi Cab Service 24/7. Ideal for IT professionals, business travel, and family visits.",
    highlights: [
      "Experienced highway drivers",
      "Clean AC vehicles",
      "Flexible pickup times",
      "Transparent fare breakdown",
    ],
    faqs: [
      {
        question: "How much is Coimbatore to Bangalore taxi?",
        answer:
          "Sedan one way fare is approximately ₹4,745 + ₹300 driver bata. Toll charges are extra as per actual.",
      },
    ],
  },
  {
    slug: "coimbatore-to-madurai-taxi",
    from: "Coimbatore",
    fromSlug: "coimbatore",
    to: "Madurai",
    toSlug: "madurai",
    distanceKm: 210,
    travelTime: "4–5 hours",
    description:
      "Coimbatore to Madurai drop taxi and one way cab booking. Visit the temple city with comfortable travel from Lakshmi Cab Service 24/7.",
    highlights: [
      "Direct route via NH44",
      "Temple visit friendly scheduling",
      "Family-friendly vehicles",
      "24/7 booking support",
    ],
    faqs: [],
  },
  {
    slug: "coimbatore-to-ooty-taxi",
    from: "Coimbatore",
    fromSlug: "coimbatore",
    to: "Ooty",
    toSlug: "ooty",
    distanceKm: 86,
    travelTime: "3 hours",
    description:
      "Coimbatore to Ooty taxi for hill station getaways. Experienced ghat route drivers and comfortable vehicles.",
    highlights: [
      "Hill route experienced drivers",
      "Scenic route via Mettupalayam",
      "Flexible halt options",
      "Group travel with SUV/Innova",
    ],
    faqs: [
      {
        question: "Is Coimbatore to Ooty within your service range?",
        answer:
          "Ooty is a popular tourist route from our Coimbatore base. Please call 9790671409 for fare confirmation on this route.",
      },
    ],
  },
  {
    slug: "coimbatore-to-salem-taxi",
    from: "Coimbatore",
    fromSlug: "coimbatore",
    to: "Salem",
    toSlug: "salem",
    distanceKm: 170,
    travelTime: "3–4 hours",
    description: "Coimbatore to Salem one way taxi with transparent pricing and verified drivers.",
    highlights: ["Quick highway route", "Business travel friendly", "Multiple vehicle options"],
    faqs: [],
  },
  {
    slug: "coimbatore-to-trichy-taxi",
    from: "Coimbatore",
    fromSlug: "coimbatore",
    to: "Trichy",
    toSlug: "trichy",
    distanceKm: 200,
    travelTime: "4–5 hours",
    description: "Book Coimbatore to Trichy cab service for temple visits and intercity travel.",
    highlights: ["Direct NH route", "Airport connection available", "Round trip options"],
    faqs: [],
  },
  {
    slug: "coimbatore-to-kodaikanal-taxi",
    from: "Coimbatore",
    fromSlug: "coimbatore",
    to: "Kodaikanal",
    toSlug: "kodaikanal",
    distanceKm: 180,
    travelTime: "5–6 hours",
    description: "Coimbatore to Kodaikanal outstation taxi for hill station holidays.",
    highlights: ["Hill route specialists", "Family packages available", "Flexible itinerary"],
    faqs: [],
  },
  {
    slug: "coimbatore-to-mysore-taxi",
    from: "Coimbatore",
    fromSlug: "coimbatore",
    to: "Mysore",
    toSlug: "mysore",
    distanceKm: 210,
    travelTime: "5–6 hours",
    description: "Coimbatore to Mysore one way taxi for palace visits and Karnataka tours.",
    highlights: ["Cross-state travel experts", "Permit handled", "Comfortable long-distance vehicles"],
    faqs: [],
  },
  {
    slug: "chennai-to-coimbatore-taxi",
    from: "Chennai",
    fromSlug: "chennai",
    to: "Coimbatore",
    toSlug: "coimbatore",
    distanceKm: 510,
    travelTime: "7–8 hours",
    description: "Chennai to Coimbatore one way drop taxi with Lakshmi Cab Service 24/7.",
    highlights: ["Chennai city pickup", "Coimbatore doorstep drop", "No hidden charges"],
    faqs: [],
  },
  {
    slug: "bangalore-to-coimbatore-taxi",
    from: "Bangalore",
    fromSlug: "bangalore",
    to: "Coimbatore",
    toSlug: "coimbatore",
    distanceKm: 365,
    travelTime: "7–8 hours",
    description: "Bangalore to Coimbatore cab service with transparent fare and 24/7 booking.",
    highlights: ["Bangalore pickup anywhere", "Highway experienced drivers", "Multiple vehicle types"],
    faqs: [],
  },
  {
    slug: "coimbatore-to-erode-taxi",
    from: "Coimbatore",
    fromSlug: "coimbatore",
    to: "Erode",
    toSlug: "erode",
    distanceKm: 100,
    travelTime: "2 hours",
    description: "Coimbatore to Erode taxi service for business and personal travel.",
    highlights: ["Short route experts", "Quick booking", "Affordable sedan options"],
    faqs: [],
  },
  {
    slug: "salem-to-chennai-taxi",
    from: "Salem",
    fromSlug: "salem",
    to: "Chennai",
    toSlug: "chennai",
    distanceKm: 340,
    travelTime: "5–6 hours",
    description: "Salem to Chennai one way taxi with Lakshmi Cab Service 24/7.",
    highlights: ["NH44 route", "Business travel", "Airport drop available"],
    faqs: [],
  },
];

export function getRouteBySlug(slug: string): Route | undefined {
  return routes.find((r) => r.slug === slug);
}

export function getRouteSlugs(): string[] {
  return routes.map((r) => r.slug);
}

export function getRoutesFromCity(citySlug: string): Route[] {
  return routes.filter((r) => r.fromSlug === citySlug);
}

export function getPopularRoutes(limit = 6): Route[] {
  return routes.slice(0, limit);
}
