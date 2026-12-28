import React, { useState } from 'react';
import { Store, QrCode, BellRing, Unlock, CheckCircle2 } from 'lucide-react';
import { COMMERCE_PILLARS } from '../data/finoraContent';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { FeedbackBanner } from '../components/UIPrimitives';

export function Retailer() {
  const pillar = COMMERCE_PILLARS.retailer;
  const [form, setForm] = useState({
    storeName: '',
    ownerName: '',
    phone: '',
    monthlyVolume: '10 - 30 Handsets / mo',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.storeName.trim() || !form.ownerName.trim() || form.phone.trim().length < 7) {
      setError('Please enter your store name, owner name, and a valid mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAFBFD]">
      <section className="py-16 sm:py-24 border-b border-[#081B4B]/8 finora-mesh-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={pillar.eyebrow}
                title={pillar.headline}
                description={pillar.description}
              />

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: QrCode, title: '1. Counter Bind', text: 'Pair IMEI & tenure via QR scan.' },
                  { icon: BellRing, title: '2. Nudge Studio', text: 'Friendly pre-due payment links.' },
                  { icon: Unlock, title: '3. Auto Release', text: 'Handset unlocks in < 3 seconds.' },
                ].map((step) => (
                  <div
                    key={step.title}
                    className="rounded-2xl bg-white p-5 border border-[#081B4B]/8 shadow-sm"
                  >
                    <step.icon className="h-5 w-5 text-[#FF8F1F]" />
                    <div className="mt-3 font-display font-bold text-[#081B4B]">{step.title}</div>
                    <p className="mt-1 text-xs text-slate-600">{step.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {pillar.bullets.map((b) => (
                  <Card key={b.title} className="p-6">
                    <CheckCircle2 className="h-5 w-5 text-[#006EFF]" />
                    <h2 className="mt-3 font-display text-lg font-bold text-[#081B4B]">{b.title}</h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{b.text}</p>
                  </Card>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card hover={false} className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF8F1F]">
                  <Store className="h-4 w-4" />
                  Storefront Activation
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#081B4B]">
                  Activate Finora at Your Counter
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Register your store to receive starter activation keys and merchant app access.
                </p>

                {error && (
                  <div className="mt-5">
                    <FeedbackBanner type="error" title="Missing Details" message={error} />
                  </div>
                )}

                {submitted ? (
                  <div className="mt-6 space-y-4">
                    <FeedbackBanner
                      type="success"
                      title="Store Request Received"
                      message={`We logged your storefront activation request for ${form.storeName}.`}
                    />
                    <Button variant="secondary" size="md" onClick={() => setSubmitted(false)} className="w-full">
                      Register Another Store
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                        Store Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.storeName}
                        onChange={(e) => setForm({ ...form, storeName: e.target.value })}
                        placeholder="e.g. Metro Smart Mobiles"
                        className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-2.5 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                        Owner / Manager Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.ownerName}
                        onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                        placeholder="Full name"
                        className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-2.5 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-2.5 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                        Estimated Monthly EMI Volume
                      </label>
                      <select
                        value={form.monthlyVolume}
                        onChange={(e) => setForm({ ...form, monthlyVolume: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-2.5 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                      >
                        <option>10 - 30 Handsets / mo</option>
                        <option>30 - 100 Handsets / mo</option>
                        <option>100+ Handsets / mo</option>
                      </select>
                    </div>
                    <Button type="submit" variant="primary" size="lg" className="w-full">
                      Get Started as Retailer
                    </Button>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
