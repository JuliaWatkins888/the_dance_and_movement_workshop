import type { ApiResponse } from '@inithium/api-utils';
import { baseApi } from '../baseApi';

export interface ResetPasswordInput {
  token: string;
  password: string;
}

const unwrap = <T>(response: ApiResponse<T>): T => response.data;

// Unlike the legacy /auth/login and /auth/register, these routes use the {success, data} envelope.
export const passwordResetApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPasswordResetAvailability: builder.query<{ available: boolean }, void>({
      query: () => '/auth/password/reset-availability',
      transformResponse: unwrap<{ available: boolean }>,
    }),
    requestPasswordReset: builder.mutation<{ message: string }, { email: string }>({
      query: (body) => ({ url: '/auth/password/forgot', method: 'POST', body }),
      transformResponse: unwrap<{ message: string }>,
    }),
    resetPassword: builder.mutation<{ message: string }, ResetPasswordInput>({
      query: (body) => ({ url: '/auth/password/reset', method: 'POST', body }),
      transformResponse: unwrap<{ message: string }>,
    }),
    sendPasswordResetEmail: builder.mutation<{ sentTo: string }, string>({
      query: (userId) => ({ url: `/api/users/${encodeURIComponent(userId)}/password-reset-email`, method: 'POST' }),
      transformResponse: unwrap<{ sentTo: string }>,
    }),
  }),
});

export const {
  useGetPasswordResetAvailabilityQuery,
  useRequestPasswordResetMutation,
  useResetPasswordMutation,
  useSendPasswordResetEmailMutation,
} = passwordResetApi;
