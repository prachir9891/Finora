import React, { useState } from 'react';
import { Building2, KeyRound, BarChart3, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { COMMERCE_PILLARS } from '../data/finoraContent';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { FeedbackBanner } from '../components/UIPrimitives';

export function Distributor() {
  const pillar = COMMERCE_PILLARS.distributor;
  const [form, setForm] = useState({
    company: '',
    contactName: '',
    phone: '',
    city: '',
    retailerCount: '10 - 50 Stores',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.contactName.trim() || form.phone.trim().length < 7) {
      setError('Please enter your firm name, contact person, and a valid phone number.');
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

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {pillar.bullets.map((b) => (
                  <Card key={b.title} className="p-6">
                    <CheckCircle2 className="h-5 w-5 text-[#006EFF]" />
                    <h2 className="mt-3 font-display text-lg font-bold text-[#081B4B]">{b.title}</h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{b.text}</p>
                  </Card>
                ))}
              </div>

              <div className="mt-8 rounded-3xl bg-white p-6 sm:p-8 border border-[#081B4B]/10 grid grid-cols-1 sm:grid-cols-3 gap-6 shadow-sm">
                <div>
                  <KeyRound className="h-5 w-5 text-[#FF8F1F]" />
                  <div className="mt-2 font-display font-bold text-[#081B4B]">Key Wallet</div>
                  <p className="mt-1 text-xs text-slate-600">
                    Allocate or reclaim licenses across sub-dealers instantly.
                  </p>
                </div>
                <div>
                  <BarChart3 className="h-5 w-5 text-[#006EFF]" />
                  <div className="mt-2 font-display font-bold text-[#081B4B]">Branch Health</div>
                  <p className="mt-1 text-xs text-slate-600">
                    Spot overdue territories early with live collection ratios.
                  </p>
                </div>
                <div>
                  <ShieldCheck className="h-5 w-5 text-[#FF8F1F]" />
                  <div className="mt-2 font-display font-bold text-[#081B4B]">Policy Standards</div>
                  <p className="mt-1 text-xs text-slate-600">
                    Keep grace rules and reminders uniform across every store.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card hover={false} className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#006EFF]">
                  <Building2 className="h-4 w-4" />
                  Channel Partnership Desk
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#081B4B]">
                  Apply for a Distributor Console
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Receive volume key slabs and a walkthrough of multi-dealer territory controls.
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
                      title="Distributor Enquiry Logged"
                      message={`Thank you, ${form.contactName}. Our channel team will follow up regarding ${form.company}.`}
                    />
                    <Button variant="secondary" size="md" onClick={() => setSubmitted(false)} className="w-full">
                      Submit Another Enquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                        Distribution Firm Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="e.g. Horizon Mobility Network"
                        className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-2.5 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                        Contact Person *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.contactName}
                        onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                        placeholder="Full name"
                        className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-2.5 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                          Phone / WhatsApp *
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
                          Territory / City
                        </label>
                        <input
                          type="text"
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          placeholder="e.g. Pune"
                          className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-2.5 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                        Retail Partner Network Size
                      </label>
                      <select
                        value={form.retailerCount}
                        onChange={(e) => setForm({ ...form, retailerCount: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-2.5 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                      >
                        <option>10 - 50 Stores</option>
                        <option>50 - 200 Stores</option>
                        <option>200+ Stores</option>
                      </select>
                    </div>
                    <Button type="submit" variant="primary" size="lg" className="w-full">
                      Request Distributor Onboarding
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
