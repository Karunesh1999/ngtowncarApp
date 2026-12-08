import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, HelpCircle, CheckCircle2 } from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { COMPANY_INFO } from '../../data/ngtowncar';
import { PrimaryButton } from '../../components/common/Buttons';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AppLayout>
      <AppHeader title="Contact & Support" subtitle="24/7 Dispatch & Assistance" />

      <div className="space-y-4 p-4">
        <div className="grid grid-cols-2 gap-3">
          <a
            href={COMPANY_INFO.phoneHref}
            className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-[#242424] bg-[#242424] px-3 py-4 text-center text-white shadow-sm transition-transform active:scale-[0.98]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
              <Phone className="h-4.5 w-4.5 text-[#D6C49A]" />
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-semibold tracking-wide">Call Now</p>
              <p className="text-[11px] text-neutral-300">{COMPANY_INFO.phone}</p>
            </div>
          </a>
          <a
            href={COMPANY_INFO.emailHref}
            className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-[#E6E3DB] bg-white px-3 py-4 text-center text-[#202020] shadow-sm transition-transform active:scale-[0.98]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F5F1]">
              <Mail className="h-4.5 w-4.5 text-[#B9A477]" />
            </div>
            <div className="w-full space-y-0.5">
              <p className="text-xs font-semibold tracking-wide">Email Support</p>
              <p className="truncate text-[11px] text-[#777777]">{COMPANY_INFO.email}</p>
            </div>
          </a>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-[#E6E3DB] bg-white p-4">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B9A477]" />
          <div>
            <p className="text-xs font-semibold text-[#202020]">Company Location</p>
            <p className="text-xs text-[#777777]">{COMPANY_INFO.location}</p>
            <p className="mt-1 text-[11px] text-[#777777]">{COMPANY_INFO.serviceArea}</p>
          </div>
        </div>

        <Link
          to="/faq"
          className="flex items-center justify-between rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <HelpCircle className="h-5 w-5 text-[#B9A477]" />
            <div>
              <p className="text-sm font-semibold text-[#202020]">Frequently Asked Questions</p>
              <p className="text-xs text-[#777777]">Booking, Sea-Tac pickups & policies</p>
            </div>
          </div>
          <span className="text-xs font-semibold text-[#B9A477]">View FAQs</span>
        </Link>

        <div className="rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-[#202020]">Send a Message</h2>
          {submitted ? (
            <div className="mt-4 flex flex-col items-center py-4 text-center">
              <CheckCircle2 className="h-10 w-10 text-[#B9A477]" />
              <p className="mt-2 text-sm font-semibold text-[#202020]">Message Prepared</p>
              <p className="mt-1 text-xs text-[#777777]">
                For immediate dispatch, please call {COMPANY_INFO.phone} or email{' '}
                {COMPANY_INFO.email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="mt-3 text-xs font-semibold text-[#B9A477]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-3 space-y-3">
              {error && <p className="text-xs font-medium text-red-600">{error}</p>}
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
              />
              <textarea
                rows={3}
                placeholder="How can we help?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
              />
              <PrimaryButton type="submit">Send Message</PrimaryButton>
            </form>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
