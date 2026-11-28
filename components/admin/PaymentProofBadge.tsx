import { ImageIcon } from 'lucide-react';
import { Badge } from './ui';

export default function PaymentProofBadge({ uploaded, awaiting }: { uploaded: boolean; awaiting?: boolean }) {
  if (!uploaded) {
    if (!awaiting) return null;
    return (
      <Badge className="bg-[#FDECEC] text-brand-primary ring-1 ring-brand-primary/20">No screenshot yet</Badge>
    );
  }
  return (
    <Badge className="bg-brand-tint text-brand-secondary ring-1 ring-brand-secondary/25">
      <ImageIcon className="me-1 inline h-3 w-3" aria-hidden /> Payment uploaded
    </Badge>
  );
}