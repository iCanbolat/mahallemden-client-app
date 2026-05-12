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

export interface AuthService {
  login(payload: LoginRequest): Promise<LoginResponse>;
  register(payload: RegisterRequest): Promise<RegisterResponse>;
  requestPasswordReset(payload: ForgotPasswordRequest): Promise<ForgotPasswordResponse>;
  checkServiceArea(payload: ServiceAreaCheckRequest): Promise<ServiceAreaCheckResponse>;
}
