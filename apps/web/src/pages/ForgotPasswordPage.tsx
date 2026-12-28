import { useState } from 'react';
import type { ReactNode } from 'react';
import { Box, Button, Input, Loader, Text, useNavigateWithTransition } from '@inithium/ui';
import { isRateLimitedError, RATE_LIMITED_MESSAGE, readApiError, useGetPasswordResetAvailabilityQuery, useRequestPasswordResetMutation } from '@inithium/api-client';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PageFrame = ({ children }: { readonly children: ReactNode }) => (
  <Box flex={{ direction: 'col', gap: 16, justify: 'center', align: 'center' }} padding={{ base: 32 }} className="w-full flex-1">
    <Text as="h1" textColor={{ color: 'surface', intensity: 100 }} className="text-3xl font-bold">
      Forgot password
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

export const ForgotPasswordPage = () => {
  const navigate = useNavigateWithTransition();
  const { data: availability, isLoading: isChecking } = useGetPasswordResetAvailabilityQuery();
  const [requestReset, { isLoading }] = useRequestPasswordResetMutation();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [sentMessage, setSentMessage] = useState<string | undefined>(undefined);

  const submit = async () => {
    if (!EMAIL_REGEX.test(email.trim())) {
      setEmailError('Please enter a valid email.');
      return;
    }
    setEmailError(undefined);
    try {
      const result = await requestReset({ email: email.trim() }).unwrap();
      setSentMessage(result.message);
    } catch (error) {
      setEmailError(isRateLimitedError(error) ? RATE_LIMITED_MESSAGE : readApiError(error).message);
    }
  };

  if (isChecking) {
    return (
      <PageFrame>
        <Loader variant="spinner" color={{ color: 'primary', intensity: 500 }} />
      </PageFrame>
    );
  }

  if (!availability?.available) {
    return (
      <PageFrame>
        <Text as="p" textColor={{ color: 'surface', intensity: 900 }}>
          Password reset by email isn’t available right now. Please contact the studio and we’ll reset it for you.
        </Text>
        <Button variant={{ kind: 'filled', color: 'primary' }} onClick={() => navigate('/contact')}>
          Contact the studio
        </Button>
      </PageFrame>
    );
  }

  if (sentMessage) {
    return (
      <PageFrame>
        <Text as="p" textColor={{ color: 'surface', intensity: 900 }}>
          {sentMessage}
        </Text>
        <Text as="p" textColor={{ color: 'surface', intensity: 700 }} className="text-sm">
          The link expires in an hour. Nothing arrived? Check your spam folder, or try again in a few minutes.
        </Text>
        <Button variant={{ kind: 'outlined', color: 'primary' }} onClick={() => navigate('/login')}>
          Back to sign in
        </Button>
      </PageFrame>
    );
  }

  return (
    <PageFrame>
      <Text as="p" textColor={{ color: 'surface', intensity: 800 }}>
        Enter the email you sign in with and we’ll send you a link to choose a new password.
      </Text>
      <Input
        label="Email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') void submit();
        }}
        error={Boolean(emailError)}
        helperText={emailError}
      />
      <Button variant={{ kind: 'filled', color: 'primary' }} onClick={submit} disabled={isLoading}>
        {isLoading ? 'Sending…' : 'Send reset link'}
      </Button>
      <Button variant={{ kind: 'link', color: 'accent' }} onClick={() => navigate('/login')}>
        Back to sign in
      </Button>
    </PageFrame>
  );
};

export default ForgotPasswordPage;
