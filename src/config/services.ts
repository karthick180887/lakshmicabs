export interface Service {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  icon: string;
}

export const services: Service[] = [
  {
    slug: "one-way-taxi",
    name: "One Way Taxi",
    shortDescription: "Pay only for one-way travel. No return fare charges.",
    description:
      "Our one way taxi service lets you travel from Coimbatore to any destination across Tamil Nadu, Karnataka, Kerala, and Pondicherry without paying for the driver's return journey. Transparent per-km pricing with verified drivers.",
    benefits: [
      "No return fare on one way trips",
      "Transparent per km pricing",
      "Doorstep pickup and drop",
      "Multiple vehicle options",
    ],
    icon: "→",
  },
  {
    slug: "drop-taxi",
    name: "Drop Taxi",
    shortDescription: "Point-to-point drop taxi for intercity travel.",
    description:
      "Book a drop taxi from Coimbatore to Chennai, Bangalore, Madurai, Ooty, and 100+ routes. Ideal when you need a one-way ride without worrying about return cab charges.",
    benefits: [
      "Direct point-to-point service",
      "Best rates for long distance",
      "24/7 availability",
      "Instant fare estimate",
    ],
    icon: "📍",
  },
  {
    slug: "outstation-taxi",
    name: "Outstation Taxi",
    shortDescription: "Long-distance cab booking across South India.",
    description:
      "Plan outstation trips from Coimbatore with Lakshmi Cab Service 24/7. Cover Tamil Nadu, Karnataka, Kerala, and Pondicherry with comfortable vehicles and experienced highway drivers.",
    benefits: [
      "South India route experts",
      "Clean AC vehicles",
      "Flexible halt options",
      "Family & group friendly",
    ],
    icon: "🛣️",
  },
  {
    slug: "round-trip-taxi",
    name: "Round Trip Taxi",
    shortDescription: "Return journey included with discounted per km rate.",
    description:
      "Book a round trip taxi when you need the cab to wait or return with you. Enjoy lower per-km rates compared to two separate one way bookings.",
    benefits: [
      "Lower per km rate for round trip",
      "Same driver throughout",
      "Flexible return scheduling",
      "Multi-day trip support",
    ],
    icon: "↔",
  },
  {
    slug: "airport-taxi",
    name: "Airport Taxi",
    shortDescription: "Coimbatore airport pickup and drop, 24/7.",
    description:
      "Reliable Coimbatore International Airport taxi service with flight tracking, punctual pickup, and transparent fare. Also available for Chennai and Bangalore airport transfers.",
    benefits: [
      "24/7 airport service",
      "Flight tracking support",
      "Punctual pickup guarantee",
      "Luggage-friendly vehicles",
    ],
    icon: "✈",
  },
  {
    slug: "traveller",
    name: "Traveller / Tempo Traveller",
    shortDescription: "Group travel with 12-seater tempo traveller.",
    description:
      "Book tempo traveller for group trips, pilgrimage tours, corporate outings, and family vacations. Spacious 12+1 seater with ample luggage space.",
    benefits: [
      "12+1 seater capacity",
      "Ideal for groups & tours",
      "Ample luggage space",
      "Pilgrimage packages available",
    ],
    icon: "🚌",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}

export const additionalServices = [
  {
    name: "Corporate Taxi Booking",
    description: "Reliable cab service for business travel, client visits, and employee transportation.",
    icon: "💼",
    href: "/contact",
  },
  {
    name: "Pilgrimage Taxi",
    description: "Comfortable taxi service for temple visits to Rameswaram, Tirupati, Palani, and more.",
    icon: "🛕",
    href: "/services/outstation-taxi",
  },
  {
    name: "Tourist Destination Taxi",
    description: "Explore Ooty, Kodaikanal, Coorg, and other destinations with our tourist taxi packages.",
    icon: "🏔",
    href: "/tourist-taxi/ooty",
  },
  {
    name: "Call Taxi for Long Distance",
    description: "Prefer booking by phone? Call 9790671409 anytime for instant long-distance cab booking.",
    icon: "📞",
    href: "tel:9790671409",
  },
];
