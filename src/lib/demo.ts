// Everything here is front-end only. Nothing is sent anywhere or stored.

export const fakeRequest = (ms = 1100) => new Promise((resolve) => setTimeout(resolve, ms));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(value: string) {
  if (!value.trim()) return "Enter your email address";
  if (!EMAIL_RE.test(value.trim())) return "That email address does not look right";
  return undefined;
}

export function validatePassword(value: string) {
  if (!value) return "Enter your password";
  if (value.length < 8) return "Use at least 8 characters";
  return undefined;
}

export function validateName(value: string) {
  if (!value.trim()) return "Enter your full name";
  if (value.trim().length < 2) return "Name is too short";
  return undefined;
}

export function firstName(fullName: string) {
  return fullName.trim().split(/\s+/)[0] ?? "";
}

export function nameFromEmail(email: string) {
  const local = email.split("@")[0] ?? "";
  const word = local.split(/[._-]/)[0] ?? "";
  return word ? word[0].toUpperCase() + word.slice(1) : "there";
}

export type DoneState = {
  kind: "signed-up" | "signed-in" | "exam";
  name: string;
  email?: string;
  via?: string;
};
