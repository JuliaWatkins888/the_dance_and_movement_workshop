import type { Model } from 'mongoose';
import type {
  CreatePasswordResetTokenInput,
  PasswordResetTokenEntity,
  PasswordResetTokenRepository,
} from '../../contracts/password-reset-token.contract';
import type { PasswordResetTokenDocument } from '../../schemas/password-reset-token.schema';

const toEntity = (doc: PasswordResetTokenDocument): PasswordResetTokenEntity => ({
  id: doc._id.toString(),
  userId: doc.userId,
  tokenHash: doc.tokenHash,
  expiresAt: doc.expiresAt,
  ...(doc.usedAt ? { usedAt: doc.usedAt } : {}),
  createdAt: doc.createdAt,
});

export const createMongoPasswordResetTokenRepository = (model: Model<PasswordResetTokenDocument>): PasswordResetTokenRepository => ({
  create: async (input: CreatePasswordResetTokenInput) => toEntity(await model.create(input)),
  consume: async (tokenHash: string, now: Date) => {
    const doc = await model
      .findOneAndUpdate({ tokenHash, usedAt: { $exists: false }, expiresAt: { $gt: now } }, { $set: { usedAt: now } }, { new: true })
      .exec();
    return doc ? toEntity(doc) : null;
  },
  invalidateForUser: async (userId: string, now: Date) => {
    await model.updateMany({ userId, usedAt: { $exists: false } }, { $set: { usedAt: now } }).exec();
  },
});
