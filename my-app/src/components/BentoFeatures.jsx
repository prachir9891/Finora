import React, { useState } from 'react';
import { Activity, Lock, BellRing, Cpu, Webhook, ShieldCheck, RotateCw, CheckCircle2 } from 'lucide-react';
import { FINORA_MODULES } from '../data/finoraContent';
import { SectionHeading } from './SectionHeading';
import { ScrollReveal } from './ScrollReveal';

const MODULE_ICONS = {
  'pulse-ledger': Activity,
  'aegis-engine': Lock,
  'nudge-studio': BellRing,
  'imei-vault': Cpu,
  'bridge-api': Webhook,
  'audit-shield': ShieldCheck,
};

const MODULE_SPECS = {
  'pulse-ledger': ['Real-time UPI & POS sync', 'Configurable 12h–96h grace window', 'Automated cycle reconciliation'],
  'aegis-engine': ['Sub-3s cloud unlock command', 'Custom branded payment screen', 'Zero store-visit restoration'],
  'nudge-studio': ['72h & 24h pre-due cadence', 'WhatsApp, SMS & handset banners', 'Direct two-tap UPI links'],
  'imei-vault': ['Hardware IMEI & serial binding', 'Factory-reset protection', 'Private photos & chats untouched'],
  'bridge-api': ['Signed REST & webhook events', 'Instant NBFC loan ID sync', 'Automated key provisioning'],
  'audit-shield': ['TLS 1.3 encrypted transport', 'Owner & staff role controls', 'Auto NOC closure on final EMI'],
};

