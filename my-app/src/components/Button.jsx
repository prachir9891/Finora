import React from 'react';
import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-[#006EFF] to-[#004EC4] text-white shadow-[0_10px_25px_-8px_rgba(0,110,255,0.5)] hover:shadow-[0_14px_30px_-8px_rgba(0,110,255,0.65)] hover:-translate-y-0.5 border border-[#2E8BFF]/30',
  amber:
    'bg-gradient-to-r from-[#FF9E1B] to-[#E85D12] text-white shadow-[0_10px_25px_-8px_rgba(244,106,31,0.45)] hover:shadow-[0_14px_30px_-8px_rgba(244,106,31,0.6)] hover:-translate-y-0.5 border border-white/20',
  secondary:
    'bg-white text-[#081B4B] border border-[#081B4B]/12 shadow-sm hover:border-[#006EFF]/35 hover:bg-[#F2F6FC] hover:-translate-y-0.5',
  ghost:
    'bg-transparent text-[#081B4B] hover:bg-[#081B4B]/5 border border-transparent',
  darkOutline:
    'bg-white/10 text-white border border-white/20 hover:bg-white/18 backdrop-blur-md hover:-translate-y-0.5',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs font-semibold rounded-xl gap-1.5',
  md: 'px-5 py-2.5 text-sm font-semibold rounded-xl gap-2',
  lg: 'px-7 py-3.5 text-base font-semibold rounded-2xl gap-2.5',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
