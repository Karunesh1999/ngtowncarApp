import { useState } from 'react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import FAQAccordion from '../../components/common/FAQAccordion';
import { FAQS } from '../../data/ngtowncar';

const CATEGORIES = ['All', 'Booking', 'Airport', 'Rates', 'Vehicles', 'Policies'] as const;

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered =
    activeCategory === 'All' ? FAQS : FAQS.filter((f) => f.category === activeCategory);

  return (
    <AppLayout>
      <AppHeader title="FAQs" subtitle="Answers to common questions" />

      <div className="space-y-4 p-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                activeCategory === cat
                  ? 'bg-[#242424] text-[#D6C49A]'
                  : 'border border-[#E6E3DB] bg-white text-[#777777]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <FAQAccordion items={filtered} />
      </div>
    </AppLayout>
  );
}
