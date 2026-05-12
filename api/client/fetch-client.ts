import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, { AxiosHeaders, type AxiosRequestHeaders, type InternalAxiosRequestConfig } from 'axios';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface ApiAuthTokens {
  accessToken: string;
  refreshToken?: string;
}

export interface ApiAuthClientConfig {
  baseUrl?: string;
  refreshPath?: string;
  authScheme?: string;
  enableTokenPersistence?: boolean;
}

export interface FetchClientOptions<TRequestBody = unknown> {
  baseUrl?: string;
  path: string;
  method?: HttpMethod;
  headers?: Record<string, string>;
  body?: TRequestBody;
  signal?: AbortSignal;
  auth?: {
    requiresAuth?: boolean;
    retryOnUnauthorized?: boolean;
  };
}

export class ApiClientError extends Error {
  readonly status: number;
  readonly responseBody: unknown;

  constructor(message: string, status: number, responseBody: unknown) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.responseBody = responseBody;
  }
}

type InternalRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
  _skipAuthRefresh?: boolean;
};

const ACCESS_TOKEN_STORAGE_KEY = '@mahallemden/access-token';
const REFRESH_TOKEN_STORAGE_KEY = '@mahallemden/refresh-token';

const HEADER_SKIP_AUTH = 'x-api-skip-auth';
const HEADER_SKIP_AUTH_REFRESH = 'x-api-skip-auth-refresh';

const apiClient = axios.create();

const authRuntime: Required<Omit<ApiAuthClientConfig, 'baseUrl'>> & { baseUrl?: string } = {
  baseUrl: undefined,
  refreshPath: '/auth/refresh',
  authScheme: 'Bearer',
  enableTokenPersistence: true,
};

let cachedTokens: ApiAuthTokens | null = null;
let hasHydratedTokens = false;
let hydrationPromise: Promise<ApiAuthTokens | null> | null = null;
let refreshPromise: Promise<ApiAuthTokens | null> | null = null;
let isStorageSupported = true;
let hasWarnedStorageUnavailable = false;

function markStorageUnavailable(error: unknown) {
  isStorageSupported = false;

  if (!hasWarnedStorageUnavailable && __DEV__) {
    console.warn('[api] AsyncStorage unavailable. Token persistence disabled for this session.', error);
  }

  hasWarnedStorageUnavailable = true;
}

function isTokenPersistenceEnabled() {
  return authRuntime.enableTokenPersistence && isStorageSupported;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isAbsoluteUrl(url: string) {
  return /^https?:\/\//i.test(url);
}

function getHeaderValue(headers: InternalAxiosRequestConfig['headers'], key: string) {
  if (!headers) {
    return undefined;
  }

  if (headers instanceof AxiosHeaders) {
    const value = headers.get(key);
    if (Array.isArray(value)) {
      return value.join(',');
    }

    return typeof value === 'string' ? value : undefined;
  }

  const requestHeaders = headers as AxiosRequestHeaders;
  const rawValue = (requestHeaders[key] ?? requestHeaders[key.toLowerCase()]) as unknown;

  if (Array.isArray(rawValue)) {
    return rawValue.join(',');
  }

  return typeof rawValue === 'string' ? rawValue : undefined;
}

function removeHeader(headers: InternalAxiosRequestConfig['headers'], key: string) {
  if (!headers) {
    return;
  }

  if (headers instanceof AxiosHeaders) {
    headers.delete(key);
    return;
  }

  const requestHeaders = headers as AxiosRequestHeaders;
  delete requestHeaders[key];
  delete requestHeaders[key.toLowerCase()];
}

function readBooleanHeader(headers: InternalAxiosRequestConfig['headers'], key: string) {
  const rawValue = getHeaderValue(headers, key);
  return rawValue === 'true';
}

function toApiClientError(error: unknown) {
  if (error instanceof ApiClientError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    if (error.response) {
      return new ApiClientError(error.message || 'Request failed.', error.response.status, error.response.data);
    }

    return new ApiClientError(error.message || 'Request failed.', 0, null);
  }

  if (error instanceof Error) {
    return new ApiClientError(error.message, 0, null);
  }

  return new ApiClientError('Request failed.', 0, null);
}

function setAuthorizationHeader(config: InternalAxiosRequestConfig, accessToken: string) {
  const authorizationValue = `${authRuntime.authScheme} ${accessToken}`;

  if (!config.headers) {
    config.headers = new AxiosHeaders();
  }

  if (config.headers instanceof AxiosHeaders) {
    config.headers.set('Authorization', authorizationValue);
    return;
  }

  (config.headers as AxiosRequestHeaders).Authorization = authorizationValue;
}

function parseRefreshResponse(payload: unknown): ApiAuthTokens {
  if (!isRecord(payload)) {
    throw new ApiClientError('Refresh response is invalid.', 0, payload);
  }

  const accessTokenValue = payload.accessToken;
  const refreshTokenValue = payload.refreshToken;

  if (typeof accessTokenValue !== 'string' || accessTokenValue.trim().length === 0) {
    throw new ApiClientError('Refresh response does not include access token.', 0, payload);
  }

  return {
    accessToken: accessTokenValue,
    refreshToken:
      typeof refreshTokenValue === 'string' && refreshTokenValue.trim().length > 0
        ? refreshTokenValue
        : undefined,
  };
}

async function persistTokens(tokens: ApiAuthTokens | null) {
  if (!isTokenPersistenceEnabled()) {
    return;
  }

  try {
    if (!tokens) {
      await AsyncStorage.removeMany([ACCESS_TOKEN_STORAGE_KEY, REFRESH_TOKEN_STORAGE_KEY]);
      return;
    }

    await AsyncStorage.setItem(ACCESS_TOKEN_STORAGE_KEY, tokens.accessToken);

    if (tokens.refreshToken) {
      await AsyncStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, tokens.refreshToken);
    } else {
      await AsyncStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY);
    }
  } catch (error) {
    markStorageUnavailable(error);
  }
}

