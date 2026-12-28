import React from 'react';

export function Card({
  children,
  variant = 'default',
  hover = true,
  className = '',
  ...props
}) {
  const variants = {
    default: 'bg-white border border-[#081B4B]/8 shadow-[0_10px_35px_-15px_rgba(8,27,75,0.08)]',
    ivory: 'bg-[#F2F6FC] border border-[#081B4B]/8',
    glass: 'glass-panel',
    navy: 'bg-gradient-to-br from-[#081B4B] via-[#0A225E] to-[#051236] text-white border border-white/10 shadow-[0_24px_50px_-15px_rgba(4,14,41,0.45)]',
  };

  const hoverEffect = hover
    ? 'transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-16px_rgba(0,110,255,0.16)]'
    : '';

  return (
    <div
      className={`rounded-3xl ${variants[variant] || variants.default} ${hoverEffect} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
