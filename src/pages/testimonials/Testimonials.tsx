import { useNavigate } from 'react-router-dom';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import TestimonialCard from '../../components/cards/TestimonialCard';
import { TESTIMONIALS } from '../../data/ngtowncar';
import { GoldButton } from '../../components/common/Buttons';

export default function Testimonials() {
  const navigate = useNavigate();

  return (
    <AppLayout>
      <AppHeader title="Testimonials" subtitle="What our clients say" />

      <div className="space-y-4 p-4">
        <div className="rounded-2xl border border-[#E6E3DB] bg-[#242424] p-4 text-white">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D6C49A]">
            Client Satisfaction
          </p>
          <p className="mt-1 text-sm text-neutral-200">
            Trusted by Seattle executives, families, and travelers for over 20 years.
          </p>
        </div>

        <div className="space-y-3">
          {TESTIMONIALS.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>

        <GoldButton onClick={() => navigate('/book')}>Book Your Chauffeur</GoldButton>
      </div>
    </AppLayout>
  );
}
