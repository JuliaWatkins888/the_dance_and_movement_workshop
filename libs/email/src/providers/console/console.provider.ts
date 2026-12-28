import { randomUUID } from 'node:crypto';
import type { EmailMessage, EmailProvider } from '../../contracts/email-provider.contract';

// Development stand-in: prints the email (including any reset link) instead of sending it.
export const consoleEmailProvider: EmailProvider = {
  name: 'console',
  send: async ({ to, subject, text }: EmailMessage) => {
    console.log(`📧 [email not sent - no EMAIL_RESEND_API_KEY] To: ${to}\nSubject: ${subject}\n\n${text}\n`);
    return { id: `console-${randomUUID()}` };
  },
};
