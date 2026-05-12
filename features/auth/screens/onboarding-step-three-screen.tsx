import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { type Href, useRouter } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useOnboardingStore } from '@/store/onboarding-store';

const ILLUSTRATION_URI =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDWc1R_Obyea-PrR2tEH_uV8PYzJMdtPg_azvXZHV-cETNAnFpq5RsSBOFcOit9Y03FTLcLdrGdjswNdimNW071GcGCHwBgo2DqCI-g3NV3P9KzS035siSOozqZw0cYLLrOHVeOJ6ggJL-xUFV9zHFoHtEM2qSaVL_lOhz68XiLJWghCoViQ1ZvmvsiytT9RYk0naJ7I5uNhR2lHKWRAsoRxrOB-VjPs4DMuyYwFU_dxoQl48FoKJEB2ErDFnhEoGEonS5x3BQk3is';

export default function OnboardingStepThreeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const completeOnboarding = useOnboardingStore((state) => state.completeOnboarding);

  const handleStart = () => {
    completeOnboarding();
    router.replace('/(auth)/welcome' as Href);
  };

  return (
    <View
      className="flex-1 bg-surface-base"
      style={{ paddingTop: insets.top + 48, paddingBottom: insets.bottom + 32, paddingHorizontal: 20 }}>
      {/* Illustration with orange glow card */}
      <View className="flex-1 items-center justify-center">
        <View style={{ width: '100%', maxWidth: 320, aspectRatio: 1, position: 'relative', alignItems: 'center', justifyContent: 'center' }}>
          {/* Orange blur glow */}
          <View
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 48,
              backgroundColor: '#ff6b35',
              opacity: 0.1,
              transform: [{ scale: 0.9 }],
            }}
          />
          {/* Image */}
          <Image
            source={{ uri: ILLUSTRATION_URI }}
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 40,
              borderWidth: 4,
              borderColor: '#ffffff',
            }}
            resizeMode="cover"
          />
        </View>

        {/* Text */}
        <View className="mt-content-lg items-center px-content-lg" style={{ maxWidth: 320 }}>
          <Text className="font-display text-3xl text-ink" style={{ fontWeight: '700', textAlign: 'center' }}>
            Hem Ekonomik Hem Yerel
          </Text>
          <Text
            className="mt-content-sm text-base text-ink-soft"
            style={{ textAlign: 'center', lineHeight: 24, paddingHorizontal: 16 }}>
            Mahallendeki esnaflardan en avantajlı fiyatlarla sipariş ver, bütçeni korurken lezzetin tadını çıkar.
          </Text>
        </View>
      </View>

      {/* Bottom controls */}
      <View style={{ maxWidth: 320, width: '100%', alignSelf: 'center' }}>
        {/* Progress dots */}
        <View className="mb-content-sm flex-row items-center justify-center gap-2">
          <View className="h-2 w-2 rounded-pill bg-border-subtle" />
          <View className="h-2 w-2 rounded-pill bg-border-subtle" />
          <View className="h-2 w-8 rounded-pill bg-brand-500" />
        </View>

        {/* CTA */}
        <Pressable
          className="w-full flex-row items-center justify-center gap-content-sm rounded-xl bg-brand-500 py-content-lg"
          style={{ shadowColor: '#ab3500', shadowOpacity: 0.2, shadowRadius: 16, shadowOffset: { width: 0, height: 8 } }}
          onPress={handleStart}>
          <Text className="font-label text-base text-white">Hadi Başlayalım</Text>
          <MaterialIcons name="arrow-forward" size={20} color="white" />
        </Pressable>
      </View>
    </View>
  );
}
