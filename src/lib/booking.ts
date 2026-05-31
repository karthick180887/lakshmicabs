import { FareResult } from "@/config/fareConfig";
import { siteConfig } from "@/config/siteConfig";

export interface BookingFormData {
  tripType: string;
  fullName: string;
  phone: string;
  pickupDate: string;
  pickupTime: string;
  pickupLocation: string;
  stops: string[];
  dropLocation: string;
  returnDate?: string;
  returnTime?: string;
  vehicleType: string;
  packageType?: string;
  passengerCount: number;
  luggageCount: number;
  notes?: string;
  distanceKm?: number;
  fareBreakdown?: FareResult;
}

export function generateWhatsAppBookingMessage(data: BookingFormData): string {
  const fare = data.fareBreakdown;
  return `New Booking Request - ${siteConfig.brandName}

Trip Type: ${data.tripType}
Customer Name: ${data.fullName}
Phone: ${data.phone}
Pickup Location: ${data.pickupLocation}
Drop Location: ${data.dropLocation}
Pickup Date: ${data.pickupDate}
Pickup Time: ${data.pickupTime}
${data.returnDate ? `Return Date: ${data.returnDate}` : ""}
Vehicle Type: ${data.vehicleType}
Distance: ${data.distanceKm ? `${data.distanceKm} km` : "N/A"}
Approx Fare: ${fare ? `₹${fare.estimatedTotal.toLocaleString("en-IN")}` : "N/A"}
${data.notes ? `Notes: ${data.notes}` : ""}

Please confirm availability and fare.`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
