import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Banknote, Building2, CheckCircle2 } from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { useApp } from '../../context/AppContext';
import { GoldButton } from '../../components/common/Buttons';

const PAYMENT_OPTIONS = [
  {
    id: 'Credit / Debit Card',
    title: 'Credit / Debit Card',
    subtitle: 'Pay securely with Visa, Mastercard, or Amex',
    icon: CreditCard,
  },
  {
    id: 'Pay in Car (Cash / Card)',
    title: 'Pay in Car (Cash / Card)',
    subtitle: 'Pay your chauffeur directly at pickup or drop-off',
    icon: Banknote,
  },
  {
    id: 'Corporate Account',
    title: 'Corporate Account',
    subtitle: 'Bill directly to an approved business account',
    icon: Building2,
  },
];

export default function PaymentMethod() {
  const navigate = useNavigate();
  const { bookingDraft, addSavedBooking } = useApp();
  const [selectedMethod, setSelectedMethod] = useState(PAYMENT_OPTIONS[0].id);

  const handleCompleteBooking = () => {
    const saved = addSavedBooking({
      ...bookingDraft,
      status: 'Saved',
      paymentMethod: selectedMethod,
    });
    navigate('/book/confirmation', { state: { bookingId: saved.id } });
  };

  return (
    <AppLayout>
      <AppHeader title="Payment Mode" subtitle="Select how you'd like to pay" />

      <div className="space-y-4 p-4">
        <div className="space-y-3">
          {PAYMENT_OPTIONS.map((option) => {
            const Icon = option.icon;
            const isSelected = selectedMethod === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedMethod(option.id)}
                className={`flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'border-[#B9A477] bg-[#F5F5F1] shadow-sm'
                    : 'border-[#E6E3DB] bg-white hover:border-[#D6C49A]'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    isSelected ? 'bg-[#242424] text-[#D6C49A]' : 'bg-[#F5F5F1] text-[#B9A477]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#202020]">{option.title}</p>
                  <p className="mt-0.5 text-xs text-[#777777]">{option.subtitle}</p>
                </div>
                {isSelected && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B9A477]" />}
              </button>
            );
          })}
        </div>

        <GoldButton onClick={handleCompleteBooking}>Complete Booking</GoldButton>
      </div>
    </AppLayout>
  );
}
