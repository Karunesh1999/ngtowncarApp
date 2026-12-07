import { Bus, Car, CarFront } from "lucide-react";
import type { BodyType } from "@/lib/data";

export function TypeIcon({ body, className }: { body: BodyType; className?: string }) {
  if (body === "van") return <Bus className={className} />;
  if (body === "suv") return <CarFront className={className} />;
  return <Car className={className} />;
}
