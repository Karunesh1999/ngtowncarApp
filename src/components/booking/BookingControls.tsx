import { Minus, Plus, MapPin, Calendar, Clock, Users, Briefcase, Car } from 'lucide-react';
import { BookingDraft } from '../../types';
import { VEHICLES } from '../../data/ngtowncar';
import { calculateEstimatedFare } from '../../utils/fareCalculator';

interface CounterControlProps {
  label: string;
  subtitle?: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (val: number) => void;
}

export function CounterControl({
  label,
  subtitle,
  value,
  min = 0,
  max = 20,
  onChange,
}: CounterControlProps) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-[#E6E3DB] bg-white px-4 py-3">
      <div>
        <p className="text-sm font-semibold text-[#202020]">{label}</p>
        {subtitle && <p className="text-xs text-[#777777]">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E3DB] bg-[#F5F5F1] text-[#202020] transition hover:bg-[#ECEBE5] disabled:opacity-40"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="w-6 text-center text-sm font-semibold text-[#202020]">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E3DB] bg-[#242424] text-white transition hover:bg-[#353535] disabled:opacity-40"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

interface LocationFieldProps {
  label: string;
  value: string;
  placeholder: string;
  onClick: () => void;
}

export function LocationField({ label, value, placeholder, onClick }: LocationFieldProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-2xl border border-[#E6E3DB] bg-white px-4 py-3.5 text-left transition hover:border-[#B9A477]"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ECEBE5] text-[#B9A477]">
        <MapPin className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium uppercase tracking-wider text-[#777777]">{label}</p>
        <p className={`truncate text-sm font-medium ${value ? 'text-[#202020]' : 'text-[#777777]'}`}>
          {value || placeholder}
        </p>
      </div>
    </button>
  );
}

export function BookingSummaryCard({ draft }: { draft: BookingDraft }) {
  const vehicle = VEHICLES.find((v) => v.id === draft.vehicleId) || VEHICLES[0];
  const fare = calculateEstimatedFare(draft);

  return (
    <div className="rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm space-y-3">
      <div className="flex items-center justify-between border-b border-[#E6E3DB] pb-2.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#B9A477]">
          {draft.rideType}
        </span>
        <span className="text-xs text-[#777777]">Summary</span>
      </div>

      <div className="space-y-2 text-xs">
        <div className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B9A477]" />
          <div>
            <p className="text-[#777777]">Pickup</p>
            <p className="font-medium text-[#202020]">{draft.pickupLocation || 'Not selected'}</p>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#242424]" />
          <div>
            <p className="text-[#777777]">Drop-off</p>
            <p className="font-medium text-[#202020]">{draft.dropoffLocation || 'Not selected'}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-[#E6E3DB] pt-2.5 text-xs">
        <div className="flex items-center gap-1.5 text-[#202020]">
          <Calendar className="h-3.5 w-3.5 text-[#B9A477]" />
          <span>{draft.date}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#202020]">
          <Clock className="h-3.5 w-3.5 text-[#B9A477]" />
          <span>{draft.time}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#202020]">
          <Users className="h-3.5 w-3.5 text-[#B9A477]" />
          <span>{draft.passengers} Passengers</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#202020]">
          <Briefcase className="h-3.5 w-3.5 text-[#B9A477]" />
          <span>{draft.luggage} Bags</span>
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-[#E6E3DB] pt-2.5 text-xs">
        <Car className="h-4 w-4 text-[#B9A477]" />
        <span className="font-semibold text-[#202020]">{vehicle.name}</span>
      </div>

      <div className="space-y-1.5 border-t border-[#E6E3DB] pt-2.5 text-xs">
        <div className="flex items-center justify-between text-[#777777]">
          <span>Base Fare ({fare.matchedZone})</span>
          <span>${fare.baseFare}</span>
        </div>
        {fare.vehicleUpgrade > 0 && (
          <div className="flex items-center justify-between text-[#777777]">
            <span>Vehicle Upgrade</span>
            <span>+${fare.vehicleUpgrade}</span>
          </div>
        )}
        {fare.nightSurcharge > 0 && (
          <div className="flex items-center justify-between text-[#777777]">
            <span>Night Surcharge (11 PM–5 AM)</span>
            <span>+${fare.nightSurcharge}</span>
          </div>
        )}
        <div className="flex items-center justify-between pt-1 text-sm font-semibold text-[#202020]">
          <span>Estimated Total</span>
          <span className="text-[#B9A477]">${fare.total}</span>
        </div>
      </div>
    </div>
  );
}
