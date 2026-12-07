import { Check, Phone } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ScreenHeader";
import { COMPANY, vehicleById } from "@/lib/data";
import { useStore } from "@/lib/store";
import { money } from "@/lib/utils";
import { fmtDate, fmtTime } from "@/lib/format";

export default function BookingConfirmed() {
  const { id } = useParams();
  const { trips } = useStore();
  const trip = trips.find((t) => t.id === id);
  if (!trip) return <Navigate to="/" replace />;
  const v = vehicleById(trip.vehicleId)!;
  return (
    <div className="no-scrollbar flex h-full flex-col overflow-y-auto px-6 pb-safe pt-[max(3rem,env(safe-area-inset-top))]">
      <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-primary shadow-float">
        <Check className="h-11 w-11" strokeWidth={2.5} />
      </div>
      <h1 className="text-center text-[28px] font-semibold">Ride requested</h1>
      <p className="mx-auto mt-1 max-w-[290px] text-center text-sm text-muted-foreground">
        Dispatch will confirm by phone or email. Your reference is <span className="font-semibold text-foreground">{trip.id}</span>.
      </p>

      <Card className="mt-6 space-y-3 p-5 text-sm">
        <Line k="Vehicle" v={v.name} />
        <Line k={trip.direction === "from" ? "From" : "To"} v="Seattle-Tacoma Airport (SeaTac)" />
        <Line k={trip.direction === "from" ? "Drop-off" : "Pickup"} v={`${trip.address}, ${trip.area}`} />
        <Line k="Date" v={fmtDate(trip.date)} />
        <Line k="Time" v={fmtTime(trip.time)} />
        <Line k="Passengers" v={String(trip.passengers)} />
        <div className="h-px bg-border" />
        <div className="flex justify-between text-base font-semibold"><span>Estimated total</span><span>{money(trip.quote.total)}</span></div>
      </Card>

      <div className="mt-auto space-y-3 pt-8">
        <Button asChild size="lg" className="w-full"><Link to={`/trips/${trip.id}`}>View trip</Link></Button>
        <Button asChild variant="outline" size="lg" className="w-full"><a href={COMPANY.phoneHref}><Phone /> Call dispatch</a></Button>
        <Button asChild variant="ghost" className="w-full"><Link to="/">Back to home</Link></Button>
      </div>
    </div>
  );
}

function Line({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted-foreground">{k}</span>
      <span className="text-right font-medium">{v}</span>
    </div>
  );
}
