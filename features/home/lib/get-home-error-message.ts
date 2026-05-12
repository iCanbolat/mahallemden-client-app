import { HomeServiceError, type HomeServiceErrorCode } from '@/features/home/services';

const errorMessageMap: Record<HomeServiceErrorCode, string> = {
  RATE_LIMITED: 'Cok fazla istek gonderdin. Lutfen biraz bekle.',
  UNKNOWN: 'Home verisi alinirken bir sorun olustu. Tekrar dene.',
};

export function getHomeErrorMessage(error: unknown) {
  if (error instanceof HomeServiceError) {
    return errorMessageMap[error.code];
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return errorMessageMap.UNKNOWN;
}
