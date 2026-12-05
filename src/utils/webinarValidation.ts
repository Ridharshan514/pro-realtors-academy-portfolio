export interface WebinarFormInput {
  firstName: string;
  lastName: string;
  email: string;
  whatsapp: string;
}

export type WebinarFormErrors = Record<string, string>;

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function extractDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function formatSriLankaWhatsApp(value: string): string {
  return `+94${extractDigits(value)}`;
}

export function validateWebinarForm(input: WebinarFormInput): WebinarFormErrors {
  const errors: WebinarFormErrors = {};

  if (!input.firstName.trim()) {
    errors.firstName = "First name is required";
  }

  if (!input.lastName.trim()) {
    errors.lastName = "Last name is required";
  }

  if (!input.email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_PATTERN.test(input.email)) {
    errors.email = "Enter a valid email address";
  }

  const digits = extractDigits(input.whatsapp);
  if (!digits) {
    errors.whatsapp = "WhatsApp number is required";
  } else if (digits.length < 9) {
    errors.whatsapp = "Enter at least 9 digits";
  }

  return errors;
}

export function calculateCountdown(targetMs: number, nowMs: number): CountdownParts {
  const diff = Math.max(0, targetMs - nowMs);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}
