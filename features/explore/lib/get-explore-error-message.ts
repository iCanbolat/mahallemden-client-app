import { ExploreServiceError, type ExploreServiceErrorCode } from '@/features/explore/services';

const errorMessageMap: Record<ExploreServiceErrorCode, string> = {
  RATE_LIMITED: 'Kisa surede cok fazla arama yaptin. Lutfen bekle.',
  UNKNOWN: 'Explore verisi alinirken bir hata olustu.',
};

export function getExploreErrorMessage(error: unknown) {
  if (error instanceof ExploreServiceError) {
    return errorMessageMap[error.code];
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return errorMessageMap.UNKNOWN;
}
