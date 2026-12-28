import { useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Box, Button, PasswordInput, Text, useNavigateWithTransition } from '@inithium/ui';
import { isRateLimitedError, RATE_LIMITED_MESSAGE, readApiError, useResetPasswordMutation } from '@inithium/api-client';

const MIN_PASSWORD_LENGTH = 8;

interface FieldErrors {
  password?: string;
  confirm?: string;
}

const validate = (password: string, confirm: string): FieldErrors => ({
  ...(password.length < MIN_PASSWORD_LENGTH ? { password: `Use at least ${MIN_PASSWORD_LENGTH} characters.` } : {}),
  ...(confirm !== password ? { confirm: 'The passwords don’t match.' } : {}),
});

const PageFrame = ({ children }: { readonly children: ReactNode }) => (
  <Box flex={{ direction: 'col', gap: 16, justify: 'center', align: 'center' }} padding={{ base: 32 }} className="w-full flex-1">
    <Text as="h1" textColor={{ color: 'surface', intensity: 100 }} className="text-3xl font-bold">
      Choose a new password
    </Text>
    <Box
      flex={{ direction: 'col', gap: 24, align: 'stretch' }}
      bgColor={{ color: 'surface', intensity: 100 }}
      padding={{ base: 32 }}
      className="w-[95%] md:w-2/3 lg:w-1/3 rounded"
    >
      {children}
    </Box>
  </Box>
);

export const ResetPasswordPage = () => {
  const navigate = useNavigateWithTransition();
  const token = new URLSearchParams(useLocation().search).get('token') ?? '';
  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [linkError, setLinkError] = useState<string | undefined>(undefined);
  const [isDone, setIsDone] = useState(false);

  const submit = async () => {
    const errors = validate(password, confirm);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;
    try {
      await resetPassword({ token, password }).unwrap();
      setIsDone(true);
    } catch (error) {
      if (isRateLimitedError(error)) setFieldErrors({ password: RATE_LIMITED_MESSAGE });
      else setLinkError(readApiError(error, 'This reset link didn’t work. Request a new one.').message);
    }
  };

  if (!token || linkError) {
    return (
      <PageFrame>
        <Text as="p" textColor={{ color: 'surface', intensity: 900 }}>
          {linkError ?? 'This reset link is incomplete. Open the link from your email again, or request a new one.'}
        </Text>
        <Button variant={{ kind: 'filled', color: 'primary' }} onClick={() => navigate('/forgot-password')}>
          Request a new link
        </Button>
      </PageFrame>
    );
  }

  if (isDone) {
    return (
      <PageFrame>
        <Text as="p" textColor={{ color: 'surface', intensity: 900 }}>
          Your password has been changed. Any device that was signed in has been signed out.
        </Text>
        <Button variant={{ kind: 'filled', color: 'primary' }} onClick={() => navigate('/login')}>
          Sign in
        </Button>
      </PageFrame>
    );
  }

  return (
    <PageFrame>
      <PasswordInput
        label="New password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        error={Boolean(fieldErrors.password)}
        helperText={fieldErrors.password ?? `At least ${MIN_PASSWORD_LENGTH} characters.`}
      />
      <PasswordInput
        label="Confirm new password"
        required
        value={confirm}
        onChange={(event) => setConfirm(event.target.value)}
        error={Boolean(fieldErrors.confirm)}
        helperText={fieldErrors.confirm}
      />
      <Button variant={{ kind: 'filled', color: 'primary' }} onClick={submit} disabled={isLoading}>
        {isLoading ? 'Saving…' : 'Save new password'}
      </Button>
    </PageFrame>
  );
};

export default ResetPasswordPage;
