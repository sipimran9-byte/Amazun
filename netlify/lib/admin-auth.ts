import { createHash } from 'node:crypto';
import { getUser } from '@netlify/identity';

export function isOwnerEmail(email?: string) {
  if (!email) return false;
  const fingerprint = createHash('sha256').update(email.trim().toLowerCase()).digest('hex');
  return fingerprint === 'f747646b454c6c2aaa92b8a18cde07c8e17d7424449600a5c2bf6441d79f461c';
}

export async function isAdmin() {
  const user = await getUser();
  return Boolean(user?.confirmedAt && isOwnerEmail(user.email));
}
