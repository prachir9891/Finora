import React from 'react';
import { Smartphone, Download, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../data/finoraContent';
import { Button } from './Button';
import { ScrollReveal } from './ScrollReveal';

export function AppDownloadSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FAFBFD]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.2rem] bg-gradient-to-br from-[#EDF4FF] via-[#F7FAFF] to-[#FFF7EC] p-7 sm:p-12 lg:p-14 border border-[#081B4B]/10 shadow-[0_24px_70px_-24px_rgba(8,27,75,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <ScrollReveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0052CC] border border-[#006EFF]/15 shadow-sm">
                  <Smartphone className="h-3.5 w-3.5 text-[#FF8F1F]" />
                  Finora Partner Mobile Console
                </span>
                <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] text-[#081B4B]">
                  Manage device enrollments right from your store counter.
                </h2>
                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  Download the Finora Partner Android app to scan customer handsets, monitor due queues, and dispatch instant unlock confirmations without sitting at a desktop.
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
                  {[
                    '1. Download Partner App',
                    '2. Verify Store Account',
                    '3. Scan Handset QR Code',
                  ].map((step) => (
                    <div
                      key={step}
                      className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-xs sm:text-sm font-semibold text-[#081B4B] border border-[#081B4B]/8 shadow-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#006EFF] shrink-0" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button
                    variant="primary"
                    size="lg"
                    href={BRAND.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="h-5 w-5" />
                    Download Android App
                  </Button>
                  <Button variant="secondary" size="lg" to="/login">
                    Launch Web Portal
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <ScrollReveal delay={0.1} className="w-full flex justify-center">
                <div className="w-full max-w-[280px] sm:max-w-[295px] rounded-[2.4rem] bg-[#081B4B] p-3 shadow-2xl">
                  <div className="rounded-[1.85rem] bg-white p-5 text-[#081B4B]">
                    <div className="flex items-center justify-between">
                      <img
                        src="/logo/finora-logo.jpg"
                        alt="Finora"
                        className="h-7 w-auto object-contain"
                      />
                      <span className="rounded-full bg-[#FFF3E2] px-2.5 py-0.5 text-[10px] font-bold text-[#E65C14]">
                        ANDROID
                      </span>
                    </div>

                    <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#006EFF] to-[#0044BB] p-4 text-white">
                      <div className="text-[10px] uppercase tracking-wider text-white/80">
                        Counter Ready
                      </div>
                      <div className="mt-1.5 font-display text-lg font-bold">
                        60-Sec Enrollment
                      </div>
                      <p className="mt-1 text-xs text-white/85">
                        Bind IMEI, billing schedule, and customer alerts in one flow.
                      </p>
                    </div>

                    <div className="mt-4 space-y-2">
                      {[
                        { title: 'QR Provisioning', badge: 'Instant' },
                        { title: 'Pulse Ledger', badge: 'Live' },
                        { title: 'Cloud Unlock', badge: '< 3 sec' },
                      ].map((row) => (
                        <div
                          key={row.title}
                          className="flex items-center justify-between rounded-xl bg-[#F3F6FB] px-3.5 py-2.5 text-xs"
                        >
                          <span className="font-semibold text-[#081B4B] inline-flex items-center gap-2">
                            <ShieldCheck className="h-4 w-4 text-[#006EFF]" />
                            {row.title}
                          </span>
                          <span className="font-mono-num font-bold text-[#0052CC]">
                            {row.badge}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
