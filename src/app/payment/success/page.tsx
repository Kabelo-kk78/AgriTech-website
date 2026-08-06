'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const paymentId = searchParams.get('id');

  return (
    <section className="section-padded" style={{ marginTop: '64px' }}>
      <div className="payment-status">
        <div className="payment-status-icon success">
          <i className="fas fa-check-circle"></i>
        </div>
        <h1>Payment Successful!</h1>
        <p>Thank you for your payment. Your service has been activated.</p>
        {paymentId && <span className="payment-id">Reference: {paymentId}</span>}

        <div className="payment-status-actions">
          <Link href="/services" className="btn btn-primary">
            <i className="fas fa-cogs"></i> Explore Services
          </Link>
          <Link href="/contact" className="btn btn-outline-green">
            <i className="fas fa-envelope"></i> Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={
      <section className="section-padded" style={{ marginTop: '64px' }}>
        <div className="payment-status">
          <p>Loading...</p>
        </div>
      </section>
    }>
      <PaymentSuccessContent />
    </Suspense>
  );
}
