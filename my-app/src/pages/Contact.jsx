import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Send } from 'lucide-react';
import { BRAND } from '../data/finoraContent';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { FeedbackBanner } from '../components/UIPrimitives';

export function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Retailer',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || form.phone.trim().length < 7) {
      setError('Please enter your name, a valid email address, and a reachable phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAFBFD] py-16 sm:py-24 finora-grid-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              eyebrow="Contact Finora"
              title="Speak with our onboarding and security desk."
              description="Whether you manage a single smartphone storefront or a multi-state distribution network, our team can configure a live Finora sandbox for you."
            />

            <div className="space-y-4">
              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-[#081B4B]/8 shadow-sm hover:border-[#006EFF]/40 transition-colors"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F1FF] text-[#006EFF]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Telephone Support
                  </div>
                  <div className="mt-1 font-mono-num text-base font-bold text-[#081B4B]">
                    {BRAND.phone}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-[#081B4B]/8 shadow-sm hover:border-[#006EFF]/40 transition-colors"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3E0] text-[#E85D12]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Email Desk
                  </div>
                  <div className="mt-1 text-base font-bold text-[#081B4B]">{BRAND.email}</div>
                </div>
              </a>

              <a
                href={`https://wa.me/${BRAND.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl bg-[#081B4B] p-5 text-white shadow-md hover:bg-[#0D2766] transition-colors"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FF9E1B]">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#FFB03A]">
                    WhatsApp Business Desk
                  </div>
                  <div className="mt-1 text-sm text-slate-200">
                    Message our partner onboarding team directly on WhatsApp
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-[#081B4B]/8">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#081B4B]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Headquarters
                  </div>
                  <div className="mt-1 text-sm text-slate-600 leading-relaxed">{BRAND.address}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7">
            <Card hover={false} className="p-6 sm:p-10">
              <h2 className="font-display text-2xl font-bold text-[#081B4B]">Send an Enquiry</h2>
              <p className="mt-2 text-sm text-slate-600">
                Share your business profile and one of our solutions specialists will respond within one business day.
              </p>

              {error && (
                <div className="mt-5">
                  <FeedbackBanner type="error" title="Check Required Fields" message={error} />
                </div>
              )}

              {submitted ? (
                <div className="mt-6 space-y-5">
                  <FeedbackBanner
                    type="success"
                    title="Enquiry Dispatched"
                    message={`Thank you, ${form.name}. Your ${form.role} request has been logged and routed to our partnerships team.`}
                  />
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', phone: '', role: 'Retailer', message: '' });
                    }}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-3 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-3 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-3 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-role" className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                        Business Category
                      </label>
                      <select
                        id="contact-role"
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-3 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                      >
                        <option>Retailer</option>
                        <option>Distributor</option>
                        <option>NBFC / Lending Partner</option>
                        <option>Technical Integration</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                      Project or Store Requirements
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your monthly EMI volume, store count, or API needs..."
                      className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-3 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                    <Send className="h-4 w-4" />
                    Submit Enquiry
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
