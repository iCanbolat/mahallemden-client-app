import { type Href, Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { getApiAuthTokens } from '@/api/client/fetch-client';
import { useOnboardingStore } from '@/store/onboarding-store';

function useOnboardingHydrationState() {
  const [hydrated, setHydrated] = useState(useOnboardingStore.persist.hasHydrated());

  useEffect(() => {
    const hydrationSafetyTimeout = setTimeout(() => {
      if (!useOnboardingStore.persist.hasHydrated()) {
        if (__DEV__) {
          console.warn('[onboarding] Hydration timeout reached, continuing with in-memory defaults.');
        }

        setHydrated(true);
      }
    }, 1500);

    const unsubHydrate = useOnboardingStore.persist.onHydrate(() => {
      setHydrated(false);
    });

    const unsubFinishHydration = useOnboardingStore.persist.onFinishHydration(() => {
      setHydrated(true);
    });

    setHydrated(useOnboardingStore.persist.hasHydrated());

    return () => {
      clearTimeout(hydrationSafetyTimeout);
      unsubHydrate();
      unsubFinishHydration();
    };
  }, []);

  return hydrated;
}

export default function IndexRoute() {
  const hasCompletedOnboarding = useOnboardingStore((state) => state.hasCompleted);
  const isOnboardingHydrated = useOnboardingHydrationState();

  if (!isOnboardingHydrated) {
    return (
      <View className="flex-1 items-center justify-center bg-surface-base">
        <ActivityIndicator size="small" color="#E86A33" />
      </View>
    );
  }

  const tokens = getApiAuthTokens();
  const hasSession = Boolean(tokens?.accessToken);

  if (hasSession) {
    return <Redirect href={'/(tabs)/index' as Href} />;
  }

  if (!hasCompletedOnboarding) {
    return <Redirect href={'/(auth)/onboarding' as Href} />;
  }

  return <Redirect href={'/(auth)/welcome' as Href} />;
}