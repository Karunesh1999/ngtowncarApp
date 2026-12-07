import { Check } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import ScreenHeader, { Card, IconBubble, Section } from "@/components/ScreenHeader";
import { Button } from "@/components/ui/button";
import VehicleCard from "@/components/VehicleCard";
import { SERVICES, vehicleById } from "@/lib/data";

export default function ServiceDetail() {
  const { id } = useParams();
  const s = SERVICES.find((x) => x.id === id);
  if (!s) return <Navigate to="/services" replace />;
  const vs = s.vehicleIds.map((i) => vehicleById(i)!);
  return (
    <div className="relative flex h-full flex-col">
      <div className="no-scrollbar flex-1 space-y-6 overflow-y-auto pb-28">
        <ScreenHeader title="Service" />
        <div className="px-5">
          <Card className="p-5">
            <IconBubble className="mb-4 h-14 w-14"><s.icon className="h-6 w-6" /></IconBubble>
            <h2 className="text-[22px] font-semibold leading-tight">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            <ul className="mt-4 space-y-2.5">
              {s.points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary"><Check className="h-3 w-3" strokeWidth={3} /></span>{p}
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <Section title="Recommended vehicles">
          <div className="space-y-4">{vs.map((v) => <VehicleCard key={v.id} v={v} />)}</div>
        </Section>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-background via-background to-transparent px-5 pb-safe pt-8">
        <Button asChild size="lg" className="w-full"><Link to={`/book?vehicle=${vs[0].id}`}>Book this service</Link></Button>
      </div>
    </div>
  );
}
