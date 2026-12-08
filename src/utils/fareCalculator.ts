import { BookingDraft } from '../types';
import { SEATAC_RATES } from '../data/ngtowncar';

export interface FareBreakdown {
  baseFare: number;
  vehicleUpgrade: number;
  nightSurcharge: number;
  total: number;
  matchedZone: string;
}

function parseRateAmount(rateStr: string): number {
  const matches = rateStr.match(/\d+/g);
  if (!matches || matches.length === 0) return 65;
  const nums = matches.map(Number);
  if (nums.length >= 2) {
    return Math.round((nums[0] + nums[1]) / 2);
  }
  return nums[0];
}

function isNightTime(timeStr: string): boolean {
  if (!timeStr) return false;
  const [hStr] = timeStr.split(':');
  const hour = parseInt(hStr, 10);
  if (isNaN(hour)) return false;
  return hour >= 23 || hour < 5;
}

export function calculateEstimatedFare(draft: BookingDraft): FareBreakdown {
  const combinedLocation = `${draft.pickupLocation} ${draft.dropoffLocation}`.toLowerCase();

  const matched = SEATAC_RATES.find((r) => {
    const cityPart = r.city.split('/')[0].split('(')[0].trim().toLowerCase();
    return cityPart.length > 2 && combinedLocation.includes(cityPart);
  });

  const baseFare = matched ? parseRateAmount(matched.townCarRate) : 65;
  const matchedZone = matched ? matched.city : 'Standard Zone';

  const vId = (draft.vehicleId || '').toLowerCase();
  let vehicleUpgrade = 0;
  if (vId.includes('suv')) {
    vehicleUpgrade = 25;
  } else if (vId.includes('van')) {
    vehicleUpgrade = 40;
  } else if (vId.includes('limo')) {
    vehicleUpgrade = 50;
  }

  const nightSurcharge = isNightTime(draft.time) ? 20 : 0;
  const total = baseFare + vehicleUpgrade + nightSurcharge;

  return {
    baseFare,
    vehicleUpgrade,
    nightSurcharge,
    total,
    matchedZone,
  };
}
