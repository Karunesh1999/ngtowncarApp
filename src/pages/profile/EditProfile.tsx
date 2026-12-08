import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { useApp } from '../../context/AppContext';
import { PrimaryButton } from '../../components/common/Buttons';

export default function EditProfile() {
  const navigate = useNavigate();
  const { userProfile, updateUserProfile } = useApp();
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [phone, setPhone] = useState(userProfile.phone);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name: name.trim() || 'Guest Traveler', email, phone });
    navigate(-1);
  };

  return (
    <AppLayout>
      <AppHeader title="Edit Profile" subtitle="Personal Details" />
      <form onSubmit={handleSave} className="space-y-4 p-4">
        <div className="space-y-3 rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm">
          <div>
            <label className="mb-1 block text-xs font-medium text-[#777777]">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#777777]">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#777777]">Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
          </div>
        </div>
        <PrimaryButton type="submit">Save Changes</PrimaryButton>
      </form>
    </AppLayout>
  );
}
