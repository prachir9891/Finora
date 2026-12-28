import React from 'react';
import { BRAND } from '../data/finoraContent';
import { SectionHeading } from '../components/SectionHeading';

export function Terms() {
  return (
    <div className="bg-[#FAFBFD] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Legal &amp; Governance"
          title="Terms &amp; Conditions"
          description={`Effective Date: December 2026 · ${BRAND.legalName}`}
        />

        <div className="mt-10 rounded-3xl bg-white p-7 sm:p-10 border border-[#081B4B]/8 space-y-6 text-sm sm:text-base leading-relaxed text-slate-600">
          <section>
            <h2 className="font-display text-xl font-bold text-[#081B4B]">1. Authorized Merchant Use</h2>
            <p className="mt-2">
              Finora services may only be deployed on devices sold under an explicit, customer-acknowledged installment or credit agreement. Merchants and distributors must disclose EMI lock policies clearly to buyers prior to enrollment.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#081B4B]">2. Compliant Restriction &amp; Restoration</h2>
            <p className="mt-2">
              Automated device restrictions are triggered strictly in accordance with configured overdue thresholds after scheduled payment reminders. Emergency dialing remains accessible at all times, and merchants must ensure immediate access restoration upon verified settlement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#081B4B]">3. Account Responsibility</h2>
            <p className="mt-2">
              Distributors and retailers are responsible for safeguarding portal credentials, activation key balances, and staff role permissions within their workspace.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#081B4B]">4. Support &amp; Governing Law</h2>
            <p className="mt-2">
              For contractual or service-level questions, reach out to{' '}
              <a href={`mailto:${BRAND.email}`} className="font-semibold text-[#0052CC] underline">
                {BRAND.email}
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
