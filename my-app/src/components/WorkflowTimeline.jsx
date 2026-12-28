import React, { useState } from 'react';
import { QrCode, BellRing, ShieldAlert, Unlock, CheckCircle2 } from 'lucide-react';
import { CREDIT_LOOP_PHASES } from '../data/finoraContent';
import { SectionHeading } from './SectionHeading';
import { ScrollReveal } from './ScrollReveal';

const PHASE_ICONS = {
  bind: QrCode,
  cadence: BellRing,
  safeguard: ShieldAlert,
  release: Unlock,
};

export function WorkflowTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CREDIT_LOOP_PHASES[activeIdx];
  const Icon = PHASE_ICONS[current.id] || QrCode;

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white border-y border-[#081B4B]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            align="center"
            eyebrow="The Finora Credit Loop"
            title="Four automated phases from counter checkout to final release."
            description="Select any phase below to see how Finora coordinates store billing, customer reminders, and handset state."
          />
        </ScrollReveal>

        {/* Horizontal 4-Phase Selector */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CREDIT_LOOP_PHASES.map((phase, idx) => {
            const PhaseIcon = PHASE_ICONS[phase.id] || QrCode;
            const active = idx === activeIdx;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`text-left rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer ${
                  active
                    ? 'finora-shimmer-dark bg-[#081B4B] text-white border-[#081B4B] shadow-[0_18px_40px_-16px_rgba(8,27,75,0.45)]'
                    : 'finora-shimmer bg-[#FAFBFD] text-[#081B4B] border-[#081B4B]/10 hover:border-[#006EFF]/40 hover:bg-[#F3F8FF]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono-num text-xs font-bold ${
                      active ? 'text-[#FFB347]' : 'text-[#006EFF]'
                    }`}
                  >
                    PHASE {phase.phase}
                  </span>
                  <PhaseIcon
                    className={`h-4 w-4 ${active ? 'text-[#FFB347]' : 'text-[#081B4B]/60'}`}
                  />
                </div>
                <div className="mt-2 font-display text-lg font-bold">{phase.label}</div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Detail Stage */}
        <div className="mt-8 rounded-[2rem] bg-[#F3F6FB] p-6 sm:p-10 border border-[#081B4B]/8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#0052CC] border border-[#081B4B]/8">
                <Icon className="h-3.5 w-3.5 text-[#FF8F1F]" />
                Phase {current.phase} · {current.label}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#081B4B] leading-tight">
                {current.headline}
              </h3>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                {current.description}
              </p>

              {/* Progress Track */}
              <div className="pt-3 max-w-md">
                <div className="flex justify-between text-xs font-semibold text-[#081B4B] mb-2">
                  <span>Contract Lifecycle Progress</span>
                  <span className="font-mono-num text-[#006EFF]">{current.progress}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white border border-[#081B4B]/8 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#006EFF] to-[#FF8F1F] transition-all duration-500"
                    style={{ width: `${current.progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Live Companion Handset Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[320px] rounded-[2.2rem] bg-[#081B4B] p-3 shadow-2xl">
                <div className="rounded-[1.7rem] bg-white p-5 text-[#081B4B]">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-400">DEVICE VIEW</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-bold ${
                        current.accent === 'amber'
                          ? 'bg-[#FFF3E2] text-[#E65C14]'
                          : current.accent === 'navy'
                          ? 'bg-[#081B4B] text-[#FFB347]'
                          : 'bg-[#E8F2FF] text-[#0052CC]'
                      }`}
                    >
                      {current.deviceStatus}
                    </span>
                  </div>

                  <div className="mt-4 font-display text-lg font-bold">{current.screenTitle}</div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{current.screenSub}</p>

                  <div className="mt-4 rounded-2xl bg-[#F3F6FB] p-3.5 border border-[#081B4B]/6">
                    <div className="font-mono-num text-xl font-bold text-[#081B4B]">
                      {current.amount}
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                      <span>{current.metaLeft}</span>
                      <span className="font-semibold text-[#0052CC]">{current.metaRight}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-1.5 rounded-xl bg-[#006EFF] py-2.5 text-xs font-semibold text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Finora Policy Synced
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
