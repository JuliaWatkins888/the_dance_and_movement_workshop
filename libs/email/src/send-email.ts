import type { EmailProvider, RenderedEmail } from './contracts/email-provider.contract';
import { isEmailAvailable, readEmailConfig } from './config';
import { consoleEmailProvider } from './providers/console/console.provider';
import { createResendProvider } from './providers/resend/resend.provider';

export type SendEmailResult = { ok: true; id: string } | { ok: false; reason: 'not_configured' | 'failed' };

const activeProvider = (): EmailProvider | null => {
  const config = readEmailConfig();
  if (config.apiKey && config.from) return createResendProvider(config.apiKey, config.from);
  return isEmailAvailable() ? consoleEmailProvider : null;
};

// The one public send. Never throws: a failure is logged with the provider's error (never the
// body, which may hold a reset link) and returned, so each caller decides whether it matters.
export const sendEmail = async (email: RenderedEmail, to: string): Promise<SendEmailResult> => {
  const provider = activeProvider();
  if (!provider) {
    console.error(`❌ Email not sent ("${email.subject}"): EMAIL_RESEND_API_KEY and EMAIL_FROM are not set`);
    return { ok: false, reason: 'not_configured' };
  }
  const { replyTo } = readEmailConfig();
  try {
    const { id } = await provider.send({ to, ...email, ...(replyTo ? { replyTo } : {}) });
    return { ok: true, id };
  } catch (error) {
    console.error(`❌ Email not sent ("${email.subject}") via ${provider.name}:`, (error as Error).message);
    return { ok: false, reason: 'failed' };
  }
};
