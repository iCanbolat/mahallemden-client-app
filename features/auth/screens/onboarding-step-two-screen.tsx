import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { type Href, useRouter } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useOnboardingStore } from '@/store/onboarding-store';

const ILLUSTRATION_URI =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCy69z3U-8c2_QaHJWj3fCIE8MdMcRJfXPIxRhd8Is1rWTv-sevzIWmDZx-v51ohDcXDCknRKs_b9186YMrxTO6fmlGTCxoqVfwIuGW92WNF1TVoyXS3OgezJAjkA1X0HefZWBa6mf-nSSvvL4ZKBL7CJtLHRrzJT4WLYkGUsTAQoHVYqF6XkDxRV-Hvl0ZeHGaoQzi99lZLaEoQCKd8qckcaYboxn47DibIsz-VqA-Dz6EvafH7SbBpANAxMB5RBhjwuFdrH3ZPVY';

export default function OnboardingStepTwoScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const skipOnboarding = useOnboardingStore((state) => state.skipOnboarding);

  const handleNext = () => {
    router.push('/(auth)/onboarding-step-3' as Href);
  };

  const handleSkip = () => {
    skipOnboarding();
    router.push('/(auth)/login' as Href);
  };

  return (
    <View
      className="flex-1 bg-surface-base"
      style={{ paddingTop: insets.top + 48, paddingBottom: insets.bottom + 32, paddingHorizontal: 20 }}>
      {/* Circular illustration with floating badges */}
      <View className="flex-1 items-center justify-center">
        <View style={{ width: '100%', maxWidth: 320, aspectRatio: 1, position: 'relative', alignItems: 'center', justifyContent: 'center' }}>
          {/* Glow background */}
          <View
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 9999,
              backgroundColor: '#ffdbd0',
              opacity: 0.2,
              transform: [{ scale: 1.1 }],
            }}
          />
          {/* Circular image */}
          <Image
            source={{ uri: ILLUSTRATION_URI }}
            style={{
              width: '80%',
              height: '80%',
              borderRadius: 9999,
              borderWidth: 4,
              borderColor: '#ffffff',
            }}
            resizeMode="cover"
          />
          {/* Timer badge - right */}
          <View
            style={{
              position: 'absolute',
              right: -8,
              top: '25%',
              backgroundColor: '#ffffff',
              borderRadius: 9999,
              padding: 12,
              shadowColor: '#000',
              shadowOpacity: 0.12,
              shadowRadius: 8,
              shadowOffset: { width: 0, height: 2 },
              elevation: 4,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <MaterialIcons name="timer" size={28} color="#ab3500" />
          </View>
          {/* Shipping badge - left */}
          <View
            style={{
              position: 'absolute',
              left: -8,
              bottom: '25%',
              backgroundColor: '#ffffff',
              borderRadius: 9999,
              padding: 12,
              shadowColor: '#000',
              shadowOpacity: 0.12,
              shadowRadius: 8,
              shadowOffset: { width: 0, height: 2 },
              elevation: 4,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <MaterialIcons name="local-shipping" size={28} color="#ab3500" />
          </View>
        </View>

        {/* Text */}
        <View className="mt-content-lg items-center" style={{ maxWidth: 320 }}>
          <Text className="font-display text-3xl text-ink" style={{ fontWeight: '700', textAlign: 'center' }}>
            Hızlı ve Güvenli
          </Text>
          <Text className="mt-content-sm text-base text-ink-soft" style={{ textAlign: 'center', lineHeight: 24, maxWidth: 280 }}>
            Siparişlerin mahallenin hızıyla, en taze haliyle kapına gelsin.
          </Text>
        </View>
      </View>

      {/* Bottom controls */}
      <View style={{ maxWidth: 320, width: '100%', alignSelf: 'center' }}>
        {/* Progress dots */}
        <View className="mb-content-sm flex-row items-center justify-center gap-2">
          <View className="h-2 w-2 rounded-pill bg-border-subtle" />
          <View className="h-2 w-8 rounded-pill bg-brand-500" />
          <View className="h-2 w-2 rounded-pill bg-border-subtle" />
        </View>

        {/* İlerle */}
        <Pressable
          className="w-full flex-row items-center justify-center gap-content-sm rounded-xl bg-brand-500 py-content-lg"
          style={{ shadowColor: '#ff6b35', shadowOpacity: 0.2, shadowRadius: 12, shadowOffset: { width: 0, height: 4 } }}
          onPress={handleNext}>
          <Text className="font-label text-base text-white">İlerle</Text>
          <MaterialIcons name="arrow-forward" size={20} color="white" />
        </Pressable>

        {/* Atla */}
        <Pressable className="mt-content-sm w-full items-center rounded-xl py-content-md" onPress={handleSkip}>
          <Text className="font-label text-base text-ink-soft">Atla</Text>
        </Pressable>
      </View>
    </View>
  );
}
