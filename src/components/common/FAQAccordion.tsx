import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItemSimple {
  question: string;
  answer: string;
}

export default function FAQAccordion({ items }: { items: FAQItemSimple[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-2.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl border border-[#E6E3DB] bg-white shadow-sm"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
            >
              <span className="text-sm font-medium text-[#202020]">{item.question}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#777777] transition-transform ${
                  isOpen ? 'rotate-180 text-[#B9A477]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-[#E6E3DB] bg-[#F5F5F1]/60 px-4 py-3 text-xs leading-relaxed text-[#777777]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
