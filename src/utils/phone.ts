export function normalizeSwissPhone(raw: string): string {
  let cleaned = raw.replace(/[\s().\/-]+/g, '');
  if (cleaned.startsWith('0041')) {
    cleaned = `+41${cleaned.slice(4)}`;
  }
  if (cleaned.startsWith('+410')) {
    cleaned = `+41${cleaned.slice(4)}`;
  }
  return cleaned;
}

export function isValidPhone(raw: string): boolean {
  const normalized = normalizeSwissPhone(raw);
  return /^\+?\d{9,15}$/.test(normalized);
}
