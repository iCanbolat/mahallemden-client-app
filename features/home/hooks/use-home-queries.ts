import { useQuery } from '@tanstack/react-query';

import type { HomeFeedRequest, HomeFeedResponse } from '@/api/contracts/home';
import { homeService, HomeServiceError } from '@/features/home/services';

export const homeQueryKeys = {
  all: ['home'] as const,
  feed: (payload: HomeFeedRequest) => [...homeQueryKeys.all, 'feed', payload] as const,
};

export function useHomeFeedQuery(payload: HomeFeedRequest = {}) {
  return useQuery<HomeFeedResponse, HomeServiceError>({
    queryKey: homeQueryKeys.feed(payload),
    queryFn: () => homeService.getHomeFeed(payload),
  });
}
