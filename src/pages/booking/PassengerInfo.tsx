import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { useApp } from '../../context/AppContext';
import { PrimaryButton } from '../../components/common/Buttons';

export default function PassengerInfo() {
  const navigate = useNavigate();
  const { bookingDraft, updateBookingDraft } = useApp();
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDraft.fullName.trim() || !bookingDraft.email.trim() || !bookingDraft.phone.trim()) {
      setError('Please enter your full name, email, and phone number.');
      return;
    }
    setError('');
    navigate('/book/review');
  };

  return (
    <AppLayout>
      <AppHeader title="Passenger Information" subtitle="Step 3 of 4 • Contact Details" />

      <form onSubmit={handleSubmit} className="space-y-4 p-4">
        <div className="space-y-3 rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm">
          {error && <p className="text-xs font-medium text-red-600">{error}</p>}
          <div>
            <label className="mb-1 block text-xs font-medium text-[#777777]">Full Name *</label>
            <input
              type="text"
              placeholder="John Doe"
              value={bookingDraft.fullName}
              onChange={(e) => updateBookingDraft({ fullName: e.target.value })}
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#777777]">Email Address *</label>
            <input
              type="email"
              placeholder="john@example.com"
              value={bookingDraft.email}
              onChange={(e) => updateBookingDraft({ email: e.target.value })}
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#777777]">Phone Number *</label>
            <input
              type="tel"
              placeholder="(206) 555-0199"
              value={bookingDraft.phone}
              onChange={(e) => updateBookingDraft({ phone: e.target.value })}
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#777777]">
              Special Requests (Optional)
            </label>
            <textarea
              rows={3}
              placeholder="Child seat, meet & greet, extra stop..."
              value={bookingDraft.specialRequests}
              onChange={(e) => updateBookingDraft({ specialRequests: e.target.value })}
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
          </div>
        </div>

        <PrimaryButton type="submit">Review Reservation</PrimaryButton>
      </form>
    </AppLayout>
  );
}
