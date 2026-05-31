export type TripType =
  | "one-way"
  | "round-trip"
  | "hourly"
  | "airport"
  | "traveller";

export interface VehicleType {
  id: string;
  name: string;
  shortName: string;
  seats: string;
  oneWayRate: number;
  roundTripRate: number;
  driverBata: number;
  bestFor: string;
  icon: string;
}

export interface HourlyPackage {
  id: string;
  label: string;
  hours: number;
  km: number;
  price: number;
}

export interface FareInput {
  tripType: TripType;
  distanceKm: number;
  vehicleTypeId: string;
  days?: number;
  stopsCount?: number;
  packageType?: string;
}

export interface FareResult {
  baseFare: number;
  driverBata: number;
  extraStopCharge: number;
  packagePrice: number;
  estimatedTotal: number;
  ratePerKm: number;
  excludedCharges: string[];
  notes: string[];
  distanceKm: number;
  tripType: TripType;
  vehicleName: string;
}

export const minimumDistanceKm = 130;

export const tripTypes: { id: TripType; label: string; description: string }[] = [
  { id: "one-way", label: "One Way Trip", description: "Pay only for one-way travel" },
  { id: "round-trip", label: "Round Trip", description: "Return journey included" },
  { id: "hourly", label: "Hourly Rental", description: "Flexible hourly packages" },
  { id: "airport", label: "Airport Taxi", description: "Airport pickup & drop" },
  { id: "traveller", label: "Traveller", description: "Tempo traveller for groups" },
];

export const vehicleTypes: VehicleType[] = [
  {
    id: "mini",
    name: "Mini / Hatchback",
    shortName: "Mini",
    seats: "3+1",
    oneWayRate: 12,
    roundTripRate: 11,
    driverBata: 300,
    bestFor: "Solo travellers, couples, budget trips",
    icon: "🚗",
  },
  {
    id: "sedan",
    name: "Sedan",
    shortName: "Sedan",
    seats: "4+1",
    oneWayRate: 13,
    roundTripRate: 12,
    driverBata: 300,
    bestFor: "Family trips, business travel",
    icon: "🚙",
  },
  {
    id: "etios",
    name: "Etios / Prime Sedan",
    shortName: "Etios",
    seats: "4+1",
    oneWayRate: 14,
    roundTripRate: 13,
    driverBata: 300,
    bestFor: "Comfortable long-distance travel",
    icon: "🚘",
  },
  {
    id: "suv",
    name: "SUV / Ertiga",
    shortName: "SUV",
    seats: "7+1",
    oneWayRate: 18,
    roundTripRate: 16,
    driverBata: 300,
    bestFor: "Family groups, luggage-heavy trips",
    icon: "🚐",
  },
  {
    id: "innova",
    name: "Innova",
    shortName: "Innova",
    seats: "7+1",
    oneWayRate: 19,
    roundTripRate: 17,
    driverBata: 300,
    bestFor: "Premium family & group travel",
    icon: "🚐",
  },
  {
    id: "crysta",
    name: "Innova Crysta",
    shortName: "Crysta",
    seats: "6+1",
    oneWayRate: 25,
    roundTripRate: 20,
    driverBata: 300,
    bestFor: "Executive travel, premium comfort",
    icon: "🚐",
  },
  {
    id: "traveller",
    name: "Tempo Traveller",
    shortName: "Traveller",
    seats: "12+1",
    oneWayRate: 22,
    roundTripRate: 20,
    driverBata: 500,
    bestFor: "Large groups, pilgrimage, tours",
    icon: "🚌",
  },
];

export const hourlyPackages: HourlyPackage[] = [
  { id: "4hr-40km", label: "4 Hours / 40 km", hours: 4, km: 40, price: 1800 },
  { id: "8hr-80km", label: "8 Hours / 80 km", hours: 8, km: 80, price: 3200 },
  { id: "12hr-120km", label: "12 Hours / 120 km", hours: 12, km: 120, price: 4500 },
];

export const extraChargeRules = {
  tollExcluded: true,
  parkingExcluded: true,
  statePermitExcluded: true,
  nightChargeEnabled: false,
  nightChargeAmount: 200,
  nightStartHour: 22,
  nightEndHour: 6,
  waitingChargePerHour: 150,
  extraStopCharge: 200,
  gstEnabled: false,
  gstPercent: 5,
  noSurgePricing: true,
};

export const excludedChargesList = [
  "Toll charges (as per actual)",
  "Parking charges (as per actual)",
  "State permit / tax where applicable",
  "Interstate charges if applicable",
];

export function getVehicleById(id: string): VehicleType | undefined {
  return vehicleTypes.find((v) => v.id === id);
}

export function calculateFare(input: FareInput): FareResult {
  const vehicle = getVehicleById(input.vehicleTypeId);
  if (!vehicle) {
    throw new Error(`Unknown vehicle type: ${input.vehicleTypeId}`);
  }

  const stopsCount = input.stopsCount ?? 0;
  const extraStopCharge = stopsCount * extraChargeRules.extraStopCharge;
  const excludedCharges = [...excludedChargesList];
  const notes: string[] = [
    "Fare is approximate and may vary based on actual route",
    "No surge pricing — transparent rates always",
  ];

  let baseFare = 0;
  let driverBata = vehicle.driverBata;
  let packagePrice = 0;
  let ratePerKm = vehicle.oneWayRate;
  const distanceKm = input.distanceKm;

  switch (input.tripType) {
    case "one-way":
    case "airport":
    case "traveller": {
      ratePerKm = vehicle.oneWayRate;
      baseFare = distanceKm * vehicle.oneWayRate;
      break;
    }
    case "round-trip": {
      ratePerKm = vehicle.roundTripRate;
      const roundTripDistance = distanceKm * 2;
      baseFare = roundTripDistance * vehicle.roundTripRate;
      const days = input.days ?? 1;
      driverBata = vehicle.driverBata * days;
      break;
    }
    case "hourly": {
      const pkg = hourlyPackages.find((p) => p.id === input.packageType);
      if (pkg) {
        packagePrice = pkg.price;
        baseFare = pkg.price;
        driverBata = 0;
        notes.push(`Package: ${pkg.label}`);
      } else {
        baseFare = hourlyPackages[0].price;
        packagePrice = hourlyPackages[0].price;
        driverBata = 0;
      }
      break;
    }
  }

  const estimatedTotal = baseFare + driverBata + extraStopCharge + packagePrice;

  return {
    baseFare,
    driverBata,
    extraStopCharge,
    packagePrice,
    estimatedTotal,
    ratePerKm,
    excludedCharges,
    notes,
    distanceKm,
    tripType: input.tripType,
    vehicleName: vehicle.name,
  };
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
