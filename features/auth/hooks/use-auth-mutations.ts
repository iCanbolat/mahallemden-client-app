import { useMutation } from '@tanstack/react-query';

import type {
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  ServiceAreaCheckRequest,
  ServiceAreaCheckResponse,
} from '@/api/contracts/auth';
import { setApiAuthTokens } from '@/api/client/fetch-client';
import { authService, AuthServiceError } from '@/features/auth/services';

export function useLoginMutation() {
  return useMutation<LoginResponse, AuthServiceError, LoginRequest>({
    mutationFn: async (payload) => {
      const response = await authService.login(payload);
      await setApiAuthTokens({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
      });

      return response;
    },
  });
}

export function useRegisterMutation() {
  return useMutation<RegisterResponse, AuthServiceError, RegisterRequest>({
    mutationFn: async (payload) => {
      const response = await authService.register(payload);
      await setApiAuthTokens({
        accessToken: response.accessToken,
      });

      return response;
    },
  });
}

export function useForgotPasswordMutation() {
  return useMutation<ForgotPasswordResponse, AuthServiceError, ForgotPasswordRequest>({
    mutationFn: (payload) => authService.requestPasswordReset(payload),
  });
}

export function useServiceAreaCheckMutation() {
  return useMutation<ServiceAreaCheckResponse, AuthServiceError, ServiceAreaCheckRequest>({
    mutationFn: (payload) => authService.checkServiceArea(payload),
  });
}
