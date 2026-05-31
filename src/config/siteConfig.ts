export const siteConfig = {
  brandName: "Lakshmi Cab Service 24/7",
  shortName: "Lakshmi Cab",
  domain: "https://www.lakshmicabservice.com",
  phone: "9790671409",
  whatsapp: "9790671409",
  email: "info@lakshmicabservice.com",
  location: "Coimbatore, Tamil Nadu",
  address: "Coimbatore, Tamil Nadu, India",
  googleMapsLink: "https://maps.google.com/?q=Coimbatore,Tamil+Nadu",
  appDownloadLink: "#",
  serviceArea: [
    "Coimbatore",
    "Tamil Nadu",
    "Karnataka",
    "Kerala",
    "Pondicherry",
    "Bangalore",
    "Chennai",
    "Salem",
    "Madurai",
    "Trichy",
    "Erode",
    "Tiruppur",
    "Ooty",
    "Kodaikanal",
    "Mysore",
    "Mangalore",
    "Namakkal",
    "Karur",
    "Vellore",
    "Tiruvannamalai",
    "Thanjavur",
    "Theni",
    "Kanyakumari",
    "Tirunelveli",
    "Tuticorin",
    "Cuddalore",
    "Dharmapuri",
    "Krishnagiri",
    "Hosur",
    "Coorg",
    "Rameswaram",
    "Tirupati",
  ],
  businessHours: "24/7",
  minimumDistanceKm: 130,
  defaultMetaTitle:
    "Lakshmi Cab Service 24/7 | One Way Taxi & Outstation Cab in Coimbatore",
  defaultMetaDescription:
    "Book Lakshmi Cab Service 24/7 for one way taxi, drop taxi, round trip, airport taxi and outstation cab service from Coimbatore. Call or WhatsApp 9790671409 for quick booking.",
  socialLinks: {
    facebook: "#",
    instagram: "#",
    youtube: "#",
  },
} as const;

export function getPhoneLink(): string {
  return `tel:${siteConfig.phone}`;
}

export function getWhatsAppLink(message?: string): string {
  const base = `https://wa.me/91${siteConfig.whatsapp}`;
  if (message) {
    return `${base}?text=${encodeURIComponent(message)}`;
  }
  return base;
}

export function formatPhoneDisplay(): string {
  return siteConfig.phone.replace(/(\d{5})(\d{5})/, "$1 $2");
}
