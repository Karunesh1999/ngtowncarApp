import { useLocation, useNavigate } from 'react-router-dom';
import { ExternalLink, Phone, Mail, CheckCircle2 } from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { useApp } from '../../context/AppContext';
import { COMPANY_INFO } from '../../data/ngtowncar';
import { BookingSummaryCard } from '../../components/booking/BookingControls';
import { PrimaryButton, SecondaryButton } from '../../components/common/Buttons';

export default function BookingConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const { bookingDraft, resetBookingDraft } = useApp();
  const bookingId = (location.state as { bookingId?: string } | null)?.bookingId;

  const handleReturnHome = () => {
    resetBookingDraft();
    navigate('/');
  };

  return (
    <AppLayout>
      <AppHeader title="Booking Handoff" subtitle="Complete Your Reservation" showBack={false} />

      <div className="space-y-4 p-4">
        <div className="rounded-2xl border border-[#E6E3DB] bg-white p-5 text-center shadow-sm">
          <CheckCircle2 className="mx-auto h-11 w-11 text-[#B9A477]" />
          <h2 className="mt-3 text-base font-semibold text-[#202020]">
            Reservation Summary Saved
          </h2>
          {bookingId && (
            <p className="mt-1 text-xs font-medium text-[#B9A477]">Draft Ref: {bookingId}</p>
          )}
          <p className="mt-2 text-xs leading-relaxed text-[#777777]">
            Your trip details are saved locally. To finalize your reservation and confirm
            chauffeur dispatch, please complete booking on NG Town Car’s official website or call
            dispatch directly.
          </p>

          <div className="mt-4 space-y-2.5">
            <a
              href={COMPANY_INFO.bookingHandoffUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#B9A477] px-5 py-3.5 text-sm font-semibold text-[#242424] shadow-sm transition hover:bg-[#D6C49A]"
            >
              Complete on ngtowncar.com <ExternalLink className="h-4 w-4" />
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] py-2.5 text-xs font-semibold text-[#202020]"
              >
                <Phone className="h-3.5 w-3.5 text-[#B9A477]" /> Call Dispatch
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] py-2.5 text-xs font-semibold text-[#202020]"
              >
                <Mail className="h-3.5 w-3.5 text-[#B9A477]" /> Email Support
              </a>
            </div>
          </div>
        </div>

        <BookingSummaryCard draft={bookingDraft} />

        <div className="space-y-2">
          <PrimaryButton onClick={handleReturnHome}>Return to Home</PrimaryButton>
          <SecondaryButton onClick={() => navigate('/profile/bookings')}>
            View Saved Requests
          </SecondaryButton>
        </div>
      </div>
    </AppLayout>
  );
}
