import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, Plane } from 'lucide-react';
import { DatePicker } from '../../components/ui/date-picker';
import { TimePicker } from '../../components/ui/time-picker';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { useApp } from '../../context/AppContext';
import { RIDE_CATEGORIES } from '../../data/ngtowncar';
import { CounterControl, LocationField } from '../../components/booking/BookingControls';
import { PrimaryButton } from '../../components/common/Buttons';

export default function BookRide() {
  const navigate = useNavigate();
  const { bookingDraft, updateBookingDraft } = useApp();
  const [error, setError] = useState('');

  const isAirport =
    bookingDraft.rideType === 'Airport Arrival' ||
    bookingDraft.rideType === 'Airport Departure';

  const handleContinue = () => {
    if (!bookingDraft.pickupLocation.trim() || !bookingDraft.dropoffLocation.trim()) {
      setError('Please select both pickup and drop-off locations.');
      return;
    }
    setError('');
    navigate('/book/vehicle');
  };

  return (
    <AppLayout>
      <AppHeader title="Book Your Ride" subtitle="Step 1 of 4 • Trip Details" backTo="/" />

      <div className="space-y-4 p-4">
        {/* Ride Type */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#777777]">
            Ride Type
          </p>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {RIDE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => updateBookingDraft({ rideType: cat })}
                className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition ${
                  bookingDraft.rideType === cat
                    ? 'bg-[#242424] text-[#D6C49A]'
                    : 'border border-[#E6E3DB] bg-white text-[#202020]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Locations */}
        <div className="space-y-2.5">
          <LocationField
            label="Pickup Location"
            value={bookingDraft.pickupLocation}
            placeholder="Select pickup address or airport"
            onClick={() => navigate('/book/location?field=pickup')}
          />
          <LocationField
            label="Drop-off Location"
            value={bookingDraft.dropoffLocation}
            placeholder="Select destination address or airport"
            onClick={() => navigate('/book/location?field=dropoff')}
          />
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-[#E6E3DB] bg-white px-3.5 py-2.5">
            <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#777777]">
              <Calendar className="h-3.5 w-3.5 text-[#B9A477]" /> Date
            </span>
            <DatePicker
              value={bookingDraft.date}
              onChange={(date) => updateBookingDraft({ date })}
              showIcon={false}
              className="mt-1 bg-transparent text-sm font-medium text-[#202020]"
            />
          </div>
          <div className="flex flex-col rounded-2xl border border-[#E6E3DB] bg-white px-3.5 py-2.5">
            <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#777777]">
              <Clock className="h-3.5 w-3.5 text-[#B9A477]" /> Time
            </span>
            <TimePicker
              value={bookingDraft.time}
              onChange={(time) => updateBookingDraft({ time })}
              showIcon={false}
              className="mt-1 bg-transparent text-sm font-medium text-[#202020]"
            />
          </div>
        </div>

        {/* Counters */}
        <div className="space-y-2.5">
          <CounterControl
            label="Passengers"
            subtitle="Standard Town Car fits up to 3"
            value={bookingDraft.passengers}
            min={1}
            max={14}
            onChange={(val) => updateBookingDraft({ passengers: val })}
          />
          <CounterControl
            label="Luggage"
            subtitle="Standard suitcases"
            value={bookingDraft.luggage}
            min={0}
            max={20}
            onChange={(val) => updateBookingDraft({ luggage: val })}
          />
        </div>

        {/* Flight Info */}
        {isAirport && (
          <div className="rounded-2xl border border-[#E6E3DB] bg-white p-3.5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#202020]">
              <Plane className="h-4 w-4 text-[#B9A477]" />
              <span>Flight Information (Optional)</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Airline (e.g. Delta)"
                value={bookingDraft.airline}
                onChange={(e) => updateBookingDraft({ airline: e.target.value })}
                className="rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3 py-2 text-xs outline-none focus:border-[#B9A477]"
              />
              <input
                type="text"
                placeholder="Flight # (e.g. DL123)"
                value={bookingDraft.flightNumber}
                onChange={(e) => updateBookingDraft({ flightNumber: e.target.value })}
                className="rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3 py-2 text-xs outline-none focus:border-[#B9A477]"
              />
            </div>
          </div>
        )}

        {error && <p className="text-xs font-medium text-red-600">{error}</p>}

        <PrimaryButton onClick={handleContinue}>Select Vehicle</PrimaryButton>
      </div>
    </AppLayout>
  );
}
