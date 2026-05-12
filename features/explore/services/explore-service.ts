import type { ExploreSearchRequest, ExploreSearchResponse } from '@/api/contracts/explore';

export interface ExploreService {
  search(payload: ExploreSearchRequest): Promise<ExploreSearchResponse>;
}
