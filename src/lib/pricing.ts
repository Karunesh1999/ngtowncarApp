import { AREAS, type Vehicle } from "./data";

export type Quote = {
  base: number;
  vehicleFee: number;
  nightFee: number;
  subtotal: number;
  gratuity: number;
  total: number;
};

export function isLateNight(time: string) {
  if (!time) return false;
  const h = parseInt(time.split(":")[0], 10);
  return h >= 23 || h < 5;
}

export function vehicleFee(v: Vehicle, passengers: number) {
  if (v.body === "sedan") return 0;
  if (v.body === "van") return 90;
  return passengers <= 5 ? 20 : 35;
}

export function getQuote(v: Vehicle, area: string, passengers: number, time: string): Quote | null {
  const a = AREAS.find((x) => x.city === area);
  if (!a) return null;
  let base = a.price;
  let fee = vehicleFee(v, passengers);
  if (a.special) {
    base = v.body === "sedan" ? a.price : v.body === "suv" ? a.special.suv : a.special.van;
    fee = 0;
  }
  const nightFee = isLateNight(time) ? 20 : 0;
  const subtotal = base + fee + nightFee;
  const gratuity = Math.round(subtotal * 0.2 * 100) / 100;
  return { base, vehicleFee: fee, nightFee, subtotal, gratuity, total: subtotal + gratuity };
}

export const fromPrice = (v: Vehicle) => 45 + vehicleFee(v, v.body === "suv" ? 4 : 1);
