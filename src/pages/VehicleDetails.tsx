import { Briefcase, Check, Heart, MessageCircle, Send, Share2, Star, Users, UserCheck } from "lucide-react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import CarArt from "@/components/CarArt";
import { TypeIcon } from "@/components/TypeIcon";
import { Card, RoundButton } from "@/components/ScreenHeader";
import { Button } from "@/components/ui/button";
import { vehicleById } from "@/lib/data";
import { fromPrice } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";

export default function VehicleDetails() {
  const { id } = useParams();
  const v = vehicleById(id);
  const nav = useNavigate();
  const { favorites, toggleFavorite } = useStore();
  if (!v) return <Navigate to="/" replace />;
  const fav = favorites.includes(v.id);

  const share = async () => {
    const data = { title: v.name, text: `${v.name} · NG Town Car`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else await navigator.clipboard.writeText(data.url);
    } catch {
      /* cancelled */
    }
  };

  const specs = [
    { icon: UserCheck, label: "Chauffeur", value: "Included", active: true },
    { icon: Users, label: "Passengers", value: `Up to ${v.passengers}` },
    { icon: Briefcase, label: "Luggage", value: `${v.luggage} bags` },
    { icon: Star, label: "Rating", value: `${v.rating} (${v.rides.toLocaleString()})` },
  ];

  const rows: [string, string][] = [
    ["Gratuity", "20% not included"],
    ["Late-night pickup", "+$20 (11pm to 5am)"],
    ["Meet and greet", "Not included"],
    ["Color", v.colorName],
  ];

  return (
    <div className="relative flex h-full flex-col">
      <div className="no-scrollbar flex-1 overflow-y-auto pb-28">
        <div className="relative bg-gradient-to-b from-white to-background pb-2">
          <header className="flex items-center justify-between px-5 pb-1 pt-[max(1.25rem,env(safe-area-inset-top))]">
            <RoundButton aria-label="Go back" className="bg-secondary shadow-none" onClick={() => nav(-1)}>
              <ChevronLeft className="h-5 w-5" />
            </RoundButton>
            <h1 className="text-[17px] font-semibold">Details</h1>
            <RoundButton aria-label="Share" className="bg-secondary shadow-none" onClick={share}>
              <Share2 className="h-[18px] w-[18px]" />
            </RoundButton>
          </header>
          <div className="flex h-[210px] items-center justify-center px-2">
            <CarArt body={v.body} color={v.color} className="w-[112%] max-w-none translate-x-3 drop-shadow-lg" />
          </div>
        </div>

        <div className="space-y-4 px-5">
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                <TypeIcon body={v.body} className="h-6 w-6" />
              </span>
              <div className="flex-1">
                <h2 className="text-[19px] font-semibold leading-tight">{v.name}</h2>
                <p className="text-[13px] text-muted-foreground">
                  from ${fromPrice(v)} / ride from SeaTac
                </p>
              </div>
              <RoundButton
                className="bg-secondary shadow-none"
                aria-label={fav ? "Remove from favorites" : "Add to favorites"}
                aria-pressed={fav}
                onClick={() => toggleFavorite(v.id)}
              >
                <Heart className={cn("h-[18px] w-[18px]", fav && "fill-red-500 text-red-500")} />
              </RoundButton>
            </div>
            <div className="my-4 h-px bg-border" />
            <div className="grid grid-cols-2 gap-1.5">
              {specs.map(({ icon: Icon, label, value, active }) => (
                <div key={label} className={cn("rounded-2xl p-3.5", active && "bg-secondary")}>
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-5 w-5" />
                    <span className="text-[15px] font-semibold leading-tight">{value}</span>
                  </div>
                  <p className="ml-[30px] mt-1 text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <p className="text-sm leading-relaxed text-muted-foreground">{v.blurb}</p>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              {v.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary"><Check className="h-3 w-3" strokeWidth={3} /></span>
                  {f}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5">
            <div className="flex justify-between text-sm font-semibold">
              <span>SeaTac rates</span>
              <Link to="/rates" className="text-[13px] font-medium underline underline-offset-4">View all rates</Link>
            </div>
            <dl className="mt-3 space-y-2.5">
              {rows.map(([k, val]) => (
                <div key={k} className="flex justify-between text-[13px]">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-medium">{val}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 flex gap-3 bg-gradient-to-t from-background via-background to-transparent px-5 pb-safe pt-8">
        <Button asChild variant="secondary" size="lg" className="flex-1 bg-card shadow-soft">
          <Link to="/messages"><MessageCircle /> Message</Link>
        </Button>
        <Button asChild size="lg" className="flex-1">
          <Link to={`/book?vehicle=${v.id}`}><Send /> Book Now</Link>
        </Button>
      </div>
    </div>
  );
}
