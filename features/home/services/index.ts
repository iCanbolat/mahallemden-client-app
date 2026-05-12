import { MockHomeService } from './mock-home-service';

export { HomeServiceError } from './errors';
export type { HomeServiceErrorCode } from './errors';
export type { HomeService } from './home-service';

export const homeService = new MockHomeService();
