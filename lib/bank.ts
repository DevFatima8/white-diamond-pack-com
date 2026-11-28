import type { Settings } from '@/lib/settings';

export interface BankTransferDisplay {
  lines: string[];
  qrImageUrl: string | null;
  extraNotes: string;
}

/** Bank transfer block shown at checkout and on the order confirmation page. */
export function getBankTransferDisplay(settings: Settings): BankTransferDisplay {
  const lines: string[] = [];
  if (settings.bank_name.trim()) lines.push(settings.bank_name.trim());
  if (settings.bank_account_title.trim()) lines.push(settings.bank_account_title.trim());
  if (settings.bank_account_number.trim()) lines.push(settings.bank_account_number.trim());
  if (settings.bank_iban.trim()) lines.push(`IBAN: ${settings.bank_iban.trim()}`);
  if (lines.length === 0 && settings.bank_details.trim()) lines.push(...settings.bank_details.trim().split('\n').filter(Boolean));

  const qr = settings.bank_qr_image.trim();
  return {
    lines,
    qrImageUrl: qr || null,
    extraNotes: settings.bank_details.trim(),
  };
}

export function formatBankTransferText(display: BankTransferDisplay): string {
  const parts = [...display.lines];
  if (display.extraNotes && display.lines.length > 0) parts.push('', display.extraNotes);
  else if (display.extraNotes) parts.push(display.extraNotes);
  return parts.join('\n');
}