import { ArrowUpRight, Heart, Users } from "lucide-react";
import { Link } from "react-router-dom";
import CarArt from "./CarArt";
import { fromPrice } from "@/lib/pricing";
import type { Vehicle } from "@/lib/data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { TypeIcon } from "./TypeIcon";

export default function VehicleCard({
  v,
  className,
  compact = false,
}: {
  v: Vehicle;
  className?: string;
  compact?: boolean;
}) {
  const { favorites, toggleFavorite } = useStore();
  const fav = favorites.includes(v.id);
  return (
    <div
      className={cn(
        "rise relative rounded-[1.75rem] bg-card p-2.5 shadow-soft",
        compact && "w-[calc(50%-6px)] min-w-[156px] shrink-0 rounded-[1.35rem] p-2",
        className
      )}
    >
      <Link to={`/vehicle/${v.id}`} className="block" aria-label={`${v.name} details`}>
        <div
          className={cn(
            "relative flex items-center justify-center overflow-hidden rounded-[1.4rem] bg-secondary",
            compact ? "h-[104px] rounded-[1rem]" : "h-[168px]"
          )}
        >
          {v.image ? (
            <img
              src={v.image}
              alt={v.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <CarArt body={v.body} color={v.color} className="w-[92%] drop-shadow-sm" />
          )}
          <span
            className={cn(
              "absolute flex items-center gap-1 rounded-full bg-card/90 font-medium",
              compact ? "bottom-2 left-2 px-2 py-0.5 text-[10px]" : "bottom-3 left-3 px-2.5 py-1 text-[11px]"
            )}
          >
            <Users className="h-3 w-3" /> {v.passengers}
          </span>
        </div>
      </Link>
      <button
        onClick={() => toggleFavorite(v.id)}
        aria-label={fav ? "Remove from favorites" : "Add to favorites"}
        aria-pressed={fav}
        className={cn(
          "absolute flex items-center justify-center rounded-full bg-card/90 shadow-soft",
          compact ? "right-3.5 top-3.5 h-7 w-7" : "right-5 top-5 h-9 w-9"
        )}
      >
        <Heart className={cn(compact ? "h-3.5 w-3.5" : "h-[17px] w-[17px]", fav && "fill-red-500 text-red-500")} />
      </button>
      <Link
        to={`/vehicle/${v.id}`}
        className={cn("flex items-center", compact ? "gap-2 px-1 pb-0.5 pt-2" : "gap-3 px-2 pb-1 pt-3")}
      >
        {!compact && (
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary">
            <TypeIcon body={v.body} className="h-5 w-5" />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className={cn("truncate text-muted-foreground", compact ? "text-[12px]" : "text-[13px]")}>{v.name}</p>
          <p className={cn("font-semibold leading-tight", compact ? "text-[14px]" : "text-[17px]")}>
            ${fromPrice(v)}
            {!compact && (
              <span className="ml-1 text-[13px] font-normal text-muted-foreground">/ ride from SeaTac</span>
            )}
          </p>
        </div>
        <span
          className={cn(
            "flex shrink-0 items-center justify-center rounded-full bg-primary",
            compact ? "h-8 w-8" : "h-11 w-11"
          )}
        >
          <ArrowUpRight className={compact ? "h-4 w-4" : "h-5 w-5"} />
        </span>
      </Link>
    </div>
  );
}
