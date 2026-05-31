import { NextRequest, NextResponse } from "next/server";
import { saveBooking } from "@/lib/bookingStore";
import { validateIndianPhone, formatIndianPhone } from "@/lib/utils";
import { minimumDistanceKm } from "@/config/fareConfig";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      tripType,
      fullName,
      phone,
      pickupDate,
      pickupTime,
      pickupLocation,
      stops = [],
      dropLocation,
      returnDate,
      returnTime,
      vehicleType,
      packageType,
      passengerCount,
      luggageCount,
      distanceKm,
      fareBreakdown,
      notes,
      source = "website",
    } = body;

    if (!fullName?.trim()) {
      return NextResponse.json({ success: false, error: "Full name is required" }, { status: 400 });
    }
    if (!phone || !validateIndianPhone(phone)) {
      return NextResponse.json({ success: false, error: "Valid 10-digit phone required" }, { status: 400 });
    }
    if (!pickupLocation?.trim()) {
      return NextResponse.json({ success: false, error: "Pickup location is required" }, { status: 400 });
    }
    if (!pickupDate) {
      return NextResponse.json({ success: false, error: "Pickup date is required" }, { status: 400 });
    }
    if (tripType !== "hourly" && !dropLocation?.trim()) {
      return NextResponse.json({ success: false, error: "Drop location is required" }, { status: 400 });
    }

    if (
      distanceKm &&
      distanceKm < minimumDistanceKm &&
      ["one-way", "airport", "traveller"].includes(tripType)
    ) {
      return NextResponse.json(
        {
          success: false,
          error: `Minimum distance is ${minimumDistanceKm} km. Please call for special booking.`,
        },
        { status: 400 }
      );
    }

    // TODO: Replace in-memory store with database (MongoDB, PostgreSQL, etc.)
    const booking = saveBooking({
      tripType,
      fullName: fullName.trim(),
      phone: formatIndianPhone(phone),
      pickupDate,
      pickupTime: pickupTime || "",
      pickupLocation: pickupLocation.trim(),
      stops: Array.isArray(stops) ? stops.filter((s: string) => s?.trim()) : [],
      dropLocation: dropLocation?.trim() || "",
      returnDate,
      returnTime,
      vehicleType,
      packageType,
      passengerCount: passengerCount || 1,
      luggageCount: luggageCount || 0,
      distanceKm,
      fareBreakdown,
      notes,
      source,
    });

    return NextResponse.json({ success: true, booking });
  } catch {
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Lakshmi Cab Service 24/7 Booking API",
    method: "POST /api/bookings to submit a booking request",
  });
}