export function BentoFeatures() {
  const [graceHours, setGraceHours] = useState(48);
  const [flippedIds, setFlippedIds] = useState({});

  const toggleFlip = (id) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-20 sm:py-28 bg-[#FAFBFD]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Modular Architecture"
            title="Six specialized engines built for installment commerce."
            description="Hover or tap any module card to flip and inspect live controls, policy specs, and technical guardrails."
          />
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {FINORA_MODULES.map((mod, idx) => {
            const Icon = MODULE_ICONS[mod.id] || ShieldCheck;
            const isNavy = mod.tone === 'navy';
            const isFlipped = !!flippedIds[mod.id];
            const specs = MODULE_SPECS[mod.id] || [];

            const spanClass =
              idx === 0
                ? 'lg:col-span-7'
                : idx === 1
                ? 'lg:col-span-5'
                : idx === 2
                ? 'lg:col-span-5'
                : idx === 3
                ? 'lg:col-span-7'
                : 'lg:col-span-6';

            return (
              <ScrollReveal key={mod.id} delay={idx * 0.04} className={spanClass}>
                <div className="finora-flip-card h-full">
                  <div className={`finora-flip-inner h-full ${isFlipped ? 'is-flipped' : ''}`}>
                    {/* FRONT FACE */}
                    <div
                      onClick={() => toggleFlip(mod.id)}
                      className={`finora-flip-face h-full flex flex-col justify-between rounded-3xl p-6 sm:p-8 cursor-pointer ${
                        isNavy
                          ? 'finora-shimmer-dark bg-gradient-to-br from-[#081B4B] to-[#0F2B6B] text-white shadow-[0_24px_55px_-20px_rgba(8,27,75,0.45)]'
                          : 'finora-shimmer bg-white border border-[#081B4B]/8 shadow-[0_12px_35px_-16px_rgba(8,27,75,0.08)]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div
                            className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                              isNavy
                                ? 'bg-white/10 text-[#FFB347] border border-white/15'
                                : mod.tone === 'amber'
                                ? 'bg-[#FFF3E2] text-[#E65C14]'
                                : 'bg-[#E8F2FF] text-[#006EFF]'
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <span
                            className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                              isNavy ? 'bg-white/10 text-slate-200' : 'bg-[#F3F6FB] text-[#0052CC]'
                            }`}
                          >
                            {mod.badge}
                          </span>
                        </div>

                        <h3
                          className={`mt-5 font-display text-2xl font-bold ${
                            isNavy ? 'text-white' : 'text-[#081B4B]'
                          }`}
                        >
                          {mod.title}
                        </h3>
                        <p
                          className={`mt-1 text-sm font-semibold ${
                            isNavy ? 'text-[#FFB347]' : 'text-[#006EFF]'
                          }`}
                        >
                          {mod.tagline}
                        </p>
                        <p
                          className={`mt-3 text-sm sm:text-base leading-relaxed ${
                            isNavy ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {mod.description}
                        </p>
                      </div>

                      <div
                        className={`mt-6 pt-4 border-t flex items-center justify-between gap-3 text-xs font-medium ${
                          isNavy
                            ? 'border-white/10 text-slate-300'
                            : 'border-slate-100 text-slate-500'
                        }`}
                      >
                        <span>{mod.highlight}</span>
                        <span
                          className={`inline-flex items-center gap-1 shrink-0 font-semibold ${
                            isNavy ? 'text-[#FFB347]' : 'text-[#006EFF]'
                          }`}
                        >
                          <RotateCw className="h-3.5 w-3.5" />
                          Specs
                        </span>
                      </div>
                    </div>

                    {/* BACK FACE */}
                    <div
                      onClick={() => toggleFlip(mod.id)}
                      className={`finora-flip-face finora-flip-back h-full flex flex-col justify-between rounded-3xl p-6 sm:p-8 cursor-pointer ${
                        isNavy
                          ? 'bg-white text-[#081B4B] border-2 border-[#006EFF]/25 shadow-[0_24px_55px_-20px_rgba(0,110,255,0.2)]'
                          : 'bg-gradient-to-br from-[#081B4B] to-[#0F2B6B] text-white border border-[#081B4B] shadow-[0_24px_55px_-20px_rgba(8,27,75,0.45)]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-xs font-bold uppercase tracking-wider ${
                              isNavy ? 'text-[#006EFF]' : 'text-[#FFB347]'
                            }`}
                          >
                            {mod.title} · Architecture
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFlip(mod.id);
                            }}
                            aria-label={`Flip ${mod.title} card back`}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                              isNavy
                                ? 'bg-[#F3F6FB] text-[#081B4B]'
                                : 'bg-white/10 text-white hover:bg-white/20'
                            }`}
                          >
                            <RotateCw className="h-3 w-3" />
                            Back
                          </button>
                        </div>

                        <ul className="mt-5 space-y-2.5">
                          {specs.map((spec) => (
                            <li key={spec} className="flex items-start gap-2.5 text-sm">
                              <CheckCircle2
                                className={`h-4 w-4 shrink-0 mt-0.5 ${
                                  isNavy ? 'text-[#006EFF]' : 'text-[#FF8F1F]'
                                }`}
                              />
                              <span className={isNavy ? 'text-slate-700' : 'text-slate-200'}>
                                {spec}
                              </span>
                            </li>
                          ))}
                        </ul>

                        {mod.id === 'pulse-ledger' && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="mt-5 rounded-2xl bg-white/10 p-3.5 border border-white/15"
                          >
                            <div className="flex items-center justify-between text-xs font-semibold text-white">
                              <span>Grace Buffer Policy</span>
                              <span className="font-mono-num text-[#FFB347]">{graceHours} Hours</span>
                            </div>
                            <input
                              type="range"
                              min={12}
                              max={96}
                              step={12}
                              value={graceHours}
                              onChange={(e) => setGraceHours(Number(e.target.value))}
                              aria-label="Grace buffer hours"
                              className="mt-2.5 w-full accent-[#FF8F1F] cursor-pointer"
                            />
                          </div>
                        )}

                        {mod.id === 'bridge-api' && (
                          <div className="mt-5 rounded-2xl bg-white/10 p-3.5 border border-white/15 font-mono-num text-xs text-slate-100 flex items-center justify-between">
                            <span>POST /v1/emi/webhook</span>
                            <span className="rounded bg-[#006EFF] px-2 py-0.5 text-[11px] font-bold">
                              200 OK
                            </span>
                          </div>
                        )}
                      </div>

                      <div
                        className={`mt-5 pt-3 border-t text-xs font-medium ${
                          isNavy
                            ? 'border-slate-100 text-slate-500'
                            : 'border-white/10 text-slate-300'
                        }`}
                      >
                        {mod.highlight}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
