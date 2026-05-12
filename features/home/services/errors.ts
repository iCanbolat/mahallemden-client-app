export type HomeServiceErrorCode = 'RATE_LIMITED' | 'UNKNOWN';

export class HomeServiceError extends Error {
  readonly code: HomeServiceErrorCode;

  constructor(code: HomeServiceErrorCode, message: string) {
    super(message);
    this.name = 'HomeServiceError';
    this.code = code;
  }
}
