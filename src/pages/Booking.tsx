import { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, Clock, Minus, MapPin, Plane, Plus } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import CarArt from "@/components/CarArt";
import ScreenHeader, { Card, Section } from "@/components/ScreenHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AREAS, VEHICLES, vehicleById } from "@/lib/data";
import { getQuote, isLateNight } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import { cn, money } from "@/lib/utils";

export default function Booking() {
  const nav = useNavigate();
  const [params] = useSearchParams();
  const { user, addTrip } = useStore();

  const [vehicleId, setVehicleId] = useState(vehicleById(params.get("vehicle"))?.id ?? VEHICLES[0].id);
  const [serviceType, setServiceType] = useState<"airport" | "point-to-point" | "hourly" | "events">(
    (params.get("service") as "airport" | "point-to-point" | "hourly" | "events") || "airport"
  );
  const [direction, setDirection] = useState<"from" | "to">("from");
  const [hours, setHours] = useState(3);
  const [area, setArea] = useState(AREAS.find((a) => a.city === params.get("area"))?.city ?? "");
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [flight, setFlight] = useState("");
  const [notes, setNotes] = useState("");
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const vehicle = vehicleById(vehicleId)!;
  const quote = useMemo(() => getQuote(vehicle, area, passengers, time), [vehicle, area, passengers, time]);
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = rail.current?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (el && rail.current) rail.current.scrollTo({ left: el.offsetLeft - 20, behavior: "smooth" });
  }, [vehicleId]);
  const today = new Date().toISOString().slice(0, 10);

  const pickVehicle = (id: string) => {
    setVehicleId(id);
    const v = vehicleById(id)!;
    setPassengers((p) => Math.min(p, v.passengers));
  };

  const submit = () => {
    const e: Record<string, string> = {};
    if (!area) e.area = "Choose your pickup or drop-off city.";
    if (!address.trim()) e.address = "Enter the street address.";
    if (!date) e.date = "Choose a date.";
    else if (date < today) e.date = "Date can't be in the past.";
    if (!time) e.time = "Choose a time.";
    if (!name.trim()) e.name = "Enter your name.";
    if (phone.replace(/\D/g, "").length < 10) e.phone = "Enter a valid phone number.";
    setErrors(e);
    if (Object.keys(e).length || !quote) return;
    const id = addTrip({ vehicleId, direction, area, address, date, time, passengers, flight, notes, name, phone, quote });
    nav(`/book/confirmed/${id}`, { replace: true });
  };

  const err = (k: string) => (errors[k] ? <p role="alert" className="ml-1 mt-1.5 text-xs text-destructive">{errors[k]}</p> : null);
  const select = "h-12 w-full appearance-none rounded-full bg-card px-5 text-sm shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

  return (
    <div className="relative flex h-full flex-col">
      <ScreenHeader title="Book a ride" />
      <div className="no-scrollbar flex-1 space-y-6 overflow-y-auto pb-40">
        <Section title="Vehicle">
          <div ref={rail} className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-1">
            {VEHICLES.map((v) => (
              <button
                key={v.id}
                onClick={() => pickVehicle(v.id)}
                aria-pressed={v.id === vehicleId}
                className={cn("w-[150px] shrink-0 rounded-3xl bg-card p-2.5 text-left shadow-soft ring-2 transition-all", v.id === vehicleId ? "ring-primary" : "ring-transparent")}
              >
                <div className="flex h-[74px] items-center justify-center overflow-hidden rounded-2xl bg-secondary">
                  {v.image ? (
                    <img
                      src={v.image}
                      alt={v.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <CarArt body={v.body} color={v.color} />
                  )}
                </div>
                <p className="mt-2 truncate px-1 text-[13px] font-semibold">{v.name}</p>
                <p className="px-1 text-xs text-muted-foreground">Up to {v.passengers}</p>
              </button>
            ))}
          </div>
        </Section>

        <Section title="Service type">
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ["airport", "Airport Transfer"],
                ["point-to-point", "Point-to-Point"],
                ["hourly", "Hourly Charter"],
                ["events", "Prom & Events"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setServiceType(id)}
                aria-pressed={serviceType === id}
                className={cn(
                  "flex h-11 items-center justify-center rounded-full px-3 text-[13px] font-medium shadow-soft transition-all",
                  serviceType === id ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </Section>

        <Section title="Trip">
          {serviceType === "airport" && (
            <div className="mb-4 flex rounded-full bg-card p-1.5 shadow-soft" role="group" aria-label="Trip direction">
              {(["from", "to"] as const).map((d) => (
                <button key={d} onClick={() => setDirection(d)} aria-pressed={direction === d} className={cn("flex h-10 flex-1 items-center justify-center gap-2 rounded-full text-[13px] font-medium", direction === d ? "bg-primary" : "text-muted-foreground")}>
                  <Plane className={cn("h-4 w-4", d === "from" ? "rotate-45" : "-rotate-45")} />
                  {d === "from" ? "From SeaTac" : "To SeaTac"}
                </button>
              ))}
            </div>
          )}
          <div className="space-y-4">
            <div>
              <Label htmlFor="area">{direction === "from" ? "Drop-off city" : "Pickup city"}</Label>
              <select id="area" value={area} onChange={(e) => setArea(e.target.value)} className={select}>
                <option value="">Select a city</option>
                {AREAS.map((a) => <option key={a.city} value={a.city}>{a.city}</option>)}
              </select>
              {err("area")}
            </div>
            <div>
              <Label htmlFor="address">Street address</Label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground" />
                <Input id="address" className="pl-11" placeholder="123 Pine St" value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>
              {err("address")}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="date">Date</Label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground" />
                  <Input id="date" type="date" min={today} className="pl-11 pr-3" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                {err("date")}
              </div>
              <div>
                <Label htmlFor="time">Time</Label>
                <div className="relative">
                  <Clock className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground" />
                  <Input id="time" type="time" className="pl-11 pr-3" value={time} onChange={(e) => setTime(e.target.value)} />
                </div>
                {err("time")}
              </div>
            </div>
            {isLateNight(time) && <p className="rounded-2xl bg-primary/25 px-4 py-2.5 text-[13px]">Pickups between 11pm and 5am add a $20 late-night fee.</p>}
            <div className="flex items-center justify-between rounded-full bg-card p-1.5 pl-5 shadow-soft">
              <span className="text-sm">Passengers <span className="text-muted-foreground">(max {vehicle.passengers})</span></span>
              <div className="flex items-center gap-2">
                <Button size="icon" variant="secondary" className="h-9 w-9" aria-label="Fewer passengers" onClick={() => setPassengers(Math.max(1, passengers - 1))}><Minus /></Button>
                <span className="w-6 text-center font-semibold" aria-live="polite">{passengers}</span>
                <Button size="icon" variant="secondary" className="h-9 w-9" aria-label="More passengers" onClick={() => setPassengers(Math.min(vehicle.passengers, passengers + 1))}><Plus /></Button>
              </div>
            </div>
            {(serviceType === "hourly" || serviceType === "events") && (
              <div className="flex items-center justify-between rounded-full bg-card p-1.5 pl-5 shadow-soft">
                <span className="text-sm">Duration <span className="text-muted-foreground">(hours)</span></span>
                <div className="flex items-center gap-2">
                  <Button size="icon" variant="secondary" className="h-9 w-9" aria-label="Fewer hours" onClick={() => setHours(Math.max(2, hours - 1))}><Minus /></Button>
                  <span className="w-6 text-center font-semibold" aria-live="polite">{hours}</span>
                  <Button size="icon" variant="secondary" className="h-9 w-9" aria-label="More hours" onClick={() => setHours(Math.min(12, hours + 1))}><Plus /></Button>
                </div>
              </div>
            )}
            {serviceType === "airport" && direction === "from" && (
              <div>
                <Label htmlFor="flight">Flight number (optional)</Label>
                <div className="relative">
                  <Plane className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground" />
                  <Input id="flight" className="pl-11" placeholder="AS 412" value={flight} onChange={(e) => setFlight(e.target.value)} />
                </div>
              </div>
            )}
          </div>
        </Section>

        <Section title="Your details">
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Full name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              {err("name")}
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
              {err("phone")}
            </div>
            <div>
              <Label htmlFor="notes">Notes for your chauffeur (optional)</Label>
              <Textarea id="notes" placeholder="Child seat, extra stop, gate code…" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>
          </div>
        </Section>

        <Section title="Price summary">
          <Card className="space-y-2.5 p-5 text-sm">
            {quote ? (
              <>
                <Row k="Base rate" v={money(quote.base)} />
                {quote.vehicleFee > 0 && <Row k={vehicle.body === "van" ? "Van (up to 11)" : passengers <= 5 ? "SUV (up to 5)" : "SUV (up to 7)"} v={money(quote.vehicleFee)} />}
                {quote.nightFee > 0 && <Row k="Late-night pickup" v={money(quote.nightFee)} />}
                <Row k="Gratuity (20%)" v={money(quote.gratuity)} />
                <div className="h-px bg-border" />
                <Row k="Estimated total" v={money(quote.total)} bold />
              </>
            ) : (
              <p className="text-muted-foreground">Choose a city to see your price.</p>
            )}
            <p className="pt-1 text-xs text-muted-foreground">Final price is confirmed by dispatch. Meet and greet is not included.</p>
          </Card>
        </Section>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center gap-4 bg-gradient-to-t from-background via-background to-transparent px-5 pb-safe pt-8">
        <div>
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="text-xl font-semibold">{quote ? money(quote.total) : "—"}</p>
        </div>
        <Button size="lg" className="flex-1" onClick={submit}>Confirm booking</Button>
      </div>
    </div>
  );
}

function Row({ k, v, bold }: { k: string; v: string; bold?: boolean }) {
  return (
    <div className={cn("flex justify-between", bold ? "text-base font-semibold" : "text-muted-foreground")}>
      <span>{k}</span>
      <span className={cn(!bold && "font-medium text-foreground")}>{v}</span>
    </div>
  );
}
