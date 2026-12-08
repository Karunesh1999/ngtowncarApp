import { Link } from 'react-router-dom';
import { Users, Briefcase, Check, Heart } from 'lucide-react';
import { VehicleCategory } from '../../types';
import { useApp } from '../../context/AppContext';

interface VehicleCardProps {
  vehicle: VehicleCategory;
  selected?: boolean;
  onSelect?: (vehicle: VehicleCategory) => void;
}

export default function VehicleCard({ vehicle, selected, onSelect }: VehicleCardProps) {
  const { favoriteVehicleIds, toggleFavoriteVehicle } = useApp();
  const isFav = favoriteVehicleIds.includes(vehicle.id);

  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition ${
        selected ? 'border-[#B9A477] ring-2 ring-[#B9A477]/30' : 'border-[#E6E3DB]'
      }`}
    >
      <div className="relative h-44 w-full bg-[#ECEBE5]">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#242424]/85 px-2.5 py-1 text-[11px] font-medium text-[#D6C49A] backdrop-blur-sm">
          {vehicle.category}
        </span>
        <button
          type="button"
          onClick={() => toggleFavoriteVehicle(vehicle.id)}
          aria-label={isFav ? `Remove ${vehicle.name} from favorites` : `Save ${vehicle.name} to favorites`}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm"
        >
          <Heart className={`h-4 w-4 ${isFav ? 'fill-[#B9A477] text-[#B9A477]' : 'text-[#777777]'}`} />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-[#202020]">{vehicle.name}</h3>
            <p className="mt-1 text-xs text-[#777777] leading-relaxed">{vehicle.description}</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#202020]">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#ECEBE5] px-2.5 py-1 font-medium">
            <Users className="h-3.5 w-3.5 text-[#B9A477]" />
            {vehicle.passengers}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#ECEBE5] px-2.5 py-1 font-medium">
            <Briefcase className="h-3.5 w-3.5 text-[#B9A477]" />
            {vehicle.luggage}
          </span>
        </div>

        <p className="mt-2.5 text-xs font-medium text-[#B9A477]">{vehicle.fareNote}</p>

        <div className="mt-4 flex items-center gap-2">
          {onSelect ? (
            <button
              type="button"
              onClick={() => onSelect(vehicle)}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition ${
                selected
                  ? 'bg-[#B9A477] text-[#242424]'
                  : 'bg-[#242424] text-white hover:bg-[#353535]'
              }`}
            >
              {selected && <Check className="h-3.5 w-3.5" />}
              {selected ? 'Selected' : 'Select Vehicle'}
            </button>
          ) : (
            <Link
              to={`/vehicles/${vehicle.id}`}
              className="flex-1 inline-flex items-center justify-center rounded-xl bg-[#242424] py-2.5 text-xs font-semibold text-white transition hover:bg-[#353535]"
            >
              View Details
            </Link>
          )}
          <Link
            to={`/vehicles/${vehicle.id}`}
            className="rounded-xl border border-[#E6E3DB] px-3 py-2.5 text-xs font-medium text-[#202020] hover:bg-[#ECEBE5]"
          >
            Specs
          </Link>
        </div>
      </div>
    </div>
  );
}
