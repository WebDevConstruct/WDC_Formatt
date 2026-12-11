// lib/age.ts
export const MIN_AGE = 15;
export function ageOn(dob: Date, today = new Date()) {
  let a = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) a--;
  return a;
}
export function ageCategory(dob: Date) {
  const a = ageOn(dob);
  if (a < MIN_AGE) return "BLOCKED" as const;
  return a < 18 ? ("MINOR" as const) : ("ADULT" as const);
}
export const LEGAL_VERSION = "2026-12-11";