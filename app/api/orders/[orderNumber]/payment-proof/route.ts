import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { serverError } from '@/lib/api';
import { verifyOrderToken } from '@/lib/order-token';
import { RateLimiter, getClientIp } from '@/lib/rate-limit';
import { uploadImageBuffer } from '@/lib/upload-image';

const limiter = new RateLimiter(8, 15 * 60 * 1000);
const ORDER_NUMBER = /^WD-\d{1,9}$/i;

type RouteContext = { params: Promise<{ orderNumber: string }> };

/** Customer uploads a bank-transfer screenshot using the signed link token (?t=). */
export async function POST(request: NextRequest, { params }: RouteContext) {
  const ip = getClientIp(request);
  if (limiter.retryAfterSeconds(ip) > 0) {
    return NextResponse.json({ success: false, error: 'too_many' }, { status: 429 });
  }

  const orderNumber = decodeURIComponent((await params).orderNumber).toUpperCase();
  const token = request.nextUrl.searchParams.get('t') ?? '';
  if (!ORDER_NUMBER.test(orderNumber) || !verifyOrderToken(orderNumber, token)) {
    return NextResponse.json({ success: false, error: 'invalid_link' }, { status: 403 });
  }

  const formData = await request.formData().catch(() => null);
  const file = formData?.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ success: false, error: 'no_file' }, { status: 400 });
  }

  try {
    const order = await db.order.findUnique({
      where: { orderNumber },
      select: { id: true, paymentMethod: true, status: true },
    });
    if (!order) return NextResponse.json({ success: false, error: 'not_found' }, { status: 404 });
    if (order.paymentMethod !== 'BANK_TRANSFER') {
      return NextResponse.json({ success: false, error: 'not_bank_transfer' }, { status: 400 });
    }
    if (order.status === 'CANCELLED' || order.status === 'DELIVERED') {
      return NextResponse.json({ success: false, error: 'closed' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const url = await uploadImageBuffer(buffer, file.type, `whitediamond/payment-proofs/${orderNumber}`);

    const updated = await db.order.update({
      where: { id: order.id },
      data: { paymentProofUrl: url, paymentProofAt: new Date() },
      select: { paymentProofUrl: true, paymentProofAt: true },
    });

    limiter.hit(ip);
    return NextResponse.json({ success: true, data: { url: updated.paymentProofUrl, submittedAt: updated.paymentProofAt?.toISOString() } });
  } catch (err) {
    return serverError('payment-proof POST', err, 'Could not upload payment proof');
  }
}