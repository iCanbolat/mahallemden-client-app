import { homeMockAdapter, HomeMockError } from '@/api/mock/home-mock-adapter';
import type { HomeFeedRequest, HomeFeedResponse } from '@/api/contracts/home';
import type { HomeService } from './home-service';
import { HomeServiceError, type HomeServiceErrorCode } from './errors';

function mapErrorCode(code: HomeMockError['code']): HomeServiceErrorCode {
  switch (code) {
    case 'RATE_LIMITED':
      return 'RATE_LIMITED';
    default:
      return 'UNKNOWN';
  }
}

function mapToHomeServiceError(error: unknown) {
  if (error instanceof HomeMockError) {
    return new HomeServiceError(mapErrorCode(error.code), error.message);
  }

  if (error instanceof Error) {
    return new HomeServiceError('UNKNOWN', error.message);
  }

  return new HomeServiceError('UNKNOWN', 'Beklenmeyen bir hata olustu.');
}

export class MockHomeService implements HomeService {
  async getHomeFeed(payload: HomeFeedRequest = {}): Promise<HomeFeedResponse> {
    try {
      return await homeMockAdapter.getHomeFeed(payload);
    } catch (error) {
      throw mapToHomeServiceError(error);
    }
  }
}
