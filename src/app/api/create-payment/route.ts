import { NextRequest, NextResponse } from 'next/server';

const payments = new Map<string, {
  id: string;
  amount: number;
  currency: string;
  service: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
}>();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { service, amount, currency, customerName, customerEmail, customerPhone } = body;

    if (!service || !amount || !customerName || !customerEmail) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const id = `GZ-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    const payment = {
      id,
      amount,
      currency: currency || 'ZAR',
      service,
      customerName,
      customerEmail,
      customerPhone: customerPhone || '',
      status: 'completed' as const,
      createdAt: new Date().toISOString(),
    };

    payments.set(id, payment);

    return NextResponse.json({ success: true, payment }, { status: 200 });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request.' },
      { status: 400 }
    );
  }
}
