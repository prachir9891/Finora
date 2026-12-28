import React, { useState } from 'react';
import { ShieldCheck, Lock, Unlock, BellRing, CheckCircle2, ArrowUpRight, Wifi } from 'lucide-react';

const SIM_STATES = [
  {
    id: 'active',
    label: 'On Schedule',
    statusTag: 'CLEARED',
    ledgerLabel: 'Contract #FN-9042 · Active',
    headline: 'Installment #04 Settled',
    subtext: 'Auto-reconciled via UPI · Next due 10 Feb',
    amount: '₹2,650',
    badgeClass: 'bg-[#E8F2FF] text-[#0052CC]',
    cardBg: 'from-[#006EFF] to-[#0044BB]',
    actionText: 'Full Access Active',
  },
  {
    id: 'nudge',
    label: 'Due Reminder',
    statusTag: '24H NOTICE',
    ledgerLabel: 'Nudge Studio · Banner Sent',
    headline: 'Payment Due Tomorrow',
    subtext: 'One-tap UPI link delivered to handset & WhatsApp',
    amount: '₹2,650',
    badgeClass: 'bg-[#FFF3E2] text-[#E65C14]',
    cardBg: 'from-[#FF8F1F] to-[#E65C14]',
    actionText: 'Pay Now in 2 Taps',
  },
  {
    id: 'safeguard',
    label: 'Safeguard',
    statusTag: 'PAUSED',
    ledgerLabel: 'Aegis Engine · Grace Expired',
    headline: 'Access Temporarily Paused',
    subtext: 'Emergency SOS dialing remains open. Clear EMI to unlock.',
    amount: '₹2,650',
    badgeClass: 'bg-[#081B4B] text-[#FFB347]',
    cardBg: 'from-[#081B4B] to-[#112E75]',
    actionText: 'Settle to Unlock (<3s)',
  },
];

export function HeroVisual3D() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [simIndex, setSimIndex] = useState(0);
  const current = SIM_STATES[simIndex];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Math.max(-6, Math.min(6, -yPct * 11)),
      y: Math.max(-7, Math.min(7, xPct * 13)),
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative mx-auto w-full max-w-[540px] py-3 sm:py-6 select-none"
    >
      {/* Interactive Simulator Controls above Device */}
      <div className="mb-5 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-white/90 p-1.5 border border-[#081B4B]/10 shadow-sm">
        <span className="px-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Live Demo:
        </span>
        {SIM_STATES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSimIndex(idx)}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              simIndex === idx
                ? 'bg-[#081B4B] text-white shadow-sm'
                : 'text-slate-600 hover:bg-[#F3F6FB] hover:text-[#081B4B]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* 3D Tilting Composition */}
      <div
        className="relative flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {/* Background Frosted Merchant Console Card */}
        <div className="hidden sm:block absolute -left-4 top-8 w-64 rounded-3xl glass-surface p-4 z-0 animate-float-counter">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#081B4B]">
            <span>PULSE LEDGER</span>
            <span className="font-mono-num text-[#006EFF]">SYNCED</span>
          </div>
          <div className="mt-3 rounded-2xl bg-[#F3F6FB] p-3 border border-[#081B4B]/6">
            <div className="text-[10px] text-slate-500">Telemetry Event</div>
            <div className="mt-0.5 text-xs font-bold text-[#081B4B]">{current.ledgerLabel}</div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
            <span>Unlock SLA</span>
            <span className="font-mono-num font-bold text-[#0052CC]">&lt; 3 sec</span>
          </div>
        </div>

        {/* Main Smartphone Mockup */}
        <div className="relative z-10 w-full max-w-[290px] sm:max-w-[310px] rounded-[2.6rem] bg-gradient-to-b from-[#0F2B6B] via-[#081B4B] to-[#040E29] p-3 shadow-[0_32px_70px_-20px_rgba(8,27,75,0.42)] ring-1 ring-white/25">
          <div className="mx-auto mb-2.5 flex h-5 w-24 items-center justify-center rounded-full bg-[#040E29]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#006EFF]" />
          </div>

          <div className="rounded-[2rem] bg-[#FAFBFD] p-4 text-[#081B4B]">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
              <span className="inline-flex items-center gap-1.5 text-[#081B4B]">
                <span className="h-2 w-2 rounded-full bg-[#006EFF]" />
                FINORA AGENT
              </span>
              <span className="inline-flex items-center gap-1 font-mono-num text-[#0052CC]">
                <Wifi className="h-3 w-3" />
                TLS
              </span>
            </div>

            {/* Dynamic Status Card */}
            <div
              className={`mt-3.5 rounded-2xl bg-gradient-to-br ${current.cardBg} p-4 text-white transition-all duration-300`}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wider">
                  {current.statusTag}
                </span>
                {current.id === 'safeguard' ? (
                  <Lock className="h-4 w-4 text-[#FFB347]" />
                ) : current.id === 'nudge' ? (
                  <BellRing className="h-4 w-4 text-white" />
                ) : (
                  <Unlock className="h-4 w-4 text-white" />
                )}
              </div>

              <div className="mt-3 font-display text-2xl font-bold font-mono-num">
                {current.amount}
                <span className="text-xs font-normal opacity-80"> / mo</span>
              </div>
              <div className="mt-1 text-xs font-bold">{current.headline}</div>
              <p className="mt-1 text-[11px] text-white/85 leading-snug">{current.subtext}</p>
            </div>

            {/* Verification Chips */}
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 border border-slate-200/70">
                <span className="text-[11px] font-semibold text-slate-600">IMEI Hardware Lock</span>
                <span className="rounded-full bg-[#E8F2FF] px-2 py-0.5 text-[10px] font-bold text-[#0052CC]">
                  Verified
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 border border-slate-200/70">
                <span className="text-[11px] font-semibold text-slate-600">SOS Emergency Calls</span>
                <span className="rounded-full bg-[#FFF3E2] px-2 py-0.5 text-[10px] font-bold text-[#E65C14]">
                  Always Open
                </span>
              </div>
            </div>

            {/* Bottom CTA */}
            <button
              type="button"
              onClick={() => setSimIndex((i) => (i + 1) % SIM_STATES.length)}
              className="mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#081B4B] py-2.5 text-xs font-semibold text-white hover:bg-[#0052CC] transition-colors cursor-pointer"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-[#FF8F1F]" />
              {current.actionText}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
            </button>
          </div>
        </div>

        {/* Floating Hardware Shield Badge */}
        <div className="hidden sm:flex animate-float-gentle absolute -right-2 bottom-10 z-20 items-center gap-3 rounded-2xl glass-surface px-4 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF8F1F] to-[#E65C14] text-white shadow-md">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#081B4B]">Zero-Tamper Guard</div>
            <div className="text-[11px] text-slate-500">Reset &amp; SIM Integrity</div>
          </div>
        </div>
      </div>
    </div>
  );
}
