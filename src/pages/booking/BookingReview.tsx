import { useNavigate } from 'react-router-dom';
import { Edit2, Info } from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { useApp } from '../../context/AppContext';
import { BookingSummaryCard } from '../../components/booking/BookingControls';
import { PRICING_CONDITIONS } from '../../data/ngtowncar';
import { GoldButton } from '../../components/common/Buttons';

export default function BookingReview() {
  const navigate = useNavigate();
  const { bookingDraft, addSavedBooking } = useApp();

  const handleProceed = () => {
    const saved = addSavedBooking({
      ...bookingDraft,
      status: 'Handoff Pending',
    });
    navigate('/book/confirmation', { state: { bookingId: saved.id } });
  };

  return (
    <AppLayout>
      <AppHeader title="Review Reservation" subtitle="Step 4 of 4 • Summary & Fare Info" />

      <div className="space-y-4 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#202020]">Trip Details</h2>
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#B9A477]"
          >
            <Edit2 className="h-3.5 w-3.5" /> Edit Trip
          </button>
        </div>

        <BookingSummaryCard draft={bookingDraft} />

        <div className="rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E6E3DB] pb-2">
            <h3 className="text-sm font-semibold text-[#202020]">Passenger</h3>
            <button
              type="button"
              onClick={() => navigate('/book/passenger')}
              className="text-xs font-semibold text-[#B9A477]"
            >
              Edit
            </button>
          </div>
          <div className="mt-2.5 space-y-1 text-xs text-[#202020]">
            <p className="font-medium">{bookingDraft.fullName}</p>
            <p className="text-[#777777]">{bookingDraft.email}</p>
            <p className="text-[#777777]">{bookingDraft.phone}</p>
            {bookingDraft.specialRequests && (
              <p className="mt-1 text-[#777777]">Note: {bookingDraft.specialRequests}</p>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E6E3DB] bg-[#ECEBE5] p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#202020]">
            <Info className="h-3.5 w-3.5 text-[#B9A477]" />
            <span>Fare &amp; Surcharge Notes</span>
          </div>
          <ul className="mt-2 space-y-1 text-[11px] leading-snug text-[#777777]">
            <li>• Rates cover Town Car (up to 3 passengers).</li>
            <li>• SUV &amp; Van upgrades carry additional charges.</li>
            <li>• Excludes 20% gratuity &amp; \$20 night fee (11 PM–5 AM).</li>
          </ul>
        </div>

        <GoldButton onClick={handleProceed}>Continue to Official Booking</GoldButton>
      </div>
    </AppLayout>
  );
}
