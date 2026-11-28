'use client';

import Image from 'next/image';
import type { BankTransferDisplay } from '@/lib/bank';

export default function BankTransferInfo({ display, heading, hint }: { display: BankTransferDisplay; heading?: string; hint?: string }) {
  if (!display.lines.length && !display.qrImageUrl && !display.extraNotes) return null;

  return (
    <div className="mt-3 space-y-3 rounded-xl border border-brand-border bg-brand-tint p-5 text-sm text-brand-ink">
      {heading && <p className="font-semibold">{heading}</p>}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {display.qrImageUrl && (
          <div className="mx-auto shrink-0 sm:mx-0">
            <div className="relative h-40 w-40 overflow-hidden rounded-xl border border-brand-border bg-white p-2 shadow-sm">
              <Image src={display.qrImageUrl} alt="" fill sizes="160px" className="object-contain" />
            </div>
            <p className="mt-1 text-center text-[11px] text-brand-muted">Scan to pay</p>
          </div>
        )}
        <div className="min-w-0 flex-1 space-y-1">
          {display.lines.map((line) => (
            <p key={line} className="whitespace-pre-line" dir="ltr">
              {line}
            </p>
          ))}
          {display.extraNotes && display.lines.length > 0 && <p className="mt-2 text-xs text-brand-muted">{display.extraNotes}</p>}
          {display.extraNotes && display.lines.length === 0 && <p className="whitespace-pre-line text-xs text-brand-muted">{display.extraNotes}</p>}
        </div>
      </div>
      {hint && <p className="text-xs text-brand-muted">{hint}</p>}
    </div>
  );
}