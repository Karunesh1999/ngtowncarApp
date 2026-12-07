import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import ScreenHeader, { EmptyState } from "@/components/ScreenHeader";
import VehicleCard from "@/components/VehicleCard";
import { Button } from "@/components/ui/button";
import { VEHICLES } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function Favorites() {
  const { favorites } = useStore();
  const list = VEHICLES.filter((v) => favorites.includes(v.id));
  return (
    <div>
      <ScreenHeader title="Favorites" back={false} />
      <div className="space-y-4 px-5">
        {list.length ? (
          list.map((v) => <VehicleCard key={v.id} v={v} />)
        ) : (
          <EmptyState icon={<Heart className="h-9 w-9" />} title="No favorites yet" text="Tap the heart on a vehicle to save it here." action={<Button asChild><Link to="/">Browse vehicles</Link></Button>} />
        )}
      </div>
    </div>
  );
}
