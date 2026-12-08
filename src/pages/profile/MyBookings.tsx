import { useNavigate } from 'react-router-dom';
import { Calendar, ExternalLink } from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { useApp } from '../../context/AppContext';
import { COMPANY_INFO, VEHICLES } from '../../data/ngtowncar';
import EmptyState from '../../components/common/EmptyState';
import { GoldButton } from '../../components/common/Buttons';

export default function MyBookings() {
  const navigate = useNavigate();
  const { savedBookings } = useApp();

  return (
    <AppLayout>
      <AppHeader title="My Saved Requests" subtitle="Local Booking Drafts" />

      <div className="space-y-3 p-4">
        {savedBookings.length === 0 ? (
          <EmptyState
            icon={Calendar}
            title="No Saved Requests"
            description="Your local booking summaries will appear here once you start a reservation."
            action={<GoldButton onClick={() => navigate('/book')}>Book a Ride</GoldButton>}
          />
        ) : (
          savedBookings.map((b) => {
            const vehicle = VEHICLES.find((v) => v.id === b.vehicleId);
            return (
              <div
                key={b.id}
                className="rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#B9A477]">{b.id}</span>
                  <span className="rounded-full bg-[#ECEBE5] px-2.5 py-0.5 text-[10px] font-medium text-[#202020]">
                    {b.status}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#202020]">
                  {b.pickupLocation} → {b.dropoffLocation}
                </p>
                <p className="text-xs text-[#777777]">
                  {b.date} at {b.time} • {vehicle?.name}
                </p>
                <a
                  href={COMPANY_INFO.bookingHandoffUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[#242424] hover:text-[#B9A477]"
                >
                  Finalize on ngtowncar.com <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            );
          })
        )}
      </div>
    </AppLayout>
  );
}