async function hydrateTokensFromStorage() {
  if (hasHydratedTokens) {
    return cachedTokens;
  }

  if (!hydrationPromise) {
    hydrationPromise = (async () => {
      if (!isTokenPersistenceEnabled()) {
        hasHydratedTokens = true;
        return cachedTokens;
      }

      try {
        const values = await AsyncStorage.getMany([
          ACCESS_TOKEN_STORAGE_KEY,
          REFRESH_TOKEN_STORAGE_KEY,
        ]);

        const accessTokenValue = values[ACCESS_TOKEN_STORAGE_KEY];
        const refreshTokenValue = values[REFRESH_TOKEN_STORAGE_KEY];

        if (accessTokenValue && accessTokenValue.trim().length > 0) {
          cachedTokens = {
            accessToken: accessTokenValue,
            refreshToken:
              refreshTokenValue && refreshTokenValue.trim().length > 0 ? refreshTokenValue : undefined,
          };
        } else {
          cachedTokens = null;
        }
      } catch (error) {
        markStorageUnavailable(error);
        cachedTokens = null;
      }

      hasHydratedTokens = true;
      return cachedTokens;
    })().finally(() => {
      hydrationPromise = null;
    });
  }

  return hydrationPromise;
}

function resolveRefreshUrl(failedRequestUrl: string | undefined) {
  if (isAbsoluteUrl(authRuntime.refreshPath)) {
    return authRuntime.refreshPath;
  }

  if (failedRequestUrl && isAbsoluteUrl(failedRequestUrl)) {
    try {
      const parsed = new URL(failedRequestUrl);
      return normalizeUrl(parsed.origin, authRuntime.refreshPath);
    } catch {
      return normalizeUrl(authRuntime.baseUrl, authRuntime.refreshPath);
    }
  }

  return normalizeUrl(authRuntime.baseUrl, authRuntime.refreshPath);
}

