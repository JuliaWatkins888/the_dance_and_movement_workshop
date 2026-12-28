import type { RenderedEmail } from '../contracts/email-provider.contract';
import { escapeHtml, renderEmailLayout } from './layout';

export interface PasswordResetEmailInput {
  readonly brandName: string;
  readonly firstName: string;
  readonly resetUrl: string;
  readonly expiresInMinutes: number;
}

export const passwordResetEmail = ({ brandName, firstName, resetUrl, expiresInMinutes }: PasswordResetEmailInput): RenderedEmail => {
  const subject = `Reset your ${brandName} password`;
  const lifetime = `${expiresInMinutes} minutes`;
  return {
    subject,
    text: [
      `Hi ${firstName},`,
      '',
      `Someone asked to reset the password for your ${brandName} account. To choose a new password, open this link:`,
      resetUrl,
      '',
      `The link works once and expires in ${lifetime}.`,
      `If you didn't ask for this, you can ignore this email. Your password won't change.`,
    ].join('\n'),
    html: renderEmailLayout({
      brandName,
      heading: 'Reset your password',
      bodyHtml: `<p style="margin:0 0 12px;">Hi ${escapeHtml(firstName)},</p><p style="margin:0;">Someone asked to reset the password for your ${escapeHtml(brandName)} account. Click the button to choose a new one.</p>`,
      button: { label: 'Choose a new password', url: resetUrl },
      footnoteHtml: `The link works once and expires in ${escapeHtml(lifetime)}. If you didn’t ask for this, you can ignore this email. Your password won’t change.<br><br>Button not working? Paste this into your browser:<br><span style="word-break:break-all;">${escapeHtml(resetUrl)}</span>`,
    }),
  };
};
