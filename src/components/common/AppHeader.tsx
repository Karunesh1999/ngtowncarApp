import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import React from 'react';

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  backTo?: string;
  rightAction?: React.ReactNode;
}

export default function AppHeader({
  title,
  subtitle,
  showBack = true,
  backTo,
  rightAction,
}: AppHeaderProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (backTo) {
      navigate(backTo);
    } else {
      navigate(-1);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E6E3DB] bg-[#F5F5F1]/95 px-4 py-3 backdrop-blur-md">
      <div className="flex items-center gap-3 min-w-0">
        {showBack && (
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6E3DB] bg-white text-[#202020] transition hover:bg-[#ECEBE5]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
        )}
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold text-[#202020]">{title}</h1>
          {subtitle && <p className="truncate text-xs text-[#777777]">{subtitle}</p>}
        </div>
      </div>
      {rightAction && <div className="shrink-0 ml-2">{rightAction}</div>}
    </header>
  );
}
