import { useMemo, useState } from "react";
import { Info, Plane, Search } from "lucide-react";
import { Link } from "react-router-dom";
import ScreenHeader, { Card } from "@/components/ScreenHeader";
import { EmptyState } from "@/components/ScreenHeader";
import { AREAS, RATE_RULES } from "@/lib/data";
import { cn } from "@/lib/utils";

const CLASSES = [
  { id: "sedan", label: "Sedan", extra: 0, hint: "up to 3" },
  { id: "suv5", label: "SUV 5", extra: 20, hint: "+$20" },
  { id: "suv7", label: "SUV 7", extra: 35, hint: "+$35" },
  { id: "van", label: "Van 11", extra: 90, hint: "+$90" },
] as const;

export default function Rates() {
  const [q, setQ] = useState("");
  const [cls, setCls] = useState<(typeof CLASSES)[number]["id"]>("sedan");
  const [showRules, setShowRules] = useState(false);
  const c = CLASSES.find((x) => x.id === cls)!;

  const list = useMemo(() => AREAS.filter((a) => a.city.toLowerCase().includes(q.toLowerCase())), [q]);
  const priceOf = (a: (typeof AREAS)[number]) => (a.special ? (cls === "sedan" ? a.price : cls === "van" ? a.special.van : a.special.suv) : a.price + c.extra);

  return (
    <div>
      <ScreenHeader title="Rates" back={false} />
      <div className="space-y-4 px-5">
        <Card className="flex items-center gap-3 p-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary"><Plane className="h-5 w-5" /></span>
          <div className="flex-1">
            <p className="text-[15px] font-semibold">From & to SeaTac</p>
            <p className="text-xs text-muted-foreground">Flat rates by destination. 20% gratuity not included.</p>
          </div>
          <button onClick={() => setShowRules(!showRules)} aria-expanded={showRules} aria-label="Rate rules" className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary">
            <Info className="h-[18px] w-[18px]" />
          </button>
        </Card>
        {showRules && (
          <Card className="rise">
            <ul className="space-y-2 text-[13px]">
              {RATE_RULES.map((r) => (
                <li key={r} className="flex gap-2"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{r}</li>
              ))}
            </ul>
          </Card>
        )}

        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a city" aria-label="Search a city" className="h-12 w-full rounded-full bg-card pl-11 pr-4 text-sm shadow-soft placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
        </div>

        <div className="grid grid-cols-4 gap-2" role="tablist" aria-label="Vehicle class">
          {CLASSES.map((x) => (
            <button key={x.id} role="tab" aria-selected={cls === x.id} onClick={() => setCls(x.id)} className={cn("rounded-2xl px-1 py-2.5 text-center shadow-soft transition-colors", cls === x.id ? "bg-primary" : "bg-card")}>
              <span className="block text-[13px] font-semibold">{x.label}</span>
              <span className={cn("block text-[11px]", cls === x.id ? "text-foreground/70" : "text-muted-foreground")}>{x.hint}</span>
            </button>
          ))}
        </div>

        <ul className="space-y-2 pb-2">
          {list.map((a) => (
            <li key={a.city}>
              <Link to={`/book?area=${encodeURIComponent(a.city)}`} className="flex items-center justify-between rounded-full bg-card py-3 pl-5 pr-3 shadow-soft transition-transform active:scale-[.99]">
                <span className="text-sm font-medium">{a.city}</span>
                <span className="rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold">${priceOf(a)}</span>
              </Link>
            </li>
          ))}
        </ul>
        {!list.length && <EmptyState icon={<Search className="h-8 w-8" />} title="No city found" text="Call dispatch for a quote outside our listed areas." />}
        <p className="pb-4 text-center text-xs text-muted-foreground">Showing popular destinations. Rates for other zip codes are on ngtowncar.com/rates.</p>
      </div>
    </div>
  );
}
