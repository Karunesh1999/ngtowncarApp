import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { ServiceItem } from '../../types';
import { useApp } from '../../context/AppContext';

interface ServiceCardProps {
  service: ServiceItem;
  compact?: boolean;
  variant?: 'default' | 'featured';
}

export default function ServiceCard({
  service,
  compact = false,
  variant = 'default',
}: ServiceCardProps) {
  const { favoriteServiceIds, toggleFavoriteService } = useApp();
  const isFav = favoriteServiceIds.includes(service.id);

  if (variant === 'featured') {
    return (
      <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E6E3DB] bg-white shadow-sm transition hover:shadow-md">
        <div className="relative h-44 w-full overflow-hidden bg-[#ECEBE5]">
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <span className="absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
            Premium
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleFavoriteService(service.id);
            }}
            aria-label={isFav ? `Remove ${service.title} from favorites` : `Save ${service.title} to favorites`}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#202020] shadow-sm backdrop-blur-sm transition hover:bg-white"
          >
            <Heart className={`h-4 w-4 ${isFav ? 'fill-[#B9A477] text-[#B9A477]' : 'text-[#B9A477]'}`} />
          </button>
        </div>
        <div className="flex flex-1 flex-col justify-between p-4">
          <div className="space-y-1.5">
            <h3 className="text-base font-bold leading-snug text-[#202020]">{service.title}</h3>
            {service.shortDescription && (
              <p className="line-clamp-2 text-xs leading-relaxed text-[#666666]">
                {service.shortDescription}
              </p>
            )}
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            <Link
              to="/book"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#242424] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#3a3a3a]"
            >
              Book Now
            </Link>
            <Link
              to={`/services/${service.slug}`}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#B9A477] hover:text-[#242424]"
            >
              Learn More <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E6E3DB] bg-white shadow-sm transition hover:shadow-md">
      <div className={`relative w-full overflow-hidden bg-[#ECEBE5] ${compact ? 'h-28' : 'h-36'}`}>
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleFavoriteService(service.id);
          }}
          aria-label={isFav ? `Remove ${service.title} from favorites` : `Save ${service.title} to favorites`}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#202020] shadow-sm backdrop-blur-sm transition hover:bg-white"
        >
          <Heart className={`h-4 w-4 ${isFav ? 'fill-[#B9A477] text-[#B9A477]' : 'text-[#777777]'}`} />
        </button>
      </div>
      <div className="flex flex-1 flex-col justify-between p-3.5">
        <div>
          <h3 className="text-sm font-semibold text-[#202020] leading-snug">{service.title}</h3>
        </div>
        <div className="mt-3 flex items-center justify-between gap-1.5">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-[#B9A477] hover:text-[#242424]"
          >
            Learn More <ArrowRight className="h-3 w-3 shrink-0" />
          </Link>
          <Link
            to="/book"
            className="shrink-0 rounded-lg bg-[#242424] px-2.5 py-1 text-[11px] font-semibold text-[#D6C49A] transition hover:bg-[#3a3a3a]"
          >
            Book
          </Link>
        </div>
      </div>
    </div>
  );
}
