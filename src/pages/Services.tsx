import { useMemo, useState } from "react";
import { ArrowUpRight, Baby, Bus, CarFront, LayoutGrid, PartyPopper, Plane, Search, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import ScreenHeader, { EmptyState, RoundButton } from "@/components/ScreenHeader";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SERVICES } from "@/lib/data";
import { cn } from "@/lib/utils";

const SERVICE_CATEGORIES = ["All", "Airport", "SUV", "Events", "Group", "Family"] as const;
const chipIcons = {
  All: LayoutGrid,
  Airport: Plane,
  SUV: CarFront,
  Events: PartyPopper,
  Group: Bus,
  Family: Baby,
};
const SORTS = ["Recommended", "A to Z"] as const;
const FEATURE_FILTERS = ["All", "Flight tracking", "Child seats", "Group-friendly"] as const;

export default function Services() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof SERVICE_CATEGORIES)[number]>("All");
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState<(typeof SORTS)[number]>("Recommended");
  const [feature, setFeature] = useState<(typeof FEATURE_FILTERS)[number]>("All");

  const list = useMemo(() => {
    let l = SERVICES.filter((s) => {
      if (cat === "All") return true;
      if (cat === "Airport") return s.id === "airport" || s.id === "suv-service";
      if (cat === "SUV") return s.id === "suv-service" || s.id === "suv-rental";
      if (cat === "Events") return s.id === "events";
      if (cat === "Group") return s.id === "van" || s.id === "events";
      if (cat === "Family") return s.id === "family";
      return true;
    });
    if (q.trim()) {
      const needle = q.toLowerCase();
      l = l.filter((s) => (s.title + " " + s.short + " " + s.points.join(" ")).toLowerCase().includes(needle));
    }
    if (feature !== "All") {
      const f = feature.toLowerCase();
      l = l.filter((s) => (s.points.join(" ") + " " + s.description).toLowerCase().includes(f));
    }
    if (sort === "A to Z") l = [...l].sort((a, b) => a.title.localeCompare(b.title));
    return l;
  }, [q, cat, sort, feature]);

  return (
    <div className="no-scrollbar h-full overflow-y-auto pb-10">
      <ScreenHeader title="Our services" />

      <div className="flex items-center gap-3 px-5">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search services"
            aria-label="Search services"
            className="h-12 w-full rounded-full bg-card pl-11 pr-4 text-sm shadow-soft placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
        </div>
        <RoundButton className="h-12 w-12" aria-label="Filters" onClick={() => setOpen(true)}>
          <SlidersHorizontal className="h-[18px] w-[18px]" />
        </RoundButton>
      </div>

      <div className="no-scrollbar mt-4 flex gap-2.5 overflow-x-auto px-5 py-1" role="tablist" aria-label="Service categories">
        {SERVICE_CATEGORIES.map((c) => {
          const Icon = chipIcons[c];
          const active = c === cat;
          return (
            <button
              key={c}
              role="tab"
              aria-selected={active}
              onClick={() => setCat(c)}
              className={cn(
                "flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[13px] font-medium shadow-soft transition-colors",
                active ? "bg-primary" : "bg-card"
              )}
            >
              {c !== "All" && (
                <span className={cn("flex h-6 w-6 items-center justify-center rounded-full", active ? "bg-card/60" : "bg-secondary")}>
                  <Icon className="h-3.5 w-3.5" />
                </span>
              )}
              {c}
            </button>
          );
        })}
      </div>

      <ul className="mt-4 space-y-4 px-5">
        {list.length ? (
          list.map((s) => (
            <li key={s.id}>
              <Link
                to={`/services/${s.id}`}
                className="rise block rounded-[1.75rem] bg-card p-2.5 shadow-soft"
              >
                <div className="relative flex h-[168px] items-center justify-center overflow-hidden rounded-[1.4rem] bg-secondary">
                  {s.image ? (
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <s.icon className="h-12 w-12 text-muted-foreground" />
                  )}
                </div>
                <div className="flex items-center gap-3 px-2 pb-1 pt-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-semibold leading-tight">{s.title}</p>
                    <p className="truncate text-[13px] text-muted-foreground">{s.short}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            </li>
          ))
        ) : (
          <EmptyState
            icon={<Search className="h-8 w-8" />}
            title="No services found"
            text="Try a different search or clear your filters."
            action={
              <Button onClick={() => { setQ(""); setCat("All"); setFeature("All"); setSort("Recommended"); }}>
                Clear filters
              </Button>
            }
          />
        )}
      </ul>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>Filter services</DialogTitle>
          <DialogDescription>Sort services or filter by included features.</DialogDescription>
          <p className="mb-2 mt-5 text-sm font-medium">Sort by</p>
          <div className="flex flex-wrap gap-2">
            {SORTS.map((s) => (
              <button key={s} onClick={() => setSort(s)} className={cn("rounded-full px-4 py-2 text-[13px] font-medium", sort === s ? "bg-primary" : "bg-secondary")}>
                {s}
              </button>
            ))}
          </div>
          <p className="mb-2 mt-5 text-sm font-medium">Feature</p>
          <div className="flex flex-wrap gap-2">
            {FEATURE_FILTERS.map((f) => (
              <button key={f} onClick={() => setFeature(f)} className={cn("rounded-full px-4 py-2 text-[13px] font-medium", feature === f ? "bg-primary" : "bg-secondary")}>
                {f}
              </button>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <Button variant="secondary" className="flex-1" onClick={() => { setSort("Recommended"); setFeature("All"); }}>Reset</Button>
            <DialogClose asChild><Button className="flex-1">Show {list.length} services</Button></DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
