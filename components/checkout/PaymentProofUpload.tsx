'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Check, ImagePlus, Loader2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { fill, translations } from '@/lib/i18n/translations';

const MAX_BYTES = 5 * 1024 * 1024;

export default function PaymentProofUpload({
  orderNumber,
  token,
  initialUrl,
}: {
  orderNumber: string;
  token: string;
  initialUrl: string | null;
}) {
  const { t } = useLanguage();
  const pp = t?.order.paymentProof ?? translations.en.order.paymentProof;
  const [url, setUrl] = useState(initialUrl);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const upload = async (file: File) => {
    if (file.size > MAX_BYTES) {
      setError(pp.tooLarge);
      return;
    }
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
      setError(pp.invalidType);
      return;
    }
    setUploading(true);
    setError('');
    try {
      const body = new FormData();
      body.set('file', file);
      const res = await fetch(`/api/orders/${encodeURIComponent(orderNumber)}/payment-proof?t=${encodeURIComponent(token)}`, {
        method: 'POST',
        body,
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.data?.url) {
        setUrl(json.data.url as string);
      } else if (res.status === 429) setError(pp.tooMany);
      else setError(pp.failed);
    } catch {
      setError(pp.failed);
    } finally {
      setUploading(false);
    }
  };

  if (url) {
    return (
      <section className="mt-6 rounded-2xl border border-brand-secondary/30 bg-brand-tint p-6">
        <p className="flex items-center gap-2 text-sm font-semibold text-brand-ink">
          <Check className="h-4 w-4 text-brand-secondary" aria-hidden /> {pp.received}
        </p>
        <p className="mt-1 text-xs text-brand-muted">{pp.awaitingVerify}</p>
        <a href={url} target="_blank" rel="noreferrer" className="mt-4 inline-block">
          <span className="relative block h-48 w-full max-w-xs overflow-hidden rounded-xl border border-brand-border bg-white">
            <Image src={url} alt="" fill sizes="(max-width: 320px) 100vw, 320px" className="object-contain" />
          </span>
        </a>
        <label className="mt-3 inline-flex cursor-pointer text-xs font-semibold text-brand-secondary hover:underline">
          {pp.replace}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            disabled={uploading}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void upload(f);
              e.target.value = '';
            }}
          />
        </label>
      </section>
    );
  }

  return (
    <section className="mt-6 rounded-2xl border-2 border-dashed border-brand-secondary/40 bg-white p-6">
      <h2 className="font-heading text-lg font-bold">{pp.title}</h2>
      <p className="mt-1 text-sm text-brand-muted">{fill(pp.subtitle, { number: orderNumber })}</p>
      <label className="mt-4 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-brand-border bg-brand-surface px-6 py-10 transition-colors hover:border-brand-secondary hover:bg-brand-tint">
        {uploading ? <Loader2 className="h-8 w-8 animate-spin text-brand-secondary" aria-hidden /> : <ImagePlus className="h-8 w-8 text-brand-secondary" aria-hidden />}
        <span className="text-sm font-semibold text-brand-ink">{uploading ? pp.uploading : pp.choose}</span>
        <span className="text-xs text-brand-muted">{pp.hint}</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          disabled={uploading}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void upload(f);
            e.target.value = '';
          }}
        />
      </label>
      {error && <p className="mt-2 text-sm text-brand-primary" role="alert">{error}</p>}
    </section>
  );
}