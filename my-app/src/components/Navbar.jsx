import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ShieldCheck, Layers, Store, Building2, ArrowRight } from 'lucide-react';
import { FinoraLogo } from './FinoraLogo';
import { Button } from './Button';

const PLATFORM_LINKS = [
  {
    title: 'Platform Modules',
    desc: 'Pulse Ledger, Aegis Engine & Nudge Studio',
    to: '/features',
    icon: Layers,
  },
  {
    title: 'Regional Distributors',
    desc: 'Centralized key wallets & branch telemetry',
    to: '/distributor',
    icon: Building2,
  },
  {
    title: 'Retail Storefronts',
    desc: '60-second counter enrollment & auto-release',
    to: '/retailer',
    icon: Store,
  },
  {
    title: 'Security & APIs',
    desc: 'TLS 1.3 telemetry, webhooks & SOS compliance',
    to: '/features#security',
    icon: ShieldCheck,
  },
];

const NAV_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Journal', to: '/blogs' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isPlatformActive = ['/features', '/distributor', '/retailer'].includes(location.pathname);

  return (
    <header className="sticky top-0 z-40 px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`mx-auto max-w-7xl pointer-events-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-surface shadow-[0_14px_40px_-14px_rgba(8,27,75,0.14)] px-4 sm:px-6 py-2.5'
            : 'bg-white/85 backdrop-blur-md border border-[#081B4B]/8 px-4 sm:px-6 py-3'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <Link to="/" aria-label="Finora Home" className="shrink-0">
            <FinoraLogo variant="light" />
          </Link>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className={`px-3.5 py-2 text-sm font-semibold rounded-xl transition-colors ${
                location.pathname === '/'
                  ? 'text-[#006EFF] bg-[#E8F2FF]'
                  : 'text-[#081B4B]/80 hover:text-[#081B4B] hover:bg-slate-100/70'
              }`}
            >
              Home
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                  isPlatformActive
                    ? 'text-[#006EFF] bg-[#E8F2FF]'
                    : 'text-[#081B4B]/80 hover:text-[#081B4B] hover:bg-slate-100/70'
                }`}
              >
                Platform
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180 text-[#006EFF]' : ''
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full mt-3 w-[340px] rounded-2xl bg-white p-2.5 shadow-[0_24px_60px_-15px_rgba(8,27,75,0.18)] border border-[#081B4B]/10">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Finora Infrastructure
                  </div>
                  <div className="space-y-1">
                    {PLATFORM_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F3F6FB] group"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FF] text-[#006EFF] group-hover:bg-[#006EFF] group-hover:text-white transition-colors">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-[#081B4B] group-hover:text-[#006EFF]">
                              {item.title}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.map((link) => {
              const active =
                location.pathname === link.to ||
                (link.to === '/blogs' && location.pathname.startsWith('/blogs/'));
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-3.5 py-2 text-sm font-semibold rounded-xl transition-colors ${
                    active
                      ? 'text-[#006EFF] bg-[#E8F2FF]'
                      : 'text-[#081B4B]/80 hover:text-[#081B4B] hover:bg-slate-100/70'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <Button variant="secondary" size="sm" to="/login">
              Partner Login
            </Button>
            <Button variant="primary" size="sm" to="/contact">
              Book Sandbox
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3F6FB] text-[#081B4B] hover:bg-[#E8F2FF] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden mt-3 pt-4 pb-2 border-t border-[#081B4B]/8 space-y-1.5">
            <Link
              to="/"
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#081B4B] hover:bg-[#F3F6FB]"
            >
              Home
            </Link>
            <div className="px-3.5 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Platform
            </div>
            {PLATFORM_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-sm font-medium text-[#081B4B]/85 hover:bg-[#F3F6FB]"
              >
                <item.icon className="h-4 w-4 text-[#006EFF]" />
                {item.title}
              </Link>
            ))}
            <div className="pt-1 border-t border-slate-100">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#081B4B] hover:bg-[#F3F6FB]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="pt-3 flex flex-col sm:flex-row gap-2">
              <Button variant="secondary" size="md" to="/login" className="w-full">
                Partner Login
              </Button>
              <Button variant="primary" size="md" to="/contact" className="w-full">
                Book Sandbox
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
