import { authMockAdapter, AuthMockError } from '@/api/mock/auth-mock-adapter';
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
import type { AuthService } from './auth-service';
import { AuthServiceError, type AuthServiceErrorCode } from './errors';

function mapErrorCode(code: AuthMockError['code']): AuthServiceErrorCode {
  switch (code) {
    case 'INVALID_CREDENTIALS':
      return 'INVALID_CREDENTIALS';
    case 'EMAIL_ALREADY_IN_USE':
      return 'EMAIL_ALREADY_IN_USE';
    case 'RATE_LIMITED':
      return 'RATE_LIMITED';
    default:
      return 'UNKNOWN';
  }
}

function mapToAuthServiceError(error: unknown) {
  if (error instanceof AuthMockError) {
    return new AuthServiceError(mapErrorCode(error.code), error.message);
  }

  if (error instanceof Error) {
    return new AuthServiceError('UNKNOWN', error.message);
  }

  return new AuthServiceError('UNKNOWN', 'Beklenmeyen bir hata olustu.');
}

export class MockAuthService implements AuthService {
  async login(payload: LoginRequest): Promise<LoginResponse> {
    try {
      return await authMockAdapter.login(payload);
    } catch (error) {
      throw mapToAuthServiceError(error);
    }
  }

  async register(payload: RegisterRequest): Promise<RegisterResponse> {
    try {
      return await authMockAdapter.register(payload);
    } catch (error) {
      throw mapToAuthServiceError(error);
    }
  }

  async requestPasswordReset(payload: ForgotPasswordRequest): Promise<ForgotPasswordResponse> {
    try {
      return await authMockAdapter.requestPasswordReset(payload);
    } catch (error) {
      throw mapToAuthServiceError(error);
    }
  }

  async checkServiceArea(payload: ServiceAreaCheckRequest): Promise<ServiceAreaCheckResponse> {
    try {
      return await authMockAdapter.checkServiceArea(payload);
    } catch (error) {
      throw mapToAuthServiceError(error);
    }
  }
}
