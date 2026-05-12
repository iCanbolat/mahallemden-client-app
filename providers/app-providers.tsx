import { QueryClientProvider } from '@tanstack/react-query';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import { PropsWithChildren, useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { configureApiAuthClient, hydrateApiAuthTokens } from '@/api/client/fetch-client';
import { appEnv } from '@/config/env';
import { AppBottomSheetProvider } from '@/providers/bottom-sheet-provider';
import { queryClient } from '@/providers/query-client';
import { AppThemeProvider } from '@/providers/theme-provider';

export function AppProviders({ children }: PropsWithChildren) {
  const [isBootstrapped, setIsBootstrapped] = useState(false);
  const [fontsLoaded] = useFonts({
    PlusJakartaSans: PlusJakartaSans_400Regular,
    'PlusJakartaSans-SemiBold': PlusJakartaSans_600SemiBold,
    'PlusJakartaSans-Bold': PlusJakartaSans_700Bold,
  });

  useEffect(() => {
    let isMounted = true;

    const bootstrapApp = async () => {
      try {
        configureApiAuthClient({
          baseUrl: appEnv.apiBaseUrl,
          refreshPath: appEnv.apiRefreshPath,
          authScheme: appEnv.apiAuthScheme,
          enableTokenPersistence: !appEnv.useMockApi,
        });

        await hydrateApiAuthTokens();
      } catch (error) {
        if (__DEV__) {
          console.warn('[bootstrap] API auth bootstrap failed, app will continue without persisted session.', error);
        }
      } finally {
        if (isMounted) {
          setIsBootstrapped(true);
        }
      }
    };

    void bootstrapApp();

    return () => {
      isMounted = false;
    };
  }, []);

  if (!isBootstrapped || !fontsLoaded) {
    return (
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaProvider>
          <View style={styles.splashContainer}>
            <Image
              source={require('@/assets/images/logo.png')}
              style={styles.splashLogo}
              resizeMode="contain"
            />
          </View>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <AppThemeProvider>
          <QueryClientProvider client={queryClient}>
            <AppBottomSheetProvider>{children}</AppBottomSheetProvider>
          </QueryClientProvider>
        </AppThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  splashContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ab3500',
  },
  splashLogo: {
    width: 180,
    height: 180,
  },
});