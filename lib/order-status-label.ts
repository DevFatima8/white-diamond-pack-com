import type { OrderStatus, PaymentMethod } from '@prisma/client';
import type { Translations } from '@/lib/i18n/translations';

export function customerOrderStatusLabel(
  t: Translations['order'],
  status: OrderStatus,
  paymentMethod: PaymentMethod,
  hasPaymentProof: boolean,
): string {
  if (status === 'PENDING') {
    if (paymentMethod === 'COD') return t.pendingStatus.cod;
    if (hasPaymentProof) return t.pendingStatus.bankProof;
    return t.pendingStatus.bank;
  }
  return t.statuses[status];
}