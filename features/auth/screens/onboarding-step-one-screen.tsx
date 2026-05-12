import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { type Href, useRouter } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useOnboardingStore } from '@/store/onboarding-store';

const ILLUSTRATION_URI =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBvEr4T_9WL5j3b5Gg1h1o1nTl4xIWmOygQ1L2_4YNggC5X7fPSPawupzHnShriGYDrSDg2YlQpQOYzHadwF4ZxT0Lqa80UrgQYCoOxJOZlKK6M0PbUh6IxHtvH2nZrEBtcErB3G0ZYljvBMW5PbA0YGzq7P_8oIsTkJrbgCEKeJRdG95F-pnXyaWCZr1r8ivsoJThEZZ7-RkJ04_0PX_B04rWTPJiaDuuqx-0q86AM88t37PnEbj3j9IYYOpidStse1HnFvkDbBwc';

export default function OnboardingStepOneScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const startOnboarding = useOnboardingStore((state) => state.startOnboarding);
  const skipOnboarding = useOnboardingStore((state) => state.skipOnboarding);

  const handleNext = () => {
    startOnboarding();
    router.push('/(auth)/onboarding-step-2' as Href);
  };

  const handleSkip = () => {
    skipOnboarding();
    router.push('/(auth)/login' as Href);
  };

  return (
    <View className="flex-1 bg-surface-base" style={{ paddingTop: insets.top }}>
      {/* Skip button */}
      <View className="h-16 items-end justify-center px-content-xl">
        <Pressable
          onPress={handleSkip}
          className="rounded-pill px-content-lg py-content-sm">
          <Text className="font-label text-sm text-ink-soft">Atla</Text>
        </Pressable>
      </View>

      {/* Illustration */}
      <View className="flex-1 items-center justify-center px-content-xl">
        {/* Decorative glow */}
        <View
          style={{
            position: 'absolute',
            width: 256,
            height: 256,
            borderRadius: 128,
            backgroundColor: '#ffdbd0',
            opacity: 0.4,
            alignSelf: 'center',
          }}
        />
        {/* Square card */}
        <View
          className="w-full overflow-hidden rounded-3xl bg-surface-raised"
          style={{ aspectRatio: 1, maxWidth: 320 }}>
          <Image
            source={{ uri: ILLUSTRATION_URI }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
        </View>
      </View>

      {/* Bottom section */}
      <View className="items-center px-content-xl pb-content-2xl">
        <View style={{ maxWidth: 320, width: '100%', alignItems: 'center' }}>
          <Text className="font-display text-3xl text-ink" style={{ fontWeight: '700', textAlign: 'center' }}>
            Mahalleni Keşfet
          </Text>
          <Text className="mt-content-sm text-base text-ink-soft" style={{ textAlign: 'center', lineHeight: 24 }}>
            Çevrendeki en taze lezzetleri ve yerel esnafları tek tıkla bul.
          </Text>

          {/* Progress dots */}
          <View className="my-content-lg flex-row items-center justify-center gap-2">
            <View className="h-2 w-8 rounded-pill bg-brand-500" />
            <View className="h-2 w-2 rounded-pill bg-border-subtle" />
            <View className="h-2 w-2 rounded-pill bg-border-subtle" />
          </View>

          {/* CTA */}
          <Pressable
            className="w-full items-center justify-center rounded-xl bg-brand-500 py-content-lg"
            style={{ shadowColor: '#ab3500', shadowOpacity: 0.15, shadowRadius: 16, shadowOffset: { width: 0, height: 8 } }}
            onPress={handleNext}>
            <Text className="font-label text-base text-white">İlerle</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
