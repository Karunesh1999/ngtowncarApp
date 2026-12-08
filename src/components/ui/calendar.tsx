import * as React from 'react';
import { DayPicker } from 'react-day-picker';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

export function Calendar({ className = '', classNames, ...props }: CalendarProps) {
  return (
    <DayPicker
      className={`p-1 ${className}`}
      classNames={{
        months: 'flex flex-col sm:flex-row gap-4',
        month: 'space-y-3',
        month_caption: 'flex justify-center pt-1 relative items-center',
        caption_label: 'text-sm font-semibold text-[#202020]',
        nav: 'flex items-center gap-1',
        button_previous:
          'absolute left-1 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#E6E3DB] bg-white text-[#202020] transition hover:bg-[#F5F5F1]',
        button_next:
          'absolute right-1 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#E6E3DB] bg-white text-[#202020] transition hover:bg-[#F5F5F1]',
        month_grid: 'w-full border-collapse space-y-1',
        weekdays: 'flex',
        weekday: 'w-9 rounded-md text-[11px] font-medium text-[#777777]',
        week: 'flex w-full mt-1',
        day: 'h-9 w-9 text-center text-sm p-0 relative',
        day_button:
          'inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-normal text-[#202020] transition hover:bg-[#F5F5F1] aria-selected:bg-[#242424] aria-selected:text-[#D6C49A] aria-selected:font-semibold',
        today: 'bg-[#ECEBE5] text-[#202020] font-semibold rounded-lg',
        outside: 'text-[#777777]/50 opacity-50',
        disabled: 'text-[#777777]/40 opacity-40 pointer-events-none',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === 'left' ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          ),
      }}
      {...props}
    />
  );
}
