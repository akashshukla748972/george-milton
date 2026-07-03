import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  return NextResponse.json({ status: 'ok', service: 'george-and-milton' });
}

export async function POST(request, { params }) {
  try {
    const body = await request.json().catch(() => ({}));
    return NextResponse.json({ received: true, body });
  } catch (err) {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  }
}
