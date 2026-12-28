import { z } from 'zod';

const emailEnvSchema = z.object({
  EMAIL_RESEND_API_KEY: z.string().min(1).optional(),
  // e.g. "The Dance and Movement Workshop <no-reply@example.com>" - the domain must be verified in Resend.
  EMAIL_FROM: z.string().min(3).optional(),
  EMAIL_REPLY_TO: z.email().optional(),
});

const blankToUndefined = (value: string | undefined): string | undefined => (value && value.trim() ? value.trim() : undefined);

export interface EmailConfig {
  readonly apiKey?: string;
  readonly from?: string;
  readonly replyTo?: string;
}

export const readEmailConfig = (): EmailConfig => {
  const parsed = emailEnvSchema.parse({
    EMAIL_RESEND_API_KEY: blankToUndefined(process.env['EMAIL_RESEND_API_KEY']),
    EMAIL_FROM: blankToUndefined(process.env['EMAIL_FROM']),
    EMAIL_REPLY_TO: blankToUndefined(process.env['EMAIL_REPLY_TO']),
  });
  return {
    ...(parsed.EMAIL_RESEND_API_KEY ? { apiKey: parsed.EMAIL_RESEND_API_KEY } : {}),
    ...(parsed.EMAIL_FROM ? { from: parsed.EMAIL_FROM } : {}),
    ...(parsed.EMAIL_REPLY_TO ? { replyTo: parsed.EMAIL_REPLY_TO } : {}),
  };
};

const isProduction = (): boolean => process.env['NODE_ENV'] === 'production';

// Outside production a missing key falls back to logging emails, so local work needs no account.
export const isEmailDeliveryLive = (): boolean => {
  const config = readEmailConfig();
  return Boolean(config.apiKey && config.from);
};

export const isEmailAvailable = (): boolean => isEmailDeliveryLive() || !isProduction();
