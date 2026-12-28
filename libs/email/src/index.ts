export type { EmailMessage, EmailProvider, RenderedEmail } from './contracts/email-provider.contract';
export { isEmailAvailable, isEmailDeliveryLive } from './config';
export { sendEmail } from './send-email';
export type { SendEmailResult } from './send-email';
export { passwordResetEmail } from './templates/password-reset.template';
export type { PasswordResetEmailInput } from './templates/password-reset.template';
