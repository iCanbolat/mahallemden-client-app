export type ExploreServiceErrorCode = 'RATE_LIMITED' | 'UNKNOWN';

export class ExploreServiceError extends Error {
  readonly code: ExploreServiceErrorCode;

  constructor(code: ExploreServiceErrorCode, message: string) {
    super(message);
    this.name = 'ExploreServiceError';
    this.code = code;
  }
}
