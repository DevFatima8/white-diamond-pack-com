'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { formatDateTime } from '@/lib/dates';
import OrderStatusSelect from './OrderStatusSelect';
import type { OrderStatus } from '@prisma/client';

export default function OrderPaymentProof({
  orderId,
  orderNumber,
  status,
  paymentMethod,
  proofUrl,
  proofAt,
}: {
  orderId: string;
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: 'COD' | 'BANK_TRANSFER';
  proofUrl: string | null;
  proofAt: Date | null;
}) {
  if (paymentMethod !== 'BANK_TRANSFER') return null;

  return (
    <div className="space-y-4">
      {proofUrl ? (
        <div className="overflow-hidden rounded-xl border border-brand-border bg-brand-surface">
          <p className="border-b border-brand-border px-4 py-2 text-xs font-semibold text-brand-muted">
            Payment screenshot{proofAt ? ` · uploaded ${formatDateTime(proofAt)}` : ''}
          </p>
          <Link href={proofUrl} target="_blank" rel="noreferrer" className="relative block aspect-[4/3] max-h-72 w-full bg-white">
            <Image src={proofUrl} alt="Customer payment proof" fill sizes="400px" className="object-contain p-2" />
          </Link>
          <a
            href={proofUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1 border-t border-brand-border py-2 text-xs font-semibold text-brand-secondary hover:underline"
          >
            Open full size <ExternalLink className="h-3 w-3" aria-hidden />
          </a>
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-brand-border bg-brand-surface px-4 py-3 text-sm text-brand-muted">
          No payment screenshot yet. The customer can upload one from their order confirmation link.
        </p>
      )}

      {proofUrl && status === 'PENDING' && (
        <p className="text-xs text-brand-muted">After the transfer matches the order total, set status to <strong>Confirmed</strong> below.</p>
      )}

      <OrderStatusSelect orderId={orderId} orderNumber={orderNumber} initial={status} />
    </div>
  );
}