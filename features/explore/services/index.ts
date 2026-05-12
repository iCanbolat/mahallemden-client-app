import { MockExploreService } from './mock-explore-service';

export { ExploreServiceError } from './errors';
export type { ExploreServiceErrorCode } from './errors';
export type { ExploreService } from './explore-service';

export const exploreService = new MockExploreService();
