import { CalendarCheck, ChevronRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import CarArt from "@/components/CarArt";
import ScreenHeader, { EmptyState } from "@/components/ScreenHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { vehicleById } from "@/lib/data";
import { fmtShortDate, fmtTime } from "@/lib/format";
import { useStore, type Trip } from "@/lib/store";
import { money } from "@/lib/utils";

const statusBadge = { upcoming: "default", completed: "success", cancelled: "danger" } as const;

function TripCard({ t }: { t: Trip }) {
  const v = vehicleById(t.vehicleId)!;
  return (
    <Link to={`/trips/${t.id}`} className="rise block rounded-[1.75rem] bg-card p-2.5 shadow-soft">
      <div className="flex items-center gap-3">
        <div className="flex h-[88px] w-[104px] shrink-0 items-center justify-center rounded-[1.25rem] bg-secondary p-2">
          <CarArt body={v.body} color={v.color} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[15px] font-semibold">{v.name}</p>
            <Badge variant={statusBadge[t.status]} className="capitalize">{t.status}</Badge>
          </div>
          <p className="mt-1 flex items-center gap-1 truncate text-xs text-muted-foreground"><MapPin className="h-3 w-3" />{t.direction === "from" ? "SeaTac → " : ""}{t.area}{t.direction === "to" ? " → SeaTac" : ""}</p>
          <div className="mt-1.5 flex items-center justify-between">
            <p className="text-xs text-muted-foreground">{fmtShortDate(t.date)} · {fmtTime(t.time)}</p>
            <p className="text-[15px] font-semibold">{money(t.quote.total)}</p>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
      </div>
    </Link>
  );
}

export default function Trips() {
  const { trips } = useStore();
  const group = (s: Trip["status"]) => trips.filter((t) => t.status === s);
  const tabs = [
    { v: "upcoming", label: "Upcoming" },
    { v: "completed", label: "Completed" },
    { v: "cancelled", label: "Cancelled" },
  ] as const;
  return (
    <div>
      <ScreenHeader title="My trips" back={false} />
      <div className="px-5">
        <Tabs defaultValue="upcoming">
          <TabsList>{tabs.map((t) => <TabsTrigger key={t.v} value={t.v}>{t.label}</TabsTrigger>)}</TabsList>
          {tabs.map((t) => (
            <TabsContent key={t.v} value={t.v} className="space-y-3">
              {group(t.v).length ? (
                group(t.v).map((x) => <TripCard key={x.id} t={x} />)
              ) : (
                <EmptyState
                  icon={<CalendarCheck className="h-9 w-9" />}
                  title={`No ${t.v} trips`}
                  text={t.v === "upcoming" ? "Book a ride and it will show up here." : "Nothing here yet."}
                  action={t.v === "upcoming" ? <Button asChild><Link to="/book">Book a ride</Link></Button> : undefined}
                />
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
