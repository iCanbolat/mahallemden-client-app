import { MockAuthService } from './mock-auth-service';

export { AuthServiceError } from './errors';
export type { AuthServiceErrorCode } from './errors';
export type { AuthService } from './auth-service';

export const authService = new MockAuthService();
