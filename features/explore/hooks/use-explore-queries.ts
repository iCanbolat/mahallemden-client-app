import { useQuery } from '@tanstack/react-query';

import type { ExploreSearchRequest, ExploreSearchResponse } from '@/api/contracts/explore';
import { exploreService, ExploreServiceError } from '@/features/explore/services';

export const exploreQueryKeys = {
  all: ['explore'] as const,
  search: (payload: ExploreSearchRequest) => [...exploreQueryKeys.all, 'search', payload] as const,
};

export function useExploreSearchQuery(payload: ExploreSearchRequest) {
  return useQuery<ExploreSearchResponse, ExploreServiceError>({
    queryKey: exploreQueryKeys.search(payload),
    queryFn: () => exploreService.search(payload),
  });
}
