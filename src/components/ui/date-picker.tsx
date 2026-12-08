import { useState } from 'react';
import { format, parseISO, isValid, startOfToday } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from './popover';
import { Calendar } from './calendar';

interface DatePickerProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  showIcon?: boolean;
}

export function DatePicker({
  value,
  onChange,
  placeholder = 'Select date',
  className = '',
  showIcon = true,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);

  const parsedDate = value ? parseISO(value) : undefined;
  const selectedDate = parsedDate && isValid(parsedDate) ? parsedDate : undefined;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={`flex w-full items-center justify-between gap-2 text-left outline-none ${className}`}
        >
          <span className={`truncate ${selectedDate ? 'text-[#202020]' : 'text-[#777777]'}`}>
            {selectedDate ? format(selectedDate, 'MMM d, yyyy') : placeholder}
          </span>
          {showIcon && <CalendarIcon className="h-4 w-4 shrink-0 text-[#777777]" />}
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-2">
        <Calendar
          mode="single"
          selected={selectedDate}
          disabled={{ before: startOfToday() }}
          onSelect={(date) => {
            if (date) {
              onChange(format(date, 'yyyy-MM-dd'));
              setOpen(false);
            }
          }}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  );
}
