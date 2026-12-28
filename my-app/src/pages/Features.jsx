import React, { useState } from 'react';
import {
  Activity,
  Lock,
  BellRing,
  Cpu,
  Webhook,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  RotateCw,
} from 'lucide-react';
import { FINORA_MODULES } from '../data/finoraContent';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { WorkflowTimeline } from '../components/WorkflowTimeline';

const ICONS = {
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

export function Features() {
  const [flippedIds, setFlippedIds] = useState({});
  const toggleFlip = (id) => setFlippedIds((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div className="bg-[#FAFBFD]">
      <section className="py-16 sm:py-24 border-b border-[#081B4B]/8 finora-mesh-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Platform Modules"
            title="Modular engines for protected device financing."
            description="Hover or tap any module card to flip and inspect technical specs and security guardrails."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FINORA_MODULES.map((mod) => {
              const Icon = ICONS[mod.id] || ShieldCheck;
              const isFlipped = !!flippedIds[mod.id];
              const specs = MODULE_SPECS[mod.id] || [];

              return (
                <div key={mod.id} className="finora-flip-card h-full">
                  <div className={`finora-flip-inner h-full ${isFlipped ? 'is-flipped' : ''}`}>
                    {/* Front */}
                    <div
                      onClick={() => toggleFlip(mod.id)}
                      className="finora-flip-face finora-shimmer h-full flex flex-col justify-between rounded-3xl bg-white p-7 border border-[#081B4B]/8 shadow-[0_10px_35px_-15px_rgba(8,27,75,0.08)] cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F2FF] text-[#006EFF]">
                            <Icon className="h-6 w-6" />
                          </div>
                          <span className="rounded-full bg-[#F3F6FB] px-3 py-1 text-[11px] font-semibold text-[#0052CC]">
                            {mod.badge}
                          </span>
                        </div>
                        <h2 className="mt-5 font-display text-2xl font-bold text-[#081B4B]">
                          {mod.title}
                        </h2>
                        <p className="mt-1 text-sm font-semibold text-[#FF8F1F]">{mod.tagline}</p>
                        <p className="mt-3 text-sm text-slate-600 leading-relaxed">{mod.description}</p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                        <span>{mod.highlight}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#006EFF] shrink-0">
                          <RotateCw className="h-3.5 w-3.5" />
                          Specs
                        </span>
                      </div>
                    </div>

                    {/* Back */}
                    <div
                      onClick={() => toggleFlip(mod.id)}
                      className="finora-flip-face finora-flip-back h-full flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#081B4B] to-[#0F2B6B] text-white p-7 border border-[#081B4B] shadow-xl cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#FFB347]">
                            {mod.title} Specs
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold">
                            <RotateCw className="h-3 w-3" />
                            Back
                          </span>
                        </div>
                        <ul className="mt-5 space-y-3">
                          {specs.map((spec) => (
                            <li key={spec} className="flex items-start gap-2.5 text-sm text-slate-200">
                              <CheckCircle2 className="h-4 w-4 text-[#FF8F1F] shrink-0 mt-0.5" />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-300">
                        {mod.highlight}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <WorkflowTimeline />

      <section id="security" className="py-20 bg-[#FAFBFD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-white p-8 sm:p-12 border border-[#081B4B]/10 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-xs font-bold uppercase tracking-widest text-[#006EFF]">
                  Security &amp; Integration Standards
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#081B4B]">
                  Compliance-first protection with zero privacy intrusion.
                </h2>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-slate-700">
                  {[
                    'TLS 1.3 encrypted telemetry & API transport',
                    'Signed webhook payloads for NBFC & ERP sync',
                    'Role-scoped permissions for owners & staff',
                    'Automated NOC closure upon final installment',
                    'Uninterrupted emergency SOS dialing at all times',
                    'Reset & SIM-swap integrity notifications',
                  ].map((point) => (
                    <div key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#FF8F1F] shrink-0 mt-1" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Button variant="primary" size="lg" to="/contact">
                  Request API Walkthrough
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
