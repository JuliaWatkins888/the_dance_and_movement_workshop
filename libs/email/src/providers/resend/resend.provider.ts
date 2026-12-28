import type { EmailMessage, EmailProvider } from '../../contracts/email-provider.contract';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const REQUEST_TIMEOUT_MS = 10_000;

// Resend's REST API through fetch rather than its SDK: one POST, so no extra dependency to keep
// patched.
export const createResendProvider = (apiKey: string, from: string): EmailProvider => ({
  name: 'resend',
  send: async ({ to, subject, html, text, replyTo }: EmailMessage) => {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], subject, html, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    const body = (await response.json().catch(() => ({}))) as { id?: string; message?: string; name?: string };
    if (!response.ok || !body.id) {
      throw new Error(`Resend rejected the email (${response.status}${body.name ? ` ${body.name}` : ''}): ${body.message ?? 'no message'}`);
    }
    return { id: body.id };
  },
});
