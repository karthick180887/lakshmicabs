"use client";

import { useState } from "react";
import { FareResult, formatCurrency } from "@/config/fareConfig";

interface FareBreakdownProps {
  fare: FareResult;
  pickup: string;
  drop: string;
}

export function FareBreakdown({ fare, pickup, drop }: FareBreakdownProps) {
  const [open, setOpen] = useState(true);

  return (
    <div className="rounded-xl overflow-hidden animate-fade-in border border-brand/20 bg-gradient-to-br from-brand-muted to-emerald-50">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-brand-muted/80 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center text-white shadow-md shadow-brand/30">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-semibold text-brand-dark uppercase tracking-wide">Estimated Fare</p>
            <p className="font-display text-2xl font-bold text-brand-dark">
              {formatCurrency(fare.estimatedTotal)}
            </p>
          </div>
        </div>
        <svg
          className={`w-5 h-5 text-brand transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-2.5 text-sm border-t border-brand/15 pt-3 bg-white/50">
          {[
            ["Trip Type", fare.tripType.replace("-", " ")],
            ["Pickup", pickup],
            ["Drop", drop],
            ...(fare.distanceKm > 0 ? [["Distance", `${fare.distanceKm} km`]] : []),
            ["Vehicle", fare.vehicleName],
            ...(fare.ratePerKm > 0 && fare.tripType !== "hourly" ? [["Rate", `${formatCurrency(fare.ratePerKm)}/km`]] : []),
            ["Base Fare", formatCurrency(fare.baseFare)],
            ...(fare.driverBata > 0 ? [["Driver Bata", formatCurrency(fare.driverBata)]] : []),
            ...(fare.extraStopCharge > 0 ? [["Extra Stops", formatCurrency(fare.extraStopCharge)]] : []),
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <span className="text-muted shrink-0">{label}</span>
              <span className="font-medium text-navy text-right capitalize">{value}</span>
            </div>
          ))}
          <div className="border-t border-brand/15 pt-3 mt-3">
            <p className="text-[10px] font-bold text-muted uppercase tracking-wider mb-2">Excluded (billed as actual)</p>
            {fare.excludedCharges.map((charge, i) => (
              <p key={i} className="text-xs text-muted flex items-start gap-1.5 mb-1">
                <span className="text-gold">•</span> {charge}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
