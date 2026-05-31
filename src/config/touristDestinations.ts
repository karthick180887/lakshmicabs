export interface TouristDestination {
  slug: string;
  name: string;
  state: string;
  nearestCity: string;
  nearestCitySlug: string;
  distanceFromNearest: number;
  description: string;
  highlights: string[];
  faqs: { question: string; answer: string }[];
}

export const touristDestinations: TouristDestination[] = [
  {
    slug: "ooty",
    name: "Ooty",
    state: "Tamil Nadu",
    nearestCity: "Coimbatore",
    nearestCitySlug: "coimbatore",
    distanceFromNearest: 86,
    description:
      "Book Ooty taxi from Coimbatore with Lakshmi Cab Service 24/7. Hill station travel with experienced ghat route drivers.",
    highlights: ["Botanical Gardens", "Ooty Lake", "Doddabetta Peak", "Tea Estates"],
    faqs: [],
  },
  {
    slug: "kodaikanal",
    name: "Kodaikanal",
    state: "Tamil Nadu",
    nearestCity: "Coimbatore",
    nearestCitySlug: "coimbatore",
    distanceFromNearest: 180,
    description:
      "Kodaikanal taxi service from Coimbatore and Madurai. Plan your hill station holiday with our outstation cab service.",
    highlights: ["Kodaikanal Lake", "Coaker's Walk", "Pillar Rocks", "Berijam Lake"],
    faqs: [],
  },
  {
    slug: "rameswaram",
    name: "Rameswaram",
    state: "Tamil Nadu",
    nearestCity: "Madurai",
    nearestCitySlug: "madurai",
    distanceFromNearest: 170,
    description:
      "Rameswaram pilgrimage taxi from Coimbatore and Madurai. Comfortable travel for temple visits and family trips.",
    highlights: ["Ramanathaswamy Temple", "Dhanushkodi", "Pamban Bridge", "Agni Theertham"],
    faqs: [],
  },
  {
    slug: "tirupati",
    name: "Tirupati",
    state: "Andhra Pradesh",
    nearestCity: "Coimbatore",
    nearestCitySlug: "coimbatore",
    distanceFromNearest: 480,
    description:
      "Tirupati darshan taxi from Coimbatore. Pilgrimage travel with Lakshmi Cab Service 24/7.",
    highlights: ["Tirumala Temple", "Sri Venkateswara Temple", "Kapila Theertham"],
    faqs: [],
  },
  {
    slug: "coorg",
    name: "Coorg",
    state: "Karnataka",
    nearestCity: "Coimbatore",
    nearestCitySlug: "coimbatore",
    distanceFromNearest: 280,
    description:
      "Coorg tourist taxi from Coimbatore. Explore the Scotland of India with our outstation cab service.",
    highlights: ["Abbey Falls", "Raja's Seat", "Coffee Plantations", "Talakaveri"],
    faqs: [],
  },
];

export function getTouristBySlug(slug: string): TouristDestination | undefined {
  return touristDestinations.find((t) => t.slug === slug);
}

export function getTouristSlugs(): string[] {
  return touristDestinations.map((t) => t.slug);
}
