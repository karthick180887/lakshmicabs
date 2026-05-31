"use client";

import { useState, useCallback } from "react";
import {
  tripTypes,
  vehicleTypes,
  hourlyPackages,
  calculateFare,
  minimumDistanceKm,
  TripType,
  FareResult,
} from "@/config/fareConfig";
import { siteConfig, getPhoneLink, getWhatsAppLink } from "@/config/siteConfig";
import { estimateDistance, validateIndianPhone, formatIndianPhone } from "@/lib/utils";
import { generateWhatsAppBookingMessage, BookingFormData } from "@/lib/booking";
import { FareBreakdown } from "./FareBreakdown";

interface BookingFormProps {
  defaultPickup?: string;
  defaultDrop?: string;
  defaultTripType?: TripType;
  compact?: boolean;
}

const TRIP_ICONS: Record<TripType, string> = {
  "one-way": "→",
  "round-trip": "↔",
  hourly: "🕐",
  airport: "✈",
  traveller: "🚌",
};

const STEPS = ["Trip", "Details", "Vehicle", "Fare", "Done"];

export function BookingForm({
  defaultPickup = "",
  defaultDrop = "",
  defaultTripType = "one-way",
  compact = false,
}: BookingFormProps) {
  const [step, setStep] = useState(0);
  const [tripType, setTripType] = useState<TripType>(defaultTripType);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [pickupLocation, setPickupLocation] = useState(defaultPickup);
  const [dropLocation, setDropLocation] = useState(defaultDrop);
  const [stops, setStops] = useState<string[]>([]);
  const [returnDate, setReturnDate] = useState("");
  const [returnTime, setReturnTime] = useState("");
  const [vehicleTypeId, setVehicleTypeId] = useState("sedan");
  const [packageType, setPackageType] = useState(hourlyPackages[0].id);
  const [passengerCount, setPassengerCount] = useState(2);
  const [luggageCount, setLuggageCount] = useState(1);
  const [notes, setNotes] = useState("");
  const [distanceKm, setDistanceKm] = useState<number | null>(null);
  const [fare, setFare] = useState<FareResult | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [minDistanceWarning, setMinDistanceWarning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const handleGetFare = useCallback(() => {
    const newErrors: Record<string, string> = {};
    if (!pickupLocation.trim()) newErrors.pickup = "Pickup location is required";
    if (!dropLocation.trim() && tripType !== "hourly")
      newErrors.drop = "Drop location is required";
    if (!pickupDate) newErrors.date = "Pickup date is required";
    if (!phone) newErrors.phone = "Phone number is required";
    else if (!validateIndianPhone(phone))
      newErrors.phone = "Enter valid 10-digit Indian mobile number";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    let dist = distanceKm;
    if (tripType !== "hourly") {
      dist = estimateDistance(pickupLocation, dropLocation);
      setDistanceKm(dist);

      if (
        dist !== null &&
        dist < minimumDistanceKm &&
        ["one-way", "airport", "traveller"].includes(tripType)
      ) {
        setMinDistanceWarning(true);
        setFare(null);
        setStep(3);
        return;
      }
      setMinDistanceWarning(false);
    }

    const fareResult = calculateFare({
      tripType,
      distanceKm: dist ?? 150,
      vehicleTypeId: tripType === "traveller" ? "traveller" : vehicleTypeId,
      stopsCount: stops.filter((s) => s.trim()).length,
      packageType: tripType === "hourly" ? packageType : undefined,
    });

    setFare(fareResult);
    setStep(3);
  }, [
    pickupLocation,
    dropLocation,
    pickupDate,
    phone,
    tripType,
    distanceKm,
    vehicleTypeId,
    stops,
    packageType,
  ]);

  const handleConfirmBooking = async () => {
    if (!fullName.trim()) {
      setErrors({ name: "Full name is required" });
      return;
    }

    setSubmitting(true);
    const formData: BookingFormData = {
      tripType,
      fullName,
      phone: formatIndianPhone(phone),
      pickupDate,
      pickupTime,
      pickupLocation,
      stops: stops.filter((s) => s.trim()),
      dropLocation,
      returnDate: tripType === "round-trip" ? returnDate : undefined,
      returnTime: tripType === "round-trip" ? returnTime : undefined,
      vehicleType: vehicleTypeId,
      packageType: tripType === "hourly" ? packageType : undefined,
      passengerCount,
      luggageCount,
      notes,
      distanceKm: distanceKm ?? undefined,
      fareBreakdown: fare ?? undefined,
    };

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, source: "website" }),
      });
      const data = await res.json();
      if (data.success) {
        setBookingId(data.booking.id);
        setConfirmed(true);
        setStep(4);
      }
    } catch {
      setErrors({ submit: "Booking failed. Please call us directly." });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsAppMessage = generateWhatsAppBookingMessage({
    tripType,
    fullName: fullName || "Customer",
    phone: formatIndianPhone(phone),
    pickupDate,
    pickupTime,
    pickupLocation,
    stops,
    dropLocation,
    returnDate,
    returnTime,
    vehicleType: vehicleTypeId,
    packageType,
    passengerCount,
    luggageCount,
    notes,
    distanceKm: distanceKm ?? undefined,
    fareBreakdown: fare ?? undefined,
  });

  if (confirmed) {
    return (
      <div className="card-static p-6 md:p-8 text-center animate-fade-in">
        <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg shadow-green-200">
          <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-xl font-bold text-navy mb-2">Booking Request Submitted!</h3>
        <p className="text-muted mb-1">Reference: <strong className="text-brand">{bookingId}</strong></p>
        <p className="text-sm text-muted mb-6">
          Our team will confirm availability and fare shortly.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href={getWhatsAppLink(whatsAppMessage)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            Confirm on WhatsApp
          </a>
          <a href={getPhoneLink()} className="btn-secondary">
            Call {siteConfig.phone}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div id="fare" className={compact ? "bg-white p-4 sm:p-5" : "card-static p-5 md:p-7"}>
      {!compact && (
        <div className="flex items-center justify-between mb-6 overflow-x-auto gap-1 pb-1 scrollbar-hide">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center shrink-0 flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  i <= step ? "bg-brand text-white shadow-md shadow-brand/30" : "bg-gray-100 text-muted"
                }`}>
                  {i < step ? "✓" : i + 1}
                </div>
                <span className={`text-[10px] font-medium hidden sm:block ${i <= step ? "text-brand" : "text-muted"}`}>{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-1 mb-4 rounded ${i < step ? "bg-brand" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-1.5 overflow-x-auto pb-1 mb-4 scrollbar-hide">
        {tripTypes.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => { setTripType(t.id); setFare(null); setStep(0); }}
            className={`shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              tripType === t.id
                ? "bg-brand text-white shadow-md shadow-brand/25"
                : "bg-gray-50 text-gray-600 hover:bg-brand-muted border border-gray-200"
            }`}
          >
            <span>{TRIP_ICONS[t.id]}</span>
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Full Name *</label>
            <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your name" className="input-field" />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Phone Number *</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" className="input-field" />
            {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Pickup Date *</label>
            <input type="date" value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} min={new Date().toISOString().split("T")[0]} className="input-field" />
            {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Pickup Time</label>
            <input type="time" value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} className="input-field" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Pickup Location *</label>
          <input type="text" value={pickupLocation} onChange={(e) => setPickupLocation(e.target.value)} placeholder="e.g. Coimbatore, RS Puram" className="input-field" />
          {errors.pickup && <p className="text-xs text-red-500 mt-1">{errors.pickup}</p>}
        </div>

        {stops.map((stop, i) => (
          <div key={i}>
            <label className="block text-xs font-medium text-gray-600 mb-1">Stop {i + 1}</label>
            <input type="text" value={stop} onChange={(e) => { const n = [...stops]; n[i] = e.target.value; setStops(n); }} className="input-field" />
          </div>
        ))}
        {tripType !== "hourly" && (
          <button type="button" onClick={() => setStops([...stops, ""])} className="text-xs text-brand font-medium hover:underline">
            + Add More Stops
          </button>
        )}

        {tripType !== "hourly" && (
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Drop Location *</label>
            <input type="text" value={dropLocation} onChange={(e) => setDropLocation(e.target.value)} placeholder="e.g. Chennai, Bangalore" className="input-field" />
            {errors.drop && <p className="text-xs text-red-500 mt-1">{errors.drop}</p>}
          </div>
        )}

        {tripType === "round-trip" && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Return Date</label>
              <input type="date" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} min={pickupDate || undefined} className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Return Time</label>
              <input type="time" value={returnTime} onChange={(e) => setReturnTime(e.target.value)} className="input-field" />
            </div>
          </div>
        )}

        {tripType === "hourly" && (
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Package</label>
            <select value={packageType} onChange={(e) => setPackageType(e.target.value)} className="input-field">
              {hourlyPackages.map((p) => (
                <option key={p.id} value={p.id}>{p.label} — ₹{p.price.toLocaleString("en-IN")}</option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Vehicle Type</label>
          <select value={tripType === "traveller" ? "traveller" : vehicleTypeId} onChange={(e) => setVehicleTypeId(e.target.value)} className="input-field">
            {(tripType === "traveller" ? vehicleTypes.filter((v) => v.id === "traveller") : vehicleTypes.filter((v) => v.id !== "traveller")).map((v) => (
              <option key={v.id} value={v.id}>{v.icon} {v.name} ({v.seats}) — ₹{v.oneWayRate}/km</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Passengers</label>
            <input type="number" min={1} max={15} value={passengerCount} onChange={(e) => setPassengerCount(Number(e.target.value))} className="input-field" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Luggage</label>
            <input type="number" min={0} max={10} value={luggageCount} onChange={(e) => setLuggageCount(Number(e.target.value))} className="input-field" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Notes / Special Request</label>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Any special requirements..." className="input-field resize-none" />
        </div>

        {minDistanceWarning && (
          <div className="alert-warning p-4 text-sm">
            Our intercity taxi service starts from {minimumDistanceKm} km. Please call us for special booking support.
            <a href={getPhoneLink()} className="block mt-2 font-semibold text-brand">Call {siteConfig.phone}</a>
          </div>
        )}

        {fare && !minDistanceWarning && (
          <FareBreakdown fare={fare} pickup={pickupLocation} drop={dropLocation} />
        )}

        {errors.submit && <p className="text-sm text-red-500">{errors.submit}</p>}

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button type="button" onClick={handleGetFare} className="flex-1 btn-primary !py-3">
            Get Fare Estimate
          </button>
          {fare && !minDistanceWarning && (
            <button type="button" onClick={handleConfirmBooking} disabled={submitting} className="flex-1 btn-primary !py-3 !from-green-500 !to-green-600 !shadow-green-500/30 disabled:opacity-50">
              {submitting ? "Submitting..." : "Confirm Booking"}
            </button>
          )}
        </div>

        <div className="flex gap-2 pt-1">
          <a href={getPhoneLink()} className="flex-1 py-2.5 text-center text-sm font-semibold border border-gray-200 rounded-[0.625rem] hover:bg-gray-50 transition-colors text-navy">
            Call to Book
          </a>
          <a href={getWhatsAppLink(whatsAppMessage)} target="_blank" rel="noopener noreferrer" className="flex-1 py-2.5 text-center text-sm font-semibold bg-green-50 text-green-700 border border-green-200 rounded-[0.625rem] hover:bg-green-100 transition-colors">
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
