import { type Href, useRouter } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 bg-surface-base"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      {/* Center logo area */}
      <View className="flex-1 items-center justify-center px-content-xl">
        <View
          className="shadow-xl shadow-brand-500/20"
        >
          <Image
            source={require('@/assets/images/logo.png')}
            style={{
              width: 160,
              height: 160,
              borderRadius: 24,
            }}
            resizeMode="contain"
          />
        </View>
        <Text
          className="mt-content-lg text-ink"
          style={{ fontFamily: 'PlusJakartaSans-Bold', fontSize: 28, lineHeight: 36, letterSpacing: -0.5, textAlign: 'center' }}>
          Mahallemden
        </Text>
        <Text
          className="mt-content-sm text-ink-soft"
          style={{ fontFamily: 'PlusJakartaSans', fontSize: 16, lineHeight: 24, opacity: 0.9, textAlign: 'center' }}>
          Yerel lezzetler kapınızda
        </Text>
      </View>

      {/* Bottom actions */}
      <View className="gap-content-md px-content-xl" style={{ paddingBottom: 40 }}>
        {/* Giriş Yap */}
        <Pressable
          className="w-full items-center justify-center rounded-xl py-content-lg bg-brand-500"
          style={{ shadowColor: '#ab3500', shadowOpacity: 0.2, shadowRadius: 16, shadowOffset: { width: 0, height: 8 } }}
          onPress={() => router.push('/(auth)/login' as Href)}>
          <Text style={{ fontFamily: 'PlusJakartaSans-SemiBold', fontSize: 14, color: '#ffffff' }}>
            Giriş Yap
          </Text>
        </Pressable>

        {/* Kayıt Ol */}
        <Pressable
          className="w-full items-center justify-center rounded-xl border-2 py-content-lg border-brand-500"
          onPress={() => router.push('/(auth)/register' as Href)}>
          <Text style={{ fontFamily: 'PlusJakartaSans-SemiBold', fontSize: 14, color: '#ab3500' }}>
            Kayıt Ol
          </Text>
        </Pressable>

        {/* Misafir */}
        <Pressable
          className="mt-content-sm w-full items-center py-content-sm"
          onPress={() => router.replace('/(tabs)/index' as Href)}>
          <Text style={{ fontFamily: 'PlusJakartaSans-SemiBold', fontSize: 14, color: '#594139', opacity: 0.8 }}>
            Misafir Olarak Devam Et
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
