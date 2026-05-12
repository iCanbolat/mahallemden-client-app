import { z } from 'zod';

export const emailSchema = z
  .string()
  .trim()
  .min(1, 'E-posta alani zorunludur.')
  .email('Lutfen gecerli bir e-posta girin.');

export const passwordSchema = z
  .string()
  .min(6, 'Sifre en az 6 karakter olmali.')
  .max(64, 'Sifre en fazla 64 karakter olabilir.');

export const phoneSchema = z
  .string()
  .trim()
  .min(10, 'Telefon numarasi en az 10 hane olmali.')
  .regex(/^[0-9+()\s-]+$/, 'Telefon numarasi formati gecersiz.');

export const loginRequestSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  rememberMe: z.boolean(),
});

export const registerRequestSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Ad soyad en az 2 karakter olmali.'),
    email: emailSchema,
    phone: phoneSchema,
    password: passwordSchema,
    passwordConfirm: z.string().min(1, 'Sifre tekrar alani zorunludur.'),
    consentAccepted: z.boolean(),
  })
  .superRefine((value, ctx) => {
    if (value.password !== value.passwordConfirm) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['passwordConfirm'],
        message: 'Sifre tekrari sifre ile ayni olmali.',
      });
    }

    if (!value.consentAccepted) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['consentAccepted'],
        message: 'Kayit icin sozlesme onayi zorunludur.',
      });
    }
  });

export const forgotPasswordRequestSchema = z.object({
  email: emailSchema,
});

export const onboardingPreferencesSchema = z.object({
  interests: z.array(z.string().trim().min(1)).min(1, 'En az bir tercih secmelisin.'),
});

export const onboardingAddressSchema = z.object({
  district: z.string().trim().min(2, 'Ilce alani zorunludur.'),
  neighborhood: z.string().trim().min(2, 'Mahalle alani zorunludur.'),
  addressLine: z.string().trim().min(6, 'Adres satiri en az 6 karakter olmali.'),
});

export const serviceAreaCheckRequestSchema = onboardingAddressSchema;

export const serviceAreaCheckResponseSchema = z.object({
  isSupported: z.boolean(),
  message: z.string(),
  etaMinutes: z.number().int().positive().optional(),
  nearestZone: z.string().optional(),
});

export const authUserSchema = z.object({
  id: z.string().min(1),
  fullName: z.string().min(1),
  email: emailSchema,
  phone: phoneSchema.optional(),
});

export const loginResponseSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1).optional(),
  user: authUserSchema,
});

export const registerResponseSchema = z.object({
  accessToken: z.string().min(1),
  user: authUserSchema,
  requiresEmailVerification: z.boolean().default(false),
});

export const forgotPasswordResponseSchema = z.object({
  sent: z.boolean(),
  cooldownSeconds: z.number().int().nonnegative(),
});

export type LoginRequest = z.infer<typeof loginRequestSchema>;
export type RegisterRequest = z.infer<typeof registerRequestSchema>;
export type ForgotPasswordRequest = z.infer<typeof forgotPasswordRequestSchema>;
export type OnboardingPreferencesInput = z.infer<typeof onboardingPreferencesSchema>;
export type OnboardingAddressInput = z.infer<typeof onboardingAddressSchema>;
export type ServiceAreaCheckRequest = z.infer<typeof serviceAreaCheckRequestSchema>;
export type ServiceAreaCheckResponse = z.infer<typeof serviceAreaCheckResponseSchema>;
export type LoginResponse = z.infer<typeof loginResponseSchema>;
export type RegisterResponse = z.infer<typeof registerResponseSchema>;
export type ForgotPasswordResponse = z.infer<typeof forgotPasswordResponseSchema>;
export type AuthUser = z.infer<typeof authUserSchema>;
