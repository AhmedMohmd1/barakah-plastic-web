// Validation utilities for forms
import { DETAILS_MAX_LENGTH } from './richText';

/** A message in src/i18n/locales (form.errors). Forms keep the key, not the text, so the message follows a language switch. */
export type FieldError = `form.errors.${'required' | 'nameRequired' | 'productRequired' | 'phoneRequired' | 'phoneFormat' | 'email' | 'number' | 'detailsTooLong'}`;

export interface ValidationError {
  [field: string]: FieldError;
}

export type FieldRule = 'required' | 'phone' | 'email' | 'number' | 'details' | 'optional';

/**
 * Convert Arabic-Indic and Persian digits to ASCII so buyers can type either, and
 * strip invisible bidi control marks (LRM/RLM/ALM, embeddings, isolates) that ride
 * along when a number is copied from WhatsApp or an Arabic-locale contacts app.
 */
export const normalizeDigits = (value: string): string =>
  value
    .replace(/[‎‏؜‪-‮⁦-⁩]/g, '')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));

const PHONE_FORMAT_ERROR: FieldError = 'form.errors.phoneFormat';

type ParsedPhone = { ok: true; canonical: string } | { ok: false; error: FieldError };

/**
 * Parse a phone number written by an Egyptian or international buyer.
 * Accepts: Egyptian mobiles (01[0125] + 8 digits), Egyptian landlines with area
 * code (e.g. 02xxxxxxxx, 03xxxxxxx), the +20 / 0020 country-code forms of both
 * (with or without the local leading 0, e.g. "+20 010…"), and other international
 * numbers written with + or 00 (10-15 digits, no leading 0).
 * Spaces, dashes, dots, brackets and invisible bidi marks are ignored.
 * `canonical` is 01XXXXXXXXX / 0XXXXXXXX for Egypt and +<digits> otherwise.
 */
export const parsePhone = (phone: string): ParsedPhone => {
  const raw = normalizeDigits(phone).trim();
  if (!raw) {
    return { ok: false, error: 'form.errors.phoneRequired' };
  }
  if (/[^\d\s+\-().]/.test(raw)) {
    return { ok: false, error: PHONE_FORMAT_ERROR };
  }

  const international = raw.startsWith('+') || raw.startsWith('00');
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);

  // Egyptian number written with the country code: 20 1012345678 / 20 01012345678 -> 01012345678
  if ((international || digits.length === 12) && digits.startsWith('20')) {
    digits = '0' + digits.slice(2).replace(/^0/, '');
  } else if (international) {
    return /^[1-9]\d{9,14}$/.test(digits)
      ? { ok: true, canonical: `+${digits}` }
      : { ok: false, error: PHONE_FORMAT_ERROR };
  }

  const isMobile = /^01[0125]\d{8}$/.test(digits);
  const isLandline = /^0[2-9]\d{7,8}$/.test(digits);
  return isMobile || isLandline ? { ok: true, canonical: digits } : { ok: false, error: PHONE_FORMAT_ERROR };
};

export const validatePhone = (phone: string): FieldError | null => {
  const parsed = parsePhone(phone);
  // `in` narrowing: the project compiles without strictNullChecks, where `ok` alone does not narrow.
  return 'error' in parsed ? parsed.error : null;
};

/** Canonical form for storage (falls back to the trimmed input if it does not parse). */
export const normalizePhone = (phone: string): string => {
  const parsed = parsePhone(phone);
  return 'canonical' in parsed ? parsed.canonical : phone.trim();
};

/** @deprecated kept for existing imports; use validatePhone. */
export const validateEgyptianPhone = validatePhone;

// Email validation
export const validateEmail = (email: string): FieldError | null => {
  if (!email.trim()) {
    return null; // Email is optional
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return 'form.errors.email';
  }

  return null;
};

export const validateRequired = (value: string): FieldError | null =>
  value.trim() ? null : 'form.errors.required';

// Number validation
export const validateNumber = (value: string): FieldError | null => {
  const v = normalizeDigits(value).trim();
  if (!v) {
    return null; // Number is optional
  }

  if (!/^\d+$/.test(v)) {
    return 'form.errors.number';
  }

  return null;
};

/** The details text may be long, never too long to arrive whole. */
export const validateDetails = (value: string): FieldError | null =>
  value.length > DETAILS_MAX_LENGTH ? 'form.errors.detailsTooLong' : null;

// Generic validation function
export const validateField = (value: string, fieldType: FieldRule): FieldError | null => {
  switch (fieldType) {
    case 'required':
      return validateRequired(value);
    case 'phone':
      return validatePhone(value);
    case 'email':
      return validateEmail(value);
    case 'number':
      return validateNumber(value);
    case 'details':
      return validateDetails(value);
    case 'optional':
    default:
      return null;
  }
};
