import Link from "next/link";
import { vehicleTypes, formatCurrency } from "@/config/fareConfig";
import { getPhoneLink } from "@/config/siteConfig";

interface VehicleTariffCardProps {
  vehicle: (typeof vehicleTypes)[0];
  showBookButton?: boolean;
}

export function VehicleTariffCard({ vehicle, showBookButton = true }: VehicleTariffCardProps) {
  return (
    <div className="card overflow-hidden group">
      <div className="bg-gradient-to-br from-navy to-navy-light p-5 flex items-center gap-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand/10 to-transparent" />
        <span className="text-4xl relative z-10 group-hover:scale-110 transition-transform">{vehicle.icon}</span>
        <div className="relative z-10">
          <h3 className="font-display font-bold text-white">{vehicle.shortName}</h3>
          <p className="text-sm text-gray-300">{vehicle.name}</p>
          <span className="inline-block mt-1 px-2 py-0.5 bg-white/15 rounded text-xs text-emerald-200 font-medium">
            {vehicle.seats} seats
          </span>
        </div>
      </div>
      <div className="p-5 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted">One Way</span>
          <span className="font-display font-bold text-brand text-lg">{formatCurrency(vehicle.oneWayRate)}<span className="text-xs font-normal text-muted">/km</span></span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted">Round Trip</span>
          <span className="font-semibold text-navy">{formatCurrency(vehicle.roundTripRate)}/km</span>
        </div>
        <div className="flex justify-between items-center pb-3 border-b border-gray-100">
          <span className="text-sm text-muted">Driver Bata</span>
          <span className="font-semibold text-navy">{formatCurrency(vehicle.driverBata)}</span>
        </div>
        <p className="text-xs text-muted leading-relaxed">Best for: {vehicle.bestFor}</p>
        {showBookButton && (
          <div className="flex gap-2 pt-2">
            <Link href="/booking" className="flex-1 btn-primary !py-2.5 !text-sm !px-3">
              Book Now
            </Link>
            <a href={getPhoneLink()} className="flex-1 btn-secondary !py-2.5 !text-sm !px-3">
              Call
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
