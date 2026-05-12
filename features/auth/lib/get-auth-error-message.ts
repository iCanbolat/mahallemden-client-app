import { AuthServiceError, type AuthServiceErrorCode } from '@/features/auth/services';

const errorMessageMap: Record<AuthServiceErrorCode, string> = {
  INVALID_CREDENTIALS: 'E-posta veya sifre bilgisi hatali.',
  EMAIL_ALREADY_IN_USE: 'Bu e-posta adresi zaten kullanimda.',
  OUT_OF_SERVICE_AREA: 'Bu bolgede su an hizmet veremiyoruz.',
  RATE_LIMITED: 'Cok fazla istek yaptin. Lutfen biraz bekle.',
  UNKNOWN: 'Beklenmeyen bir hata olustu. Lutfen tekrar dene.',
};

export function getAuthErrorMessage(error: unknown) {
  if (error instanceof AuthServiceError) {
    return errorMessageMap[error.code];
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return errorMessageMap.UNKNOWN;
}
