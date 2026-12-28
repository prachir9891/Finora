import React, { useState } from 'react';
import { Monitor, Smartphone, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { WORKSPACE_VIEWS } from '../data/finoraContent';
import { SectionHeading } from './SectionHeading';
import { Tabs } from './UIPrimitives';
import { ScrollReveal } from './ScrollReveal';

export function ProductShowcase() {
  const [activeId, setActiveId] = useState(WORKSPACE_VIEWS[0].id);
  const current = WORKSPACE_VIEWS.find((v) => v.id === activeId) || WORKSPACE_VIEWS[0];

  return (
    <section className="py-20 sm:py-28 bg-[#FAFBFD]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Workspace Previews"
              title="One unified engine across web portals and mobile handsets."
              description="Inspect how store consoles, customer payment prompts, and distributor networks stay continuously aligned."
            />
            <Tabs
              tabs={WORKSPACE_VIEWS.map((v) => ({ id: v.id, label: v.tabLabel }))}
              activeTab={activeId}
              onChange={setActiveId}
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="mt-10 rounded-[2rem] bg-white p-5 sm:p-8 lg:p-10 border border-[#081B4B]/10 shadow-[0_24px_65px_-22px_rgba(8,27,75,0.1)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 rounded-2xl bg-[#F3F6FB] border border-[#081B4B]/8 overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-[#081B4B]/8">
                  <div className="flex items-center gap-2">
                    <Monitor className="h-4 w-4 text-[#006EFF]" />
                    <span className="font-display text-sm font-bold text-[#081B4B]">
                      {current.title}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#E8F2FF] px-2.5 py-0.5 text-[11px] font-mono-num font-semibold text-[#0052CC]">
                    Illustrative UI
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-sm text-slate-600 mb-5">{current.subtitle}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    {current.stats.map((st) => (
                      <div
                        key={st.label}
                        className="rounded-2xl bg-white p-4 border border-[#081B4B]/6"
                      >
                        <div className="text-xs text-slate-500">{st.label}</div>
                        <div className="mt-1 font-display text-xl font-bold font-mono-num text-[#081B4B]">
                          {st.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="divide-y divide-slate-100 rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
                    {current.rows.map((row) => (
                      <div
                        key={row.model}
                        className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-between gap-2 sm:gap-3 px-4 py-3 text-sm"
                      >
                        <div className="font-semibold text-[#081B4B]">{row.model}</div>
                        <div className="font-mono-num text-xs text-slate-500 text-right sm:text-left">
                          {row.ref}
                        </div>
                        <div className="text-xs text-slate-600">{row.status}</div>
                        <div className="flex justify-end">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              row.state === 'Safeguard' || row.state === 'Attention'
                                ? 'bg-[#FFF3E2] text-[#E65C14]'
                                : 'bg-[#E8F2FF] text-[#0052CC]'
                            }`}
                          >
                            {row.state}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <div className="w-full max-w-[280px] rounded-[2.2rem] bg-[#081B4B] p-3 shadow-2xl">
                  <div className="rounded-[1.7rem] bg-[#FAFBFD] p-5 text-[#081B4B]">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#006EFF]">
                      <span className="inline-flex items-center gap-1">
                        <Smartphone className="h-3.5 w-3.5" />
                        MOBILE MIRROR
                      </span>
                      <ShieldCheck className="h-4 w-4 text-[#FF8F1F]" />
                    </div>
                    <h4 className="mt-4 font-display text-lg font-bold">{current.tabLabel}</h4>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      Every ledger update propagates to authorized mobile devices over encrypted channels.
                    </p>
                    <div className="mt-4 space-y-2">
                      {current.stats.map((st) => (
                        <div
                          key={st.label}
                          className="flex items-center justify-between rounded-xl bg-[#F3F6FB] px-3 py-2 text-xs"
                        >
                          <span className="text-slate-500">{st.label}</span>
                          <span className="font-mono-num font-bold text-[#081B4B]">{st.value}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 flex items-center justify-center gap-1.5 rounded-xl bg-[#081B4B] py-2.5 text-xs font-semibold text-white">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#FF8F1F]" />
                      Real-Time Sync Ready
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
