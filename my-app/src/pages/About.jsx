import React, { useState } from 'react';
import { ShieldCheck, Compass, Layers, Lock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { ScrollReveal } from '../components/ScrollReveal';

const THESIS_LAYERS = [
  {
    tag: '01 · Design Thesis',
    quote:
      '“Make installment financing predictable enough for every retailer, and effortless enough for every buyer to stay on schedule.”',
    statA: { label: 'Sanctioned Provisioning', value: 'Android 10+' },
    statB: { label: 'ERP & NBFC Ready', value: 'Bridge API' },
  },
  {
    tag: '02 · Compliance First',
    quote:
      '“Every safeguard respects customer safety—keeping emergency SOS dialing open while restoring full access within seconds of payment.”',
    statA: { label: 'Unlock SLA', value: '< 3 sec' },
    statB: { label: 'SOS Dialing', value: 'Always On' },
  },
  {
    tag: '03 · Zero-Tamper Speed',
    quote:
      '“Counter enrollment completes in roughly 60 seconds via QR scan so retail billing never slows down walk-in buyers.”',
    statA: { label: 'Counter Setup', value: '60 Sec' },
    statB: { label: 'Transport Security', value: 'TLS 1.3' },
  },
];

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: 'Clarity at the Counter',
    description:
      'Every installment schedule, grace buffer, and payment link is disclosed clearly to the customer from the moment of unboxing.',
  },
  {
    icon: Lock,
    title: 'Balanced Safeguards',
    description:
      'Policy enforcement triggers only after scheduled pre-due nudges—while keeping SOS emergency dialing and merchant support open.',
  },
  {
    icon: Layers,
    title: 'Built for Store Speed',
    description:
      'QR enrollment completes in roughly 60 seconds so retail billing desks never experience checkout bottlenecks.',
  },
  {
    icon: Compass,
    title: 'Privacy by Architecture',
    description:
      'Finora verifies hardware integrity and payment telemetry without reading personal messages, galleries, or private files.',
  },
];

export function About() {
  const [activeLayer, setActiveLayer] = useState(0);
  const [deckHovered, setDeckHovered] = useState(false);

  return (
    <div className="bg-[#FAFBFD] overflow-x-clip">
      <section className="py-16 sm:py-24 border-b border-[#081B4B]/8 finora-mesh-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="About Finora"
                title="Infrastructure designed so device commerce scales with certainty."
                description="Finora brings modern billing automation and hardware-bound security to electronics stores, multi-city distributors, and NBFC credit teams."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="primary" size="md" to="/contact">
                  Partner With Finora
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="md" to="/features">
                  Explore Modules
                </Button>
              </div>
            </div>

            {/* Interactive 3-Layer Stacked Card Deck */}
            <div className="lg:col-span-6">
              <div
                onMouseEnter={() => setDeckHovered(true)}
                onMouseLeave={() => setDeckHovered(false)}
                className="relative mx-auto max-w-lg py-6 px-2 sm:px-4"
              >
                {THESIS_LAYERS.map((layer, idx) => {
                  // Compute relative position in stack (0 = front, 1 = mid, 2 = back)
                  const offset = (idx - activeLayer + THESIS_LAYERS.length) % THESIS_LAYERS.length;
                  const isFront = offset === 0;

                  const yShift = offset * (deckHovered ? -18 : -12);
                  const xShift = offset * (deckHovered ? 10 : 5);
                  const scale = 1 - offset * 0.045;
                  const rotate = offset === 0 ? 0 : offset === 1 ? (deckHovered ? 2.5 : 1.5) : deckHovered ? -2.5 : -1.5;

                  return (
                    <motion.div
                      key={layer.tag}
                      onClick={() => setActiveLayer((prev) => (prev + 1) % THESIS_LAYERS.length)}
                      animate={{
                        y: yShift,
                        x: xShift,
                        scale,
                        rotate,
                        opacity: isFront ? 1 : offset === 1 ? 0.88 : 0.72,
                      }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      style={{ zIndex: THESIS_LAYERS.length - offset }}
                      className={`${
                        isFront ? 'relative' : 'absolute inset-x-2 sm:inset-x-4 top-6'
                      } rounded-3xl p-7 sm:p-9 border cursor-pointer select-none ${
                        isFront
                          ? 'finora-shimmer bg-gradient-to-br from-[#EDF4FF] via-white to-[#FFF7EC] border-[#081B4B]/12 shadow-[0_24px_60px_-20px_rgba(8,27,75,0.18)]'
                          : offset === 1
                          ? 'bg-[#E8F2FF] border-[#006EFF]/20 shadow-md'
                          : 'bg-[#FFF3E2] border-[#FF8F1F]/25 shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#0052CC]">
                          {layer.tag}
                        </span>
                        <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#081B4B] border border-[#081B4B]/10">
                          Click Layer ({activeLayer + 1}/{THESIS_LAYERS.length})
                        </span>
                      </div>

                      <p className="mt-4 font-display text-lg sm:text-2xl font-bold leading-snug text-[#081B4B]">
                        {layer.quote}
                      </p>

                      <div className="mt-6 pt-5 border-t border-[#081B4B]/10 grid grid-cols-2 gap-4 text-xs text-slate-600">
                        <div>
                          <div className="font-mono-num text-base font-bold text-[#081B4B]">
                            {layer.statA.value}
                          </div>
                          <div className="mt-0.5">{layer.statA.label}</div>
                        </div>
                        <div>
                          <div className="font-mono-num text-base font-bold text-[#081B4B]">
                            {layer.statB.value}
                          </div>
                          <div className="mt-0.5">{layer.statB.label}</div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Layered Principle Cards */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Core Principles"
              title="Security crafted around customer dignity and financial clarity."
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {PRINCIPLES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={idx * 0.06}>
                  <div className="group relative h-full">
                    {/* Backplate Layer 1 */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#006EFF]/12 to-[#FF8F1F]/14 translate-x-1.5 translate-y-1.5 transition-all duration-300 ease-out group-hover:translate-x-3 group-hover:translate-y-3 group-hover:rotate-1"
                    />
                    {/* Backplate Layer 2 */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-3xl bg-[#E8F2FF]/70 border border-[#006EFF]/15 transition-all duration-300 ease-out group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 group-hover:-rotate-1"
                    />

                    {/* Foreground Card */}
                    <div className="finora-shimmer relative z-10 h-full rounded-3xl bg-white p-7 border border-[#081B4B]/10 shadow-[0_12px_35px_-16px_rgba(8,27,75,0.1)] transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F2FF] text-[#006EFF] transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-[#081B4B]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
