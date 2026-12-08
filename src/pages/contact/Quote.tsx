import React, { useState } from 'react';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { COMPANY_INFO, VEHICLES } from '../../data/ngtowncar';
import { GoldButton } from '../../components/common/Buttons';
import { DatePicker } from '../../components/ui/date-picker';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';

export default function Quote() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [vehicleId, setVehicleId] = useState(VEHICLES[0].id);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !pickup.trim() || !dropoff.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AppLayout>
      <AppHeader title="Get a Quote" subtitle="Custom & Group Rate Request" />

      <div className="p-4">
        {submitted ? (
          <div className="rounded-2xl border border-[#E6E3DB] bg-white p-6 text-center shadow-sm">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#B9A477]" />
            <h2 className="mt-3 text-base font-semibold text-[#202020]">Quote Request Ready</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#777777]">
              Thank you, {name}. To finalize your quote or confirm availability immediately,
              continue to NG Town Car’s official booking portal or call {COMPANY_INFO.phone}.
            </p>
            <div className="mt-5 space-y-2.5">
              <a
                href={COMPANY_INFO.bookingHandoffUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#242424] px-5 py-3.5 text-sm font-semibold text-white"
              >
                Open Official Booking <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="w-full py-2 text-xs font-semibold text-[#B9A477]"
              >
                Edit Quote Details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm">
            {error && <p className="text-xs font-medium text-red-600">{error}</p>}
            <input
              type="text"
              placeholder="Full Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
            <input
              type="email"
              placeholder="Email Address *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
            <input
              type="tel"
              placeholder="Phone Number *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
            <input
              type="text"
              placeholder="Pickup Location *"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
            <input
              type="text"
              placeholder="Drop-off Location *"
              value={dropoff}
              onChange={(e) => setDropoff(e.target.value)}
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
            <DatePicker
              value={date}
              onChange={setDate}
              placeholder="Select travel date"
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm focus:border-[#B9A477]"
            />
            <Select value={vehicleId} onValueChange={setVehicleId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a vehicle" />
              </SelectTrigger>
              <SelectContent>
                {VEHICLES.map((v) => (
                  <SelectItem key={v.id} value={v.id}>
                    {v.name} ({v.passengers})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <textarea
              rows={3}
              placeholder="Additional requirements (flight info, stops, child seats...)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
            <GoldButton type="submit">Request Quote</GoldButton>
          </form>
        )}
      </div>
    </AppLayout>
  );
}
