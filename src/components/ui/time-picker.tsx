import { useState } from 'react';
import { Clock } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from './popover';

interface TimePickerProps {
  value: string; // "HH:mm" 24h format
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  showIcon?: boolean;
}

const HOURS_12 = ['12', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'];
const MINUTES = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'];
const PERIODS = ['AM', 'PM'] as const;

function parse24h(value: string) {
  const [hStr, mStr] = (value || '10:00').split(':');
  const h24 = parseInt(hStr, 10);
  const m = parseInt(mStr, 10);
  const period: 'AM' | 'PM' = !isNaN(h24) && h24 >= 12 ? 'PM' : 'AM';
  const h12Num = isNaN(h24) ? 10 : h24 % 12 === 0 ? 12 : h24 % 12;
  const hour12 = String(h12Num).padStart(2, '0');
  const minute = !isNaN(m) ? String(m).padStart(2, '0') : '00';
  return { hour12, minute, period };
}

function to24h(hour12: string, minute: string, period: 'AM' | 'PM') {
  let h = parseInt(hour12, 10);
  if (period === 'AM' && h === 12) h = 0;
  if (period === 'PM' && h !== 12) h += 12;
  return `${String(h).padStart(2, '0')}:${minute}`;
}

export function TimePicker({
  value,
  onChange,
  placeholder = 'Select time',
  className = '',
  showIcon = true,
}: TimePickerProps) {
  const [open, setOpen] = useState(false);
  const { hour12, minute, period } = parse24h(value);

  const displayValue = value ? `${hour12}:${minute} ${period}` : placeholder;

  const updateTime = (nextH: string, nextM: string, nextP: 'AM' | 'PM') => {
    onChange(to24h(nextH, nextM, nextP));
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={`flex w-full items-center justify-between gap-2 text-left outline-none ${className}`}
        >
          <span className={`truncate ${value ? 'text-[#202020]' : 'text-[#777777]'}`}>
            {displayValue}
          </span>
          {showIcon && <Clock className="h-4 w-4 shrink-0 text-[#777777]" />}
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-56 p-2.5">
        <div className="grid grid-cols-3 gap-1.5 text-center">
          <div className="max-h-48 space-y-1 overflow-y-auto pr-0.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {HOURS_12.map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => updateTime(h, minute, period)}
                className={`w-full rounded-lg py-1.5 text-xs font-medium transition ${
                  h === hour12
                    ? 'bg-[#242424] text-[#D6C49A]'
                    : 'text-[#202020] hover:bg-[#F5F5F1]'
                }`}
              >
                {h}
              </button>
            ))}
          </div>
          <div className="max-h-48 space-y-1 overflow-y-auto pr-0.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {MINUTES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => updateTime(hour12, m, period)}
                className={`w-full rounded-lg py-1.5 text-xs font-medium transition ${
                  m === minute
                    ? 'bg-[#242424] text-[#D6C49A]'
                    : 'text-[#202020] hover:bg-[#F5F5F1]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <div className="space-y-1">
            {PERIODS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  updateTime(hour12, minute, p);
                  setOpen(false);
                }}
                className={`w-full rounded-lg py-1.5 text-xs font-medium transition ${
                  p === period
                    ? 'bg-[#242424] text-[#D6C49A]'
                    : 'text-[#202020] hover:bg-[#F5F5F1]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
