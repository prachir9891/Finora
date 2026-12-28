import React from 'react';
import { Lock } from 'lucide-react';

export function FinoraLogo({ variant = 'light', className = '' }) {
  if (variant === 'dark') {
    return (
      <div className={`inline-flex items-center gap-3 select-none ${className}`}>
        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0077FF] to-[#0044BB] shadow-lg shadow-[#006EFF]/25 ring-1 ring-white/15">
          <div className="absolute -right-0.5 top-2 h-2 w-6 -rotate-12 rounded-full bg-gradient-to-r from-[#FF9E1B] to-[#F46A1F]" />
          <Lock className="relative z-10 mt-1 h-4 w-4 text-white" strokeWidth={2.4} />
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-display text-xl font-bold tracking-[0.06em] text-white">
            FINOR<span className="text-[#FF9E1B]">A</span>
          </span>
          <span className="mt-0.5 text-[10px] font-medium tracking-[0.14em] text-slate-300 uppercase">
            Smart EMI Security
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/logo/finora-logo.jpg"
        alt="Finora — Smart EMI Security Solution"
        className="h-10 sm:h-11 w-auto object-contain rounded-lg mix-blend-multiply"
      />
    </div>
  );
}
