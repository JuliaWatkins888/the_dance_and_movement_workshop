// A single-use, short-lived password reset link. Only the SHA-256 hash of the token is stored, so
// a database read never yields a working link.
export interface PasswordResetTokenEntity {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  usedAt?: Date;
  createdAt: Date;
}

export type CreatePasswordResetTokenInput = Pick<PasswordResetTokenEntity, 'userId' | 'tokenHash' | 'expiresAt'>;

export interface PasswordResetTokenRepository {
  create: (input: CreatePasswordResetTokenInput) => Promise<PasswordResetTokenEntity>;
  // Atomically marks an unused, unexpired token as used and returns it; null when the token is
  // unknown, expired or already used. One atomic step, so two clicks can't both reset.
  consume: (tokenHash: string, now: Date) => Promise<PasswordResetTokenEntity | null>;
  // Retires every still-unused token for the user (a newer request or a completed reset).
  invalidateForUser: (userId: string, now: Date) => Promise<void>;
}
