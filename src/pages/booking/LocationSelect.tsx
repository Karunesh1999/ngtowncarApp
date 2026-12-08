import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Plane } from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { useApp } from '../../context/AppContext';
import { SUGGESTED_LOCATIONS } from '../../data/ngtowncar';
import { PrimaryButton } from '../../components/common/Buttons';

export default function LocationSelect() {
  const [searchParams] = useSearchParams();
  const field = searchParams.get('field') === 'dropoff' ? 'dropoff' : 'pickup';
  const navigate = useNavigate();
  const { bookingDraft, updateBookingDraft } = useApp();

  const initialValue =
    field === 'pickup' ? bookingDraft.pickupLocation : bookingDraft.dropoffLocation;
  const [query, setQuery] = useState(initialValue);

  const filtered = SUGGESTED_LOCATIONS.filter((loc) =>
    loc.label.toLowerCase().includes(query.toLowerCase())
  );

  const selectLocation = (value: string) => {
    if (field === 'pickup') {
      updateBookingDraft({ pickupLocation: value });
    } else {
      updateBookingDraft({ dropoffLocation: value });
    }
    navigate(-1);
  };

  return (
    <AppLayout hideBottomNav>
      <AppHeader
        title={field === 'pickup' ? 'Pickup Location' : 'Drop-off Location'}
        subtitle="Search or enter address"
      />

      <div className="space-y-4 p-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter address, city, or airport..."
            className="w-full rounded-2xl border border-[#E6E3DB] bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#B9A477]"
          />
        </div>

        {query.trim() && (
          <PrimaryButton onClick={() => selectLocation(query.trim())}>
            Use "{query.trim()}"
          </PrimaryButton>
        )}

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#777777]">
            Suggested Locations
          </p>
          <div className="space-y-2">
            {filtered.map((loc) => (
              <button
                key={loc.label}
                type="button"
                onClick={() => selectLocation(loc.label)}
                className="flex w-full items-center gap-3 rounded-2xl border border-[#E6E3DB] bg-white px-4 py-3 text-left transition hover:border-[#B9A477]"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#ECEBE5] text-[#B9A477]">
                  {loc.type === 'Airport' ? (
                    <Plane className="h-4 w-4" />
                  ) : (
                    <MapPin className="h-4 w-4" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-[#202020]">{loc.label}</p>
                  <p className="text-[11px] text-[#777777]">{loc.type}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
