import React from 'react';
import { useSearchParams } from 'react-router-dom';
import RegistrationForm from '../components/RegistrationForm';
import { TRUST_INFO } from '../data/portalData';

export default function RegistrationPage() {
  const [searchParams] = useSearchParams();
  const initialItem = searchParams.get('item') || '';

  return (
    <section className="section pt-12 md:pt-16 bg-wash border-b border-line">
      <div className="wrap">
        <div className="max-w-[720px] mx-auto mb-10">
          <h1>Online registration</h1>
          <p className="lead mt-4">
            Register for a course or workshop, or order equipment. Keep your payment screenshot ready.
          </p>
        </div>

        <RegistrationForm initialItem={initialItem} formId="main-registration-portal" />

        <p className="max-w-[720px] mx-auto mt-6 text-center text-muted">
          Need help? Call{' '}
          <a href={`tel:${TRUST_INFO.tollFree}`} className="text-brand font-semibold hover:underline">
            {TRUST_INFO.tollFree}
          </a>{' '}
          ({TRUST_INFO.hours})
        </p>
      </div>
    </section>
  );
}
