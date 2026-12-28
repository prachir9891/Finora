import React from 'react';
import { BRAND } from '../data/finoraContent';
import { SectionHeading } from '../components/SectionHeading';

export function PrivacyPolicy() {
  return (
    <div className="bg-[#FAFBFD] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Legal &amp; Governance"
          title="Privacy Policy"
          description={`Effective Date: December 2026 · ${BRAND.legalName}`}
        />

        <div className="mt-10 rounded-3xl bg-white p-7 sm:p-10 border border-[#081B4B]/8 space-y-6 text-sm sm:text-base leading-relaxed text-slate-600">
          <section>
            <h2 className="font-display text-xl font-bold text-[#081B4B]">1. Scope &amp; Purpose</h2>
            <p className="mt-2">
              {BRAND.legalName} (“Finora”) operates EMI lifecycle management software for authorized smartphone distributors, retail merchants, and lending partners. This policy explains what operational data Finora processes and how privacy is protected.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#081B4B]">2. Information Processed</h2>
            <p className="mt-2">
              To bind financed devices to installment agreements, Finora processes merchant account credentials, hardware identifiers (such as IMEI and serial numbers), installment schedules, and payment settlement confirmations. Finora does not read or store personal customer photos, private messages, call recordings, or unrelated personal files.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#081B4B]">3. Security &amp; Data Retention</h2>
            <p className="mt-2">
              All communication between enrolled devices, merchant portals, and payment webhooks is encrypted in transit using TLS 1.3. Upon full settlement of the EMI tenure and release of the device, active management restrictions are permanently removed.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#081B4B]">4. Contact for Privacy Enquiries</h2>
            <p className="mt-2">
              For data access, correction, or compliance enquiries, contact our grievance and privacy desk at{' '}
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
