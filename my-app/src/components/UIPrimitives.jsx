import React, { useState } from 'react';
import { ChevronDown, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Accordion({ items, defaultOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <motion.div
            key={item.q}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className={`rounded-2xl border transition-all duration-200 ${
              isOpen
                ? 'finora-shimmer bg-white border-[#006EFF]/35 shadow-[0_14px_34px_-12px_rgba(0,110,255,0.16)]'
                : 'bg-white/90 border-[#081B4B]/10 hover:border-[#006EFF]/25 hover:-translate-y-0.5 hover:shadow-sm'
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer"
            >
              <span className="font-display text-base sm:text-lg font-semibold text-[#081B4B]">
                {item.q}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isOpen ? 'bg-[#006EFF] text-white' : 'bg-[#F2F6FC] text-[#081B4B]'
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 sm:px-6 text-sm sm:text-base leading-relaxed text-slate-600">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

export function Tabs({ tabs, activeTab, onChange, className = '' }) {
  return (
    <div
      role="tablist"
      className={`inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#F2F6FC] border border-[#081B4B]/8 ${className}`}
    >
      {tabs.map((tab) => {
        const active = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
              active
                ? 'bg-[#081B4B] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#081B4B] hover:bg-white/60'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040E29]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#081B4B]/10">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <h3 className="font-display text-xl font-bold text-[#081B4B]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#081B4B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

export function FeedbackBanner({ type = 'success', title, message }) {
  const isSuccess = type === 'success';
  return (
    <div
      role="status"
      className={`flex items-start gap-3 rounded-2xl p-4 border ${
        isSuccess
          ? 'bg-[#E6F1FF] border-[#006EFF]/25 text-[#081B4B]'
          : 'bg-[#FFF3E0] border-[#E85D12]/30 text-[#7A2E07]'
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 className="h-5 w-5 text-[#006EFF] shrink-0 mt-0.5" />
      ) : (
        <AlertCircle className="h-5 w-5 text-[#E85D12] shrink-0 mt-0.5" />
      )}
      <div>
        {title && <p className="text-sm font-bold">{title}</p>}
        <p className="text-sm opacity-90 mt-0.5">{message}</p>
      </div>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-3xl bg-white border border-slate-200/80 p-6 animate-pulse">
      <div className="h-4 w-24 rounded bg-slate-200 mb-4" />
      <div className="h-6 w-3/4 rounded bg-slate-200 mb-3" />
      <div className="h-4 w-full rounded bg-slate-100 mb-2" />
      <div className="h-4 w-5/6 rounded bg-slate-100" />
    </div>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-3xl border border-dashed border-[#081B4B]/15 bg-white/70 p-10 text-center">
      <p className="font-display text-lg font-bold text-[#081B4B]">{title}</p>
      <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
