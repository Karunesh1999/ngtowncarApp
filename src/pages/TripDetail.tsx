import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import CarArt from "@/components/CarArt";
import ScreenHeader, { Card } from "@/components/ScreenHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { COMPANY, vehicleById } from "@/lib/data";
import { fmtDate, fmtTime } from "@/lib/format";
import { useStore } from "@/lib/store";
import { money } from "@/lib/utils";

export default function TripDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { trips, cancelTrip } = useStore();
  const [open, setOpen] = useState(false);
  const t = trips.find((x) => x.id === id);
  if (!t) return <Navigate to="/trips" replace />;
  const v = vehicleById(t.vehicleId)!;
  const airport = "Seattle-Tacoma Airport (SeaTac)";
  const place = `${t.address}, ${t.area}`;
  const stops = t.direction === "from" ? [airport, place] : [place, airport];

  return (
    <div className="no-scrollbar h-full overflow-y-auto pb-10">
      <ScreenHeader title={t.id} right={<Badge variant={t.status === "upcoming" ? "default" : t.status === "completed" ? "success" : "danger"} className="capitalize">{t.status}</Badge>} />
      <div className="space-y-4 px-5">
        <Card className="p-2.5">
          <div className="flex h-[150px] items-center justify-center rounded-[1.4rem] bg-secondary"><CarArt body={v.body} color={v.color} className="w-[78%]" /></div>
          <div className="px-2.5 pb-1.5 pt-3">
            <p className="text-[17px] font-semibold">{v.name}</p>
            <p className="text-[13px] text-muted-foreground">{fmtDate(t.date)} · {fmtTime(t.time)} · {t.passengers} passenger{t.passengers > 1 ? "s" : ""}</p>
          </div>
        </Card>

        <Card className="p-5">
          <ol className="relative space-y-5">
            <span className="absolute bottom-3 left-[7px] top-3 w-px bg-border" aria-hidden />
            {stops.map((s, i) => (
              <li key={s} className="relative flex gap-4">
                <span className={`z-10 mt-1 h-[15px] w-[15px] shrink-0 rounded-full border-[3px] ${i === 0 ? "border-primary bg-card" : "border-foreground bg-card"}`} />
                <div>
                  <p className="text-xs text-muted-foreground">{i === 0 ? "Pickup" : "Drop-off"}</p>
                  <p className="text-sm font-medium">{s}</p>
                </div>
              </li>
            ))}
          </ol>
          {t.flight && <p className="mt-4 rounded-2xl bg-secondary px-4 py-2.5 text-[13px]">Flight <span className="font-semibold">{t.flight}</span> is tracked for delays.</p>}
          {t.notes && <p className="mt-3 text-[13px] text-muted-foreground">Note: {t.notes}</p>}
        </Card>

        <Card className="space-y-2.5 p-5 text-sm">
          <h3 className="mb-1 font-semibold">Payment</h3>
          <R k="Base rate" v={money(t.quote.base)} />
          {t.quote.vehicleFee > 0 && <R k="Vehicle surcharge" v={money(t.quote.vehicleFee)} />}
          {t.quote.nightFee > 0 && <R k="Late-night pickup" v={money(t.quote.nightFee)} />}
          <R k="Gratuity (20%)" v={money(t.quote.gratuity)} />
          <div className="h-px bg-border" />
          <div className="flex justify-between text-base font-semibold"><span>Total</span><span>{money(t.quote.total)}</span></div>
        </Card>

        <Card className="p-5 text-sm">
          <p className="font-semibold">Your chauffeur</p>
          <p className="mt-1 text-[13px] text-muted-foreground">{t.status === "upcoming" ? "Chauffeur details are sent about 1 hour before pickup." : "Thanks for riding with NG Town Car."}</p>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Button asChild variant="outline" size="lg"><a href={COMPANY.phoneHref}><Phone /> Call</a></Button>
          <Button asChild variant="outline" size="lg"><Link to="/messages"><MessageCircle /> Message</Link></Button>
        </div>
        {t.status === "upcoming" && <Button variant="secondary" size="lg" className="w-full text-destructive" onClick={() => setOpen(true)}>Cancel trip</Button>}
        {t.status === "completed" && <Button asChild size="lg" className="w-full"><Link to={`/book?vehicle=${t.vehicleId}&area=${encodeURIComponent(t.area)}`}>Book again</Link></Button>}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>Cancel this trip?</DialogTitle>
          <DialogDescription>Please call dispatch if your pickup is within 24 hours so we can confirm any fees.</DialogDescription>
          <div className="mt-6 flex gap-3">
            <DialogClose asChild><Button variant="secondary" className="flex-1">Keep trip</Button></DialogClose>
            <Button variant="destructive" className="flex-1" onClick={() => { cancelTrip(t.id); setOpen(false); nav("/trips", { replace: true }); }}>Cancel trip</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function R({ k, v }: { k: string; v: string }) {
  return <div className="flex justify-between text-muted-foreground"><span>{k}</span><span className="font-medium text-foreground">{v}</span></div>;
}
