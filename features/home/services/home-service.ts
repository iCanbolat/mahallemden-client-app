import type { HomeFeedRequest, HomeFeedResponse } from '@/api/contracts/home';

export interface HomeService {
  getHomeFeed(payload?: HomeFeedRequest): Promise<HomeFeedResponse>;
}
