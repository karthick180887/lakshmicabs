export interface BookingRequest {
  id: string;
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
  distanceKm?: number;
  fareBreakdown?: Record<string, unknown>;
  notes?: string;
  source: string;
  createdAt: string;
  status: "pending" | "confirmed" | "cancelled";
}

const bookings: BookingRequest[] = [];

export function saveBooking(
  data: Omit<BookingRequest, "id" | "createdAt" | "status">
): BookingRequest {
  const booking: BookingRequest = {
    ...data,
    id: `BK${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: "pending",
  };
  bookings.push(booking);
  return booking;
}

export function getBookings(): BookingRequest[] {
  return [...bookings];
}

export function getBookingById(id: string): BookingRequest | undefined {
  return bookings.find((b) => b.id === id);
}
