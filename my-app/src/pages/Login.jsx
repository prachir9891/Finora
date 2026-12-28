import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Eye, EyeOff, ShieldCheck, ArrowRight } from 'lucide-react';
import { FinoraLogo } from '../components/FinoraLogo';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { FeedbackBanner } from '../components/UIPrimitives';

export function Login() {
  const [role, setRole] = useState('Retailer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) {
      setStatus({
        type: 'error',
        title: 'Credentials Incomplete',
        message: 'Enter your registered partner ID/email and a password of at least 6 characters.',
      });
      return;
    }
    setStatus({
      type: 'success',
      title: `${role} Console Verification`,
      message:
        'Partner authentication is routed to your organization’s dedicated Finora tenant. Contact support@finora.in if you need your workspace URL or activation keys.',
    });
  };

  return (
    <div className="min-h-[82vh] bg-[#FAFBFD] finora-grid-bg py-14 sm:py-20 px-4 flex items-center justify-center">
      <div className="w-full max-w-md">
        <Card hover={false} className="p-7 sm:p-9">
          <div className="flex flex-col items-center text-center">
            <FinoraLogo variant="light" />
            <h1 className="mt-5 font-display text-2xl font-bold text-[#081B4B]">
              Partner Command Portal
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Sign in to manage EMI schedules, activation keys, and device telemetry.
            </p>
          </div>

          {/* Role Tabs */}
          <div className="mt-6 grid grid-cols-3 gap-1.5 rounded-xl bg-[#F2F6FC] p-1 border border-[#081B4B]/8">
            {['Retailer', 'Distributor', 'NBFC'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRole(item)}
                className={`rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${
                  role === item
                    ? 'bg-[#081B4B] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#081B4B]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {status && (
            <div className="mt-5">
              <FeedbackBanner type={status.type} title={status.title} message={status.message} />
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-id" className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                {role} Email or Store ID
              </label>
              <input
                id="login-id"
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="partner@store.com"
                className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-3 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="login-pass" className="block text-xs font-semibold text-[#081B4B] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-pass"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-3 pr-11 text-sm focus:border-[#006EFF] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#081B4B] cursor-pointer"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              <Lock className="h-4 w-4" />
              Sign In to {role} Console
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#006EFF]" />
              TLS Encrypted Session
            </span>
            <Link to="/contact" className="inline-flex items-center gap-1 font-semibold text-[#0052CC]">
              Need access? <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
