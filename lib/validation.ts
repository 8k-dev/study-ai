import type { Lang } from "@/lib/i18n/config";

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validateEmail(email: string, lang: Lang = "el"): string | undefined {
  const el = lang === "el";
  if (!email.trim()) return el ? "Συμπλήρωσε το email σου." : "Enter your email address.";
  if (!isValidEmail(email)) {
    return el ? "Συμπλήρωσε ένα έγκυρο email." : "Enter a valid email address.";
  }
  return undefined;
}

export function validatePassword(password: string, lang: Lang = "el"): string | undefined {
  const el = lang === "el";
  if (!password) return el ? "Συμπλήρωσε τον κωδικό πρόσβασης." : "Enter your password.";
  if (password.length < 8) {
    return el
      ? "Ο κωδικός πρόσβασης πρέπει να έχει τουλάχιστον 8 χαρακτήρες."
      : "Password must be at least 8 characters.";
  }
  return undefined;
}

export function validateRequired(
  value: string,
  field: string,
  lang: Lang = "el",
): string | undefined {
  if (!value.trim()) {
    return lang === "el" ? `Το πεδίο «${field}» είναι υποχρεωτικό.` : `${field} is required.`;
  }
  return undefined;
}

export function validateAccessCode(code: string, lang: Lang = "el"): string | undefined {
  const el = lang === "el";
  const cleaned = code.trim().toUpperCase();
  if (!cleaned) {
    return el ? "Συμπλήρωσε τον κωδικό πρόσβασης του σχολείου." : "Enter your school access code.";
  }
  if (!/^[A-Z0-9]{6}$/.test(cleaned)) {
    return el
      ? "Οι κωδικοί πρόσβασης έχουν 6 χαρακτήρες, για παράδειγμα ATHENS."
      : "Access codes are 6 characters, for example ATHENS.";
  }
  return undefined;
}

export function normaliseAccessCode(code: string) {
  return code.replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 6);
}
