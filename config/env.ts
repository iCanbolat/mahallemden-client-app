function getEnvValue(value: string | undefined) {
  const normalized = value?.trim();
  return normalized && normalized.length > 0 ? normalized : undefined;
}

type ApiMode = 'mock' | 'remote';

function getApiMode(value: string | undefined): ApiMode {
  const normalized = value?.trim().toLowerCase();

  if (normalized === 'mock') {
    return 'mock';
  }

  if (normalized === 'remote') {
    return 'remote';
  }

  return __DEV__ ? 'mock' : 'remote';
}

const apiMode = getApiMode(process.env.EXPO_PUBLIC_API_MODE);

export const appEnv = {
  apiMode,
  useMockApi: apiMode === 'mock',
  apiBaseUrl: getEnvValue(process.env.EXPO_PUBLIC_API_BASE_URL),
  apiRefreshPath: getEnvValue(process.env.EXPO_PUBLIC_API_REFRESH_PATH) ?? '/auth/refresh',
  apiAuthScheme: getEnvValue(process.env.EXPO_PUBLIC_API_AUTH_SCHEME) ?? 'Bearer',
} as const;
