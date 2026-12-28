import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight, Smartphone, ShieldCheck, MessageSquare } from 'lucide-react';
import { FinoraLogo } from './FinoraLogo';
import { BRAND } from '../data/finoraContent';

export function Footer() {
  return (
    <footer className="bg-white text-[#081B4B] border-t border-[#081B4B]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#081B4B]/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="Finora Home" className="inline-block">
              <FinoraLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 max-w-sm">
              Capital-grade EMI lifecycle infrastructure for smartphone retailers, regional distributors, and NBFC lending desks—uniting automated recovery with hardware-bound protection.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={BRAND.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F3F6FB] px-3.5 py-2 text-xs font-semibold text-[#081B4B] border border-[#081B4B]/10 hover:border-[#006EFF]/40 hover:bg-[#E8F2FF] hover:text-[#0052CC] transition-colors"
              >
                <Smartphone className="h-4 w-4 text-[#FF8F1F]" />
                Partner Android App
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-[#081B4B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0052CC] transition-colors"
              >
                <ShieldCheck className="h-4 w-4 text-[#FFB347]" />
                Web Console
              </Link>
            </div>
          </div>

          {/* Solutions Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-[#081B4B] mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Platform Modules', to: '/features' },
                { label: 'Retail Storefronts', to: '/retailer' },
                { label: 'Regional Distributors', to: '/distributor' },
                { label: 'Partner Login', to: '/login' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-600 hover:text-[#006EFF] font-medium transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-[#081B4B] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'About Finora', to: '/about' },
                { label: 'Editorial Journal', to: '/blogs' },
                { label: 'Support FAQ', to: '/faq' },
                { label: 'Contact Desk', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-600 hover:text-[#006EFF] font-medium transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-[#F3F6FB] p-5 border border-[#081B4B]/8 space-y-3.5">
              <h3 className="font-display text-xs font-bold uppercase tracking-widest text-[#081B4B]">
                Direct Contact
              </h3>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-3 text-sm text-slate-700 hover:text-[#006EFF] transition-colors"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#006EFF] border border-[#081B4B]/8">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="font-medium">{BRAND.email}</span>
              </a>
              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-sm text-slate-700 hover:text-[#006EFF] transition-colors"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#FF8F1F] border border-[#081B4B]/8">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="font-mono-num font-semibold">{BRAND.phone}</span>
              </a>
              <a
                href={`https://wa.me/${BRAND.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-slate-700 hover:text-[#006EFF] transition-colors"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#006EFF] border border-[#081B4B]/8">
                  <MessageSquare className="h-4 w-4" />
                </span>
                <span className="font-medium">WhatsApp Partner Desk</span>
              </a>
              <div className="flex items-start gap-3 text-xs text-slate-500 pt-1">
                <MapPin className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{BRAND.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Light Mode Legal Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {BRAND.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-6 font-medium">
            <Link to="/privacy-policy" className="hover:text-[#081B4B] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#081B4B] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
