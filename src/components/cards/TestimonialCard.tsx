import { Star } from 'lucide-react';
import { Testimonial } from '../../types';

export default function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <div className="rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          {Array.from({ length: item.rating }).map((_, idx) => (
            <Star key={idx} className="h-3.5 w-3.5 fill-[#B9A477] text-[#B9A477]" />
          ))}
        </div>
        <span className="rounded-full bg-[#ECEBE5] px-2.5 py-0.5 text-[10px] font-medium text-[#777777]">
          {item.service}
        </span>
      </div>
      <p className="mt-2.5 text-xs leading-relaxed text-[#202020]">"{item.text}"</p>
      <div className="mt-3 flex items-center justify-between border-t border-[#E6E3DB] pt-2.5 text-xs">
        <span className="font-semibold text-[#202020]">{item.name}</span>
        <span className="text-[#777777]">{item.location}</span>
      </div>
    </div>
  );
}
