import {
  forgotPasswordRequestSchema,
  forgotPasswordResponseSchema,
  loginRequestSchema,
  loginResponseSchema,
  registerRequestSchema,
  registerResponseSchema,
  serviceAreaCheckRequestSchema,
  serviceAreaCheckResponseSchema,
  type AuthUser,
  type ForgotPasswordRequest,
  type ForgotPasswordResponse,
  type LoginRequest,
  type LoginResponse,
  type RegisterRequest,
  type RegisterResponse,
  type ServiceAreaCheckRequest,
  type ServiceAreaCheckResponse,
} from '@/api/contracts/auth';

export type AuthMockErrorCode =
  | 'INVALID_CREDENTIALS'
  | 'EMAIL_ALREADY_IN_USE'
  | 'RATE_LIMITED'
  | 'UNKNOWN';

export class AuthMockError extends Error {
  readonly code: AuthMockErrorCode;

  constructor(code: AuthMockErrorCode, message: string) {
    super(message);
    this.name = 'AuthMockError';
    this.code = code;
  }
}

type MockUserRecord = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  password: string;
};

const mockUsers = new Map<string, MockUserRecord>([
  [
    'demo@mahallemden.com',
    {
      id: 'usr_demo',
      fullName: 'Demo Kullanici',
      email: 'demo@mahallemden.com',
      phone: '05000000000',
      password: '123456',
    },
  ],
]);

const supportedDistricts = new Set(['kadikoy', 'besiktas', 'sisli', 'atasehir', 'uskudar']);

function delay(ms = 500) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function toAuthUser(user: MockUserRecord): AuthUser {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
  };
}

function buildToken(seed: string) {
  return `mock_${seed}_${Math.random().toString(36).slice(2, 10)}`;
}

export const authMockAdapter = {
  async login(payload: LoginRequest): Promise<LoginResponse> {
    const parsed = loginRequestSchema.parse(payload);
    await delay(550);

    if (parsed.email.includes('error')) {
      throw new AuthMockError('UNKNOWN', 'Sunucuya ulasilamadi. Lutfen tekrar dene.');
    }

    const user = mockUsers.get(normalize(parsed.email));
    if (!user || user.password !== parsed.password) {
      throw new AuthMockError('INVALID_CREDENTIALS', 'E-posta veya sifre hatali.');
    }

    return loginResponseSchema.parse({
      accessToken: buildToken(user.id),
      refreshToken: buildToken(`${user.id}_refresh`),
      user: toAuthUser(user),
    });
  },

  async register(payload: RegisterRequest): Promise<RegisterResponse> {
    const parsed = registerRequestSchema.parse(payload);
    await delay(650);

    const emailKey = normalize(parsed.email);
    if (mockUsers.has(emailKey)) {
      throw new AuthMockError('EMAIL_ALREADY_IN_USE', 'Bu e-posta ile kayitli bir hesap var.');
    }

    const newUser: MockUserRecord = {
      id: `usr_${Date.now().toString(36)}`,
      fullName: parsed.fullName,
      email: parsed.email,
      phone: parsed.phone,
      password: parsed.password,
    };

    mockUsers.set(emailKey, newUser);

    return registerResponseSchema.parse({
      accessToken: buildToken(newUser.id),
      user: toAuthUser(newUser),
      requiresEmailVerification: false,
    });
  },

  async requestPasswordReset(payload: ForgotPasswordRequest): Promise<ForgotPasswordResponse> {
    const parsed = forgotPasswordRequestSchema.parse(payload);
    await delay(500);

    if (parsed.email.includes('throttle')) {
      throw new AuthMockError('RATE_LIMITED', 'Cok fazla istek gonderildi. Lutfen bekleyin.');
    }

    return forgotPasswordResponseSchema.parse({
      sent: true,
      cooldownSeconds: 60,
    });
  },

  async checkServiceArea(payload: ServiceAreaCheckRequest): Promise<ServiceAreaCheckResponse> {
    const parsed = serviceAreaCheckRequestSchema.parse(payload);
    await delay(450);

    const district = normalize(parsed.district);
    if (supportedDistricts.has(district)) {
      return serviceAreaCheckResponseSchema.parse({
        isSupported: true,
        message: 'Bolgeniz teslimata uygun.',
        etaMinutes: 25,
      });
    }

    return serviceAreaCheckResponseSchema.parse({
      isSupported: false,
      message: 'Bu bolgede henuz aktif degiliz.',
      nearestZone: 'Kadikoy',
    });
  },
};
