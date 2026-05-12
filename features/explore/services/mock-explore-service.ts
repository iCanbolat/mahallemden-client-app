import { exploreMockAdapter, ExploreMockError } from '@/api/mock/explore-mock-adapter';
import type { ExploreSearchRequest, ExploreSearchResponse } from '@/api/contracts/explore';
import type { ExploreService } from './explore-service';
import { ExploreServiceError, type ExploreServiceErrorCode } from './errors';

function mapErrorCode(code: ExploreMockError['code']): ExploreServiceErrorCode {
  switch (code) {
    case 'RATE_LIMITED':
      return 'RATE_LIMITED';
    default:
      return 'UNKNOWN';
  }
}

function mapToExploreServiceError(error: unknown) {
  if (error instanceof ExploreMockError) {
    return new ExploreServiceError(mapErrorCode(error.code), error.message);
  }

  if (error instanceof Error) {
    return new ExploreServiceError('UNKNOWN', error.message);
  }

  return new ExploreServiceError('UNKNOWN', 'Beklenmeyen bir hata olustu.');
}

export class MockExploreService implements ExploreService {
  async search(payload: ExploreSearchRequest): Promise<ExploreSearchResponse> {
    try {
      return await exploreMockAdapter.search(payload);
    } catch (error) {
      throw mapToExploreServiceError(error);
    }
  }
}
