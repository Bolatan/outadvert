import { NextResponse } from 'next/server';
import { getCollection } from '@/lib/mongodb';
import { BILLBOARDS } from '@/lib/billboards';

export const dynamic = 'force-dynamic';

type InquiryBody = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  billboardId?: unknown;
  campaignGoal?: unknown;
  budget?: unknown;
  message?: unknown;
};

function str(v: unknown, max = 500): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export async function POST(request: Request) {
  let body: InquiryBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const name = str(body.name, 120);
  const email = str(body.email, 160);
  const phone = str(body.phone, 40);
  const company = str(body.company, 160);
  const billboardId = str(body.billboardId, 60);
  const campaignGoal = str(body.campaignGoal, 60);
  const budget = str(body.budget, 60);
  const message = str(body.message, 3000);

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: 'Please fill in your name, email and message.' },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  try {
    const col = await getCollection('inquiries');
    const result = await col.insertOne({
      name,
      email,
      phone,
      company,
      billboardId: BILLBOARDS.some((b) => b.id === billboardId) ? billboardId : '',
      campaignGoal,
      budget,
      message,
      status: 'new',
      createdAt: new Date(),
    });
    return NextResponse.json({ ok: true, id: result.insertedId.toString() }, { status: 201 });
  } catch (err) {
    console.error('Failed to save inquiry', err);
    return NextResponse.json(
      { error: 'We could not save your message right now. Please try again.' },
      { status: 500 }
    );
  }
}
