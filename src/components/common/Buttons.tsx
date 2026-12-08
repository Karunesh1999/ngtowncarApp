import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  fullWidth?: boolean;
}

export function PrimaryButton({ children, fullWidth = true, className = '', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl bg-[#242424] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#353535] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function GoldButton({ children, fullWidth = true, className = '', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl bg-[#B9A477] px-5 py-3.5 text-sm font-semibold text-[#242424] shadow-sm transition hover:bg-[#D6C49A] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, fullWidth = true, className = '', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E6E3DB] bg-white px-5 py-3 text-sm font-medium text-[#202020] transition hover:bg-[#ECEBE5] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      {children}
    </button>
  );
}