async function refreshAccessToken(failedRequestUrl: string | undefined) {
  if (!cachedTokens?.refreshToken) {
    return null;
  }

  if (!refreshPromise) {
    refreshPromise = (async () => {
      const response = await axios.request<unknown>({
        url: resolveRefreshUrl(failedRequestUrl),
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        data: {
          refreshToken: cachedTokens?.refreshToken,
        },
      });

      const refreshed = parseRefreshResponse(response.data);
      const mergedTokens: ApiAuthTokens = {
        accessToken: refreshed.accessToken,
        refreshToken: refreshed.refreshToken ?? cachedTokens?.refreshToken,
      };

      await setApiAuthTokens(mergedTokens);
      return mergedTokens;
    })()
      .catch(async (error) => {
        await clearApiAuthTokens();
        throw toApiClientError(error);
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

apiClient.interceptors.request.use(async (config) => {
  await hydrateTokensFromStorage();

  const skipAuth = readBooleanHeader(config.headers, HEADER_SKIP_AUTH);
  const skipAuthRefresh = readBooleanHeader(config.headers, HEADER_SKIP_AUTH_REFRESH);

  removeHeader(config.headers, HEADER_SKIP_AUTH);
  removeHeader(config.headers, HEADER_SKIP_AUTH_REFRESH);

  const internalConfig = config as InternalRequestConfig;
  internalConfig._skipAuthRefresh = skipAuthRefresh;

  if (!skipAuth && cachedTokens?.accessToken) {
    setAuthorizationHeader(config, cachedTokens.accessToken);
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error) || !error.config) {
      throw toApiClientError(error);
    }

    const originalRequest = error.config as InternalRequestConfig;
    const statusCode = error.response?.status ?? 0;

    const shouldTryRefresh =
      statusCode === 401 && !originalRequest._retry && !originalRequest._skipAuthRefresh;

    if (!shouldTryRefresh) {
      throw toApiClientError(error);
    }

    await hydrateTokensFromStorage();

    if (!cachedTokens?.refreshToken) {
      await clearApiAuthTokens();
      throw toApiClientError(error);
    }

    originalRequest._retry = true;

    const refreshedTokens = await refreshAccessToken(originalRequest.url);

    if (!refreshedTokens?.accessToken) {
      await clearApiAuthTokens();
      throw new ApiClientError('Session expired.', 401, error.response?.data ?? null);
    }

    setAuthorizationHeader(originalRequest, refreshedTokens.accessToken);
    return apiClient.request(originalRequest);
  }
);

function normalizeUrl(baseUrl: string | undefined, path: string) {
  if (!baseUrl) {
    return path;
  }

  return `${baseUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export function configureApiAuthClient(config: ApiAuthClientConfig) {
  if (config.baseUrl !== undefined) {
    authRuntime.baseUrl = config.baseUrl;
  }

  if (config.enableTokenPersistence !== undefined) {
    authRuntime.enableTokenPersistence = config.enableTokenPersistence;
    hydrationPromise = null;
    hasHydratedTokens = !config.enableTokenPersistence;
  }

  if (config.refreshPath) {
    authRuntime.refreshPath = config.refreshPath;
  }

  if (config.authScheme) {
    authRuntime.authScheme = config.authScheme;
  }
}

export function getApiAuthTokens() {
  return cachedTokens;
}

export async function hydrateApiAuthTokens() {
  return hydrateTokensFromStorage();
}

export async function setApiAuthTokens(tokens: ApiAuthTokens | null) {
  if (!tokens || typeof tokens.accessToken !== 'string' || tokens.accessToken.trim().length === 0) {
    cachedTokens = null;
    hasHydratedTokens = true;
    await persistTokens(null);
    return;
  }

  cachedTokens = {
    accessToken: tokens.accessToken,
    refreshToken:
      typeof tokens.refreshToken === 'string' && tokens.refreshToken.trim().length > 0
        ? tokens.refreshToken
        : undefined,
  };
  hasHydratedTokens = true;
  await persistTokens(cachedTokens);
}

export async function clearApiAuthTokens() {
  await setApiAuthTokens(null);
}

export async function fetchClient<TResponse, TRequestBody = unknown>({
  baseUrl,
  path,
  method = 'GET',
  headers,
  body,
  signal,
  auth,
}: FetchClientOptions<TRequestBody>): Promise<TResponse> {
  const requiresAuth = auth?.requiresAuth ?? true;
  const retryOnUnauthorized = auth?.retryOnUnauthorized ?? requiresAuth;
  const resolvedBaseUrl = baseUrl ?? authRuntime.baseUrl;

  const requestHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...headers,
  };

  if (!requiresAuth) {
    requestHeaders[HEADER_SKIP_AUTH] = 'true';
  }

  if (!retryOnUnauthorized) {
    requestHeaders[HEADER_SKIP_AUTH_REFRESH] = 'true';
  }

  try {
    const response = await apiClient.request<TResponse>({
      url: normalizeUrl(resolvedBaseUrl, path),
      method,
      signal,
      headers: requestHeaders,
      data: body,
    });

    if (response.status === 204) {
      return undefined as TResponse;
    }

    return response.data;
  } catch (error) {
    throw toApiClientError(error);
  }
}
