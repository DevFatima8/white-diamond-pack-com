/**
 * Default values for the `settings` table. The seed inserts these only if the key
 * doesn't exist yet, so values changed later in the admin panel are never overwritten.
 *
 * All values are strings (the table is key → text). Amounts are whole PKR.
 * Empty social links = hidden on the site.
 */
export const SETTING_KEYS = {
  deliveryCharge: 'delivery_charge',
  freeDeliveryThreshold: 'free_delivery_threshold',
  bankDetails: 'bank_details',
  bankName: 'bank_name',
  bankAccountTitle: 'bank_account_title',
  bankAccountNumber: 'bank_account_number',
  bankIban: 'bank_iban',
  bankQrImage: 'bank_qr_image',
  whatsappNumber: 'whatsapp_number',
  contactPhone: 'contact_phone',
  contactEmail: 'contact_email',
  contactAddress: 'contact_address',
  socialFacebook: 'social_facebook',
  socialInstagram: 'social_instagram',
  socialLinkedin: 'social_linkedin',
  socialYoutube: 'social_youtube',
  socialTiktok: 'social_tiktok',
} as const;

export type SettingKey = (typeof SETTING_KEYS)[keyof typeof SETTING_KEYS];

export const DEFAULT_SETTINGS: Record<SettingKey, string> = {
  delivery_charge: '250',
  free_delivery_threshold: '15000',
  // DUMMY bank details — replace in Admin → Settings before going live.
  bank_name: 'Meezan Bank Ltd.',
  bank_account_title: 'White Diamond',
  bank_account_number: '0000-0000000000',
  bank_iban: 'PK00MEZN0000000000000000',
  bank_qr_image: '',
  bank_details: 'Transfer the exact order total and upload your payment screenshot on the order confirmation page.',
  whatsapp_number: '923216293333',
  contact_phone: '+92 321 6293333',
  contact_email: 'admin@whitediamondpack.com',
  contact_address: 'Hanif Garden No# 01, Sheikhupura Road, Faisalabad, Punjab, Pakistan',
  social_facebook: '',
  social_instagram: '',
  social_linkedin: '',
  social_youtube: '',
  social_tiktok: '',
};
