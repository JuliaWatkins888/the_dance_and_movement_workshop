import { Router } from 'express';
import type { Request, Response, Router as RouterType } from 'express';
import { asyncHandler, createSuccessResponse, ServiceUnavailableError, ValidationError } from '@inithium/api-utils';
import { getUserRepository } from '@inithium/db';
import { isEmailAvailable } from '@inithium/email';
import { forgotPasswordSchema, resetPasswordSchema } from '../schemas/auth.schema';
import { forgotPasswordAccountRateLimiter, forgotPasswordRateLimiter, passwordRateLimiter } from '../middleware/rateLimiters';
import { completePasswordReset, issuePasswordReset } from '../services/password-reset.service';

const router: RouterType = Router();

const FORGOT_RESPONSE = 'If an account uses that email, we’ve sent it a link to reset the password.';
const EMAIL_UNAVAILABLE = 'Password reset by email isn’t available right now. Please contact the studio.';

// Lets the login screens show "Forgot password?" only when an email can actually be sent.
router.get(
  '/auth/password/reset-availability',
  asyncHandler(async (_req: Request, res: Response) => {
    res.status(200).json(createSuccessResponse({ available: isEmailAvailable() }));
  }),
);

router.post(
  '/auth/password/forgot',
  forgotPasswordRateLimiter,
  forgotPasswordAccountRateLimiter,
  asyncHandler(async (req: Request, res: Response) => {
    const parsed = forgotPasswordSchema.safeParse(req.body);
    if (!parsed.success) throw ValidationError('Enter a valid email address', parsed.error.flatten());
    if (!isEmailAvailable()) throw ServiceUnavailableError(EMAIL_UNAVAILABLE);

    // Same answer and the same timing whether or not the account exists: the lookup and send run
    // after the response, so neither the message nor the delay reveals who has an account.
    res.status(200).json(createSuccessResponse({ message: FORGOT_RESPONSE }));
    void (async () => {
      const user = await getUserRepository().findByEmail(parsed.data.email);
      if (user) await issuePasswordReset(user);
    })().catch((error: unknown) => console.error('❌ Password reset request failed:', error));
  }),
);

router.post(
  '/auth/password/reset',
  passwordRateLimiter,
  asyncHandler(async (req: Request, res: Response) => {
    const parsed = resetPasswordSchema.safeParse(req.body);
    if (!parsed.success) throw ValidationError('Choose a password of at least 8 characters', parsed.error.flatten());
    if (!(await completePasswordReset(parsed.data.token, parsed.data.password))) {
      throw ValidationError('This reset link has expired or was already used. Request a new one.');
    }
    res.status(200).json(createSuccessResponse({ message: 'Your password has been changed. You can sign in now.' }));
  }),
);

export default router;
