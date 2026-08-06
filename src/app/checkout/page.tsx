'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getPlanBySlug } from '@/data/pricing';

function formatPrice(price: number) {
  return price.toLocaleString('en-ZA', { style: 'currency', currency: 'ZAR', minimumFractionDigits: 0 });
}

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const serviceSlug = searchParams.get('service') || '';
  const plan = getPlanBySlug(serviceSlug);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!serviceSlug) router.push('/pricing');
  }, [serviceSlug, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!plan) return;
    setProcessing(true);
    setError('');

    try {
      const res = await fetch('/api/create-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service: plan.slug,
          amount: plan.price,
          currency: plan.currency,
          customerName: name,
          customerEmail: email,
          customerPhone: phone,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push(`/payment/success?id=${data.payment.id}`);
      } else {
        setError(data.error || 'Payment failed. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setProcessing(false);
    }
  };

  if (!plan) {
    return (
      <section className="section-padded" style={{ marginTop: '64px' }}>
        <div className="contact-success">
          <i className="fas fa-exclamation-triangle" style={{ color: '#e67e22' }}></i>
          <h3>No Service Selected</h3>
          <p>Please select a service plan to continue.</p>
          <Link href="/pricing" className="btn btn-primary">
            <i className="fas fa-arrow-left"></i> View Plans
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero page-hero--sm" style={{ background: '#1e2f23' }}>
        <div className="page-hero-overlay">
          <h1>Checkout</h1>
          <p>Complete your payment for {plan.title}</p>
        </div>
      </section>

      <section className="section-padded">
        <div className="checkout-grid">
          <div className="checkout-summary">
            <h3>Order Summary</h3>
            <div className="checkout-plan" style={{ '--accent': plan.color } as React.CSSProperties}>
              <i className={`fas ${plan.icon}`}></i>
              <div>
                <strong>{plan.title}</strong>
                <span>{formatPrice(plan.price)}{plan.period}</span>
              </div>
            </div>
            <div className="checkout-total">
              <span>Total</span>
              <strong>{formatPrice(plan.price)}</strong>
            </div>
            <p className="checkout-note">
              <i className="fas fa-lock"></i> Your payment is secure. We use encrypted transactions.
            </p>
          </div>

          <form className="checkout-form" onSubmit={handleSubmit}>
            <h3>Your Details</h3>

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input id="name" type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input id="phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+27 81 579 7317" />
              </div>
            </div>

            <h3 style={{ marginTop: '1.5rem' }}>Card Details</h3>
            <p className="checkout-note">
              <i className="fas fa-info-circle"></i> This is a demo — no real payment is processed. Use test card 4242 4242 4242 4242.
            </p>

            <div className="form-group">
              <label htmlFor="card">Card Number</label>
              <input id="card" type="text" required value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="4242 4242 4242 4242" maxLength={19} />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="expiry">Expiry Date</label>
                <input id="expiry" type="text" required value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} placeholder="MM/YY" maxLength={5} />
              </div>
              <div className="form-group">
                <label htmlFor="cvc">CVC</label>
                <input id="cvc" type="text" required value={cardCvc} onChange={(e) => setCardCvc(e.target.value)} placeholder="123" maxLength={4} />
              </div>
            </div>

            {error && <div className="checkout-error"><i className="fas fa-exclamation-circle"></i> {error}</div>}

            <button type="submit" className="btn btn-primary" disabled={processing} style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
              {processing ? (
                <><i className="fas fa-spinner fa-spin"></i> Processing...</>
              ) : (
                <><i className="fas fa-lock"></i> Pay {formatPrice(plan.price)}</>
              )}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <section className="section-padded" style={{ marginTop: '64px' }}>
        <div className="payment-status">
          <p>Loading...</p>
        </div>
      </section>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
