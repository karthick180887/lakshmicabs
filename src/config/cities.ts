export interface City {
  slug: string;
  name: string;
  state: string;
  description: string;
  intro: string;
  popularRoutes: string[];
  nearbyDestinations: string[];
  faqs: { question: string; answer: string }[];
}

export const cities: City[] = [
  {
    slug: "coimbatore",
    name: "Coimbatore",
    state: "Tamil Nadu",
    description:
      "Book Lakshmi Cab Service 24/7 for reliable taxi and cab service in Coimbatore. One way taxi, drop taxi, airport transfer, and outstation cab booking available 24/7.",
    intro:
      "Coimbatore is our home base. Lakshmi Cab Service 24/7 provides doorstep pickup across Coimbatore city and surrounding areas for one way taxi, drop taxi, round trip, airport transfers, and long-distance outstation travel across Tamil Nadu, Karnataka, Kerala, and Pondicherry.",
    popularRoutes: [
      "coimbatore-to-chennai-taxi",
      "coimbatore-to-bangalore-taxi",
      "coimbatore-to-madurai-taxi",
      "coimbatore-to-ooty-taxi",
      "coimbatore-to-salem-taxi",
      "coimbatore-to-trichy-taxi",
    ],
    nearbyDestinations: ["Ooty", "Kodaikanal", "Palani", "Valparai", "Pollachi", "Tiruppur"],
    faqs: [
      {
        question: "How do I book a taxi in Coimbatore?",
        answer:
          "Call or WhatsApp 9790671409, use our online booking form, or visit our website to check fare and confirm your trip instantly.",
      },
      {
        question: "Do you provide Coimbatore airport taxi?",
        answer:
          "Yes. We offer 24/7 Coimbatore International Airport pickup and drop service with transparent fare and verified drivers.",
      },
      {
        question: "What is the minimum distance for booking?",
        answer:
          "Our intercity taxi service starts from 130 km. For shorter trips within Coimbatore, please call us for special booking support.",
      },
    ],
  },
  {
    slug: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    description:
      "Reliable one way taxi and outstation cab service to and from Chennai. Book Lakshmi Cab Service 24/7 for transparent fare and 24/7 support.",
    intro:
      "Travel to Chennai for business, medical visits, or family trips with Lakshmi Cab Service 24/7. We cover Chennai city pickup and drop with professional drivers and clean vehicles.",
    popularRoutes: [
      "coimbatore-to-chennai-taxi",
      "chennai-to-coimbatore-taxi",
      "salem-to-chennai-taxi",
    ],
    nearbyDestinations: ["Mahabalipuram", "Pondicherry", "Kanchipuram", "Vellore"],
    faqs: [
      {
        question: "How long does Coimbatore to Chennai taxi take?",
        answer: "The journey typically takes 7–8 hours depending on traffic and route via NH544.",
      },
      {
        question: "Is toll included in the fare?",
        answer: "Toll charges are excluded and billed as per actual during the trip.",
      },
    ],
  },
  {
    slug: "bangalore",
    name: "Bangalore",
    state: "Karnataka",
    description:
      "Book one way taxi from Coimbatore to Bangalore with Lakshmi Cab Service 24/7. Transparent pricing, verified drivers, 24/7 booking.",
    intro:
      "Bangalore is one of our most popular routes from Coimbatore. Whether for IT travel, business meetings, or family visits, we provide comfortable cab service with no return fare on one way bookings.",
    popularRoutes: [
      "coimbatore-to-bangalore-taxi",
      "bangalore-to-coimbatore-taxi",
      "salem-to-bangalore-taxi",
    ],
    nearbyDestinations: ["Mysore", "Coorg", "Nandi Hills", "Hosur"],
    faqs: [
      {
        question: "What is the distance from Coimbatore to Bangalore?",
        answer: "Approximately 365 km via NH948, taking around 7–8 hours.",
      },
    ],
  },
  {
    slug: "madurai",
    name: "Madurai",
    state: "Tamil Nadu",
    description: "One way taxi and outstation cab service to Madurai from Coimbatore and across Tamil Nadu.",
    intro:
      "Visit the temple city of Madurai with comfortable cab service from Lakshmi Cab Service 24/7. Doorstep pickup and transparent fare guaranteed.",
    popularRoutes: ["coimbatore-to-madurai-taxi", "madurai-to-coimbatore-taxi"],
    nearbyDestinations: ["Rameswaram", "Kodaikanal", "Theni", "Dindigul"],
    faqs: [
      {
        question: "How far is Coimbatore from Madurai?",
        answer: "Approximately 210 km, taking around 4–5 hours by road.",
      },
    ],
  },
  {
    slug: "ooty",
    name: "Ooty",
    state: "Tamil Nadu",
    description: "Book Coimbatore to Ooty taxi with Lakshmi Cab Service 24/7. Hill station travel made easy.",
    intro:
      "Plan your Ooty getaway with our reliable outstation taxi service. Experienced hill-route drivers and comfortable vehicles for a safe journey.",
    popularRoutes: ["coimbatore-to-ooty-taxi", "ooty-to-coimbatore-taxi"],
    nearbyDestinations: ["Coonoor", "Kotagiri", "Mudumalai", "Mettupalayam"],
    faqs: [
      {
        question: "Do you have experienced drivers for Ooty hill routes?",
        answer: "Yes. Our drivers are experienced with ghat section driving and hill station routes.",
      },
    ],
  },
  {
    slug: "salem",
    name: "Salem",
    state: "Tamil Nadu",
    description: "Taxi service in Salem for one way, drop taxi, and outstation travel across Tamil Nadu.",
    intro:
      "Lakshmi Cab Service 24/7 connects Salem with Coimbatore, Chennai, Bangalore, and other major cities with transparent fare and 24/7 availability.",
    popularRoutes: [
      "coimbatore-to-salem-taxi",
      "salem-to-chennai-taxi",
      "salem-to-bangalore-taxi",
    ],
    nearbyDestinations: ["Yercaud", "Erode", "Namakkal", "Dharmapuri"],
    faqs: [],
  },
  {
    slug: "trichy",
    name: "Trichy",
    state: "Tamil Nadu",
    description: "Cab service in Trichy for airport transfer, one way taxi, and outstation booking.",
    intro:
      "Book reliable taxi service in Trichy for temple visits, airport transfers, and intercity travel with Lakshmi Cab Service 24/7.",
    popularRoutes: ["coimbatore-to-trichy-taxi", "trichy-to-chennai-taxi"],
    nearbyDestinations: ["Thanjavur", "Kumbakonam", "Srirangam", "Pondicherry"],
    faqs: [],
  },
  {
    slug: "erode",
    name: "Erode",
    state: "Tamil Nadu",
    description: "One way taxi and cab service in Erode with Lakshmi Cab Service 24/7.",
    intro:
      "Connect Erode with Coimbatore, Salem, Chennai, and Bangalore through our intercity taxi network.",
    popularRoutes: ["coimbatore-to-erode-taxi", "erode-to-chennai-taxi"],
    nearbyDestinations: ["Tiruppur", "Namakkal", "Sathyamangalam"],
    faqs: [],
  },
  {
    slug: "mysore",
    name: "Mysore",
    state: "Karnataka",
    description: "Coimbatore to Mysore taxi booking with transparent fare and verified drivers.",
    intro:
      "Visit the royal city of Mysore with comfortable outstation cab service from Lakshmi Cab Service 24/7.",
    popularRoutes: ["coimbatore-to-mysore-taxi", "bangalore-to-mysore-taxi"],
    nearbyDestinations: ["Coorg", "Ooty", "Bandipur", "Srirangapatna"],
    faqs: [],
  },
  {
    slug: "kodaikanal",
    name: "Kodaikanal",
    state: "Tamil Nadu",
    description: "Book taxi to Kodaikanal from Coimbatore and Madurai with Lakshmi Cab Service 24/7.",
    intro:
      "Travel to the princess of hill stations with our experienced drivers and well-maintained vehicles.",
    popularRoutes: ["coimbatore-to-kodaikanal-taxi", "madurai-to-kodaikanal-taxi"],
    nearbyDestinations: ["Madurai", "Palani", "Theni", "Munnar"],
    faqs: [],
  },
];

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}

export function getCitySlugs(): string[] {
  return cities.map((c) => c.slug);
}
