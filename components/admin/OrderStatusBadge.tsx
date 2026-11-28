import type { OrderStatus, PaymentMethod } from '@prisma/client';
import { ORDER_STATUS_META, adminOrderStatusLabel } from '@/lib/orders';
import { Badge } from './ui';

/** Status pill. Colour + text label, never colour alone. */
export default function OrderStatusBadge({
  status,
  paymentMethod,
  hasPaymentProof,
}: {
  status: OrderStatus;
  paymentMethod?: PaymentMethod;
  hasPaymentProof?: boolean;
}) {
  const meta = ORDER_STATUS_META[status];
  const label =
    paymentMethod != null
      ? adminOrderStatusLabel({ status, paymentMethod, hasPaymentProof: !!hasPaymentProof })
      : meta.label;
  return <Badge className={meta.badge}>{label}</Badge>;
}
