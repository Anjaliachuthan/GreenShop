/**
 * Masks an email local-part for display, e.g. "johndoe@gmail.com" -> "j*****e@gmail.com".
 */
export function maskEmail(email: string): string {
  const trimmed = email.trim();
  const atIndex = trimmed.indexOf('@');
  if (atIndex <= 1) {
    return trimmed || 'j*****e@gmail.com';
  }
  const local = trimmed.slice(0, atIndex);
  const domain = trimmed.slice(atIndex);
  if (local.length === 2) {
    return `${local[0]}*${domain}`;
  }
  const stars = '*'.repeat(Math.max(3, local.length - 2));
  return `${local[0]}${stars}${local[local.length - 1]}${domain}`;
}
