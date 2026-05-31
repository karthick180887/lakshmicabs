import { getRouteBySlug } from "@/config/routes";

const cityCoordinates: Record<string, { lat: number; lng: number }> = {
  coimbatore: { lat: 11.0168, lng: 76.9558 },
  chennai: { lat: 13.0827, lng: 80.2707 },
  bangalore: { lat: 12.9716, lng: 77.5946 },
  madurai: { lat: 9.9252, lng: 78.1198 },
  ooty: { lat: 11.4064, lng: 76.6932 },
  salem: { lat: 11.6643, lng: 78.146 },
  trichy: { lat: 10.7905, lng: 78.7047 },
  erode: { lat: 11.341, lng: 77.7172 },
  mysore: { lat: 12.2958, lng: 76.6394 },
  kodaikanal: { lat: 10.2381, lng: 77.4892 },
};

function haversineDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function slugToCityKey(location: string): string | null {
  const normalized = location.toLowerCase().trim();
  for (const key of Object.keys(cityCoordinates)) {
    if (normalized.includes(key)) return key;
  }
  return null;
}

export function estimateDistance(
  pickup: string,
  drop: string
): number | null {
  const fromKey = slugToCityKey(pickup);
  const toKey = slugToCityKey(drop);

  if (fromKey && toKey) {
    for (const route of [
      getRouteBySlug(`${fromKey}-to-${toKey}-taxi`),
      getRouteBySlug(`${toKey}-to-${fromKey}-taxi`),
    ]) {
      if (route) return route.distanceKm;
    }

    const from = cityCoordinates[fromKey];
    const to = cityCoordinates[toKey];
    const straightLine = haversineDistance(from.lat, from.lng, to.lat, to.lng);
    return Math.round(straightLine * 1.3);
  }

  return null;
}

export function validateIndianPhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, "");
  return /^[6-9]\d{9}$/.test(cleaned);
}

export function formatIndianPhone(phone: string): string {
  return phone.replace(/\D/g, "").slice(-10);
}
