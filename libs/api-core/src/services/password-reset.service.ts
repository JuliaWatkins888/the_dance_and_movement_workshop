import { createHash, randomBytes } from 'node:crypto';
import { hashPassword } from '@inithium/auth';
import { getPasswordResetTokenRepository, getSetting, revokeUserSessions, updateUser } from '@inithium/db';
import type { UserEntity } from '@inithium/db';
import { passwordResetEmail, sendEmail } from '@inithium/email';
import type { SendEmailResult } from '@inithium/email';

export const RESET_TOKEN_LIFETIME_MINUTES = 60;
export const RESET_PASSWORD_PATH = '/reset-password';
const FALLBACK_BRAND_NAME = 'The studio';

const hashToken = (token: string): string => createHash('sha256').update(token).digest('hex');

// Where reset links point. PUBLIC_WEB_URL wins; otherwise the first WEB_ORIGIN, which on a
// deployed API is the site itself.
const resolveWebBaseUrl = (): string => {
  const explicit = process.env['PUBLIC_WEB_URL']?.trim();
  const firstOrigin = (process.env['WEB_ORIGIN'] ?? '').split(',')[0]?.trim();
  return (explicit || firstOrigin || 'http://localhost:5173').replace(/\/$/, '');
};

const loadBrandName = async (): Promise<string> => {
  const setting = await getSetting('app.name');
  return setting?.type === 'string' && setting.value.trim() ? setting.value.trim() : FALLBACK_BRAND_NAME;
};

// Retires any earlier link, then emails a fresh one. Only the token's hash is stored.
export const issuePasswordReset = async (user: UserEntity): Promise<SendEmailResult> => {
  const now = new Date();
  const tokens = getPasswordResetTokenRepository();
  await tokens.invalidateForUser(user.id, now);

  const token = randomBytes(32).toString('base64url');
  await tokens.create({
    userId: user.id,
    tokenHash: hashToken(token),
    expiresAt: new Date(now.getTime() + RESET_TOKEN_LIFETIME_MINUTES * 60_000),
  });

  const resetUrl = `${resolveWebBaseUrl()}${RESET_PASSWORD_PATH}?${new URLSearchParams({ token })}`;
  const email = passwordResetEmail({
    brandName: await loadBrandName(),
    firstName: user.firstName,
    resetUrl,
    expiresInMinutes: RESET_TOKEN_LIFETIME_MINUTES,
  });
  return sendEmail(email, user.email);
};

// False when the link is unknown, expired or already used. On success every session the user had
// is signed out, so a reset also locks out whoever may have been using the old password.
export const completePasswordReset = async (token: string, newPassword: string): Promise<boolean> => {
  const now = new Date();
  const tokens = getPasswordResetTokenRepository();
  const consumed = await tokens.consume(hashToken(token), now);
  if (!consumed) return false;

  const updated = await updateUser(consumed.userId, { passwordHash: await hashPassword(newPassword) });
  if (!updated) return false;
  await tokens.invalidateForUser(consumed.userId, now);
  await revokeUserSessions(consumed.userId);
  return true;
};
