export function normalizeSwissPhone(raw: string): string {
  let cleaned = raw.replace(/[\s().\/-]+/g, '');
  if (cleaned.startsWith('0041')) {
    cleaned = `+41${cleaned.slice(4)}`;
  }
  if (cleaned.startsWith('+410')) {
    cleaned = `+41${cleaned.slice(4)}`;
  }
  if (/^0(?!0)\d{9}$/.test(cleaned)) {
    cleaned = `+41${cleaned.slice(1)}`;
  }
  return cleaned;
}

export function isValidPhone(raw: string): boolean {
  const normalized = normalizeSwissPhone(raw);
  return /^\+41\d{9}$|^\+39\d{9,10}$/.test(normalized);
}
