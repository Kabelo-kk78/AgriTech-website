import Link from 'next/link';

export default function PaymentCancelPage() {
  return (
    <section className="section-padded" style={{ marginTop: '64px' }}>
      <div className="payment-status">
        <div className="payment-status-icon cancelled">
          <i className="fas fa-times-circle"></i>
        </div>
        <h1>Payment Cancelled</h1>
        <p>Your payment was not processed. No charges have been made.</p>

        <div className="payment-status-actions">
          <Link href="/pricing" className="btn btn-primary">
            <i className="fas fa-arrow-left"></i> Back to Pricing
          </Link>
          <Link href="/contact" className="btn btn-outline-green">
            <i className="fas fa-envelope"></i> Need Help?
          </Link>
        </div>
      </div>
    </section>
  );
}
