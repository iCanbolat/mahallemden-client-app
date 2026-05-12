import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { type Href, useRouter } from 'expo-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { loginRequestSchema, type LoginRequest } from '@/api/contracts/auth';
import { useLoginMutation } from '@/features/auth/hooks/use-auth-mutations';
import { getAuthErrorMessage } from '@/features/auth/lib/get-auth-error-message';

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const loginMutation = useLoginMutation();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequest>({
    resolver: zodResolver(loginRequestSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
  });

  const submitLogin = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      await loginMutation.mutateAsync(values);
      router.replace('/(tabs)/index' as Href);
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error));
    }
  });

  return (
    <ScrollView
      className="flex-1 bg-surface-base"
      contentContainerStyle={{ paddingTop: insets.top + 48, paddingBottom: insets.bottom + 32, paddingHorizontal: 24 }}
      keyboardShouldPersistTaps="handled">
      {/* Brand header */}
      <View className="mb-content-2xl items-center">
        <View className="mb-content-lg h-16 w-16 items-center justify-center rounded-full bg-brand-100">
          <MaterialIcons name="storefront" size={32} color="#E86A33" />
        </View>
        <Text className="font-display text-3xl text-ink">Mahallemden</Text>
        <Text className="mt-content-sm text-center text-base text-ink-soft">
          Mahallenin lezzetlerine tekrar hoş geldin.
        </Text>
      </View>

      {/* Form */}
      <View className="gap-content-sm">
        {/* Email/Phone input */}
        <View className="flex-row items-center gap-content-sm rounded-brand border border-border-subtle bg-surface-raised px-content-md py-content-sm">
          <MaterialIcons name="person" size={20} color="#8C817A" />
          <View className="flex-1">
            <Text className="text-xs text-ink-muted">E-posta veya Telefon</Text>
            <Controller
              control={control}
              name="email"
              render={({ field: { onBlur, onChange, value } }) => (
                <TextInput
                  className="mt-0.5 text-base text-ink"
                  placeholder="ornek@mail.com"
                  placeholderTextColor="#8C817A"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </View>
        </View>
        {errors.email ? (
          <Text className="text-xs text-feedback-danger">{errors.email.message}</Text>
        ) : null}

        {/* Password input */}
        <View className="flex-row items-center gap-content-sm rounded-brand border border-border-subtle bg-surface-raised px-content-md py-content-sm">
          <MaterialIcons name="lock" size={20} color="#8C817A" />
          <View className="flex-1">
            <View className="flex-row items-center justify-between">
              <Text className="text-xs text-ink-muted">Şifre</Text>
              <Pressable onPress={() => router.push('/(auth)/forgot-password' as Href)}>
                <Text className="text-xs font-label text-brand-600">Şifremi Unuttum</Text>
              </Pressable>
            </View>
            <Controller
              control={control}
              name="password"
              render={({ field: { onBlur, onChange, value } }) => (
                <TextInput
                  className="mt-0.5 text-base text-ink"
                  placeholder="••••••••"
                  placeholderTextColor="#8C817A"
                  secureTextEntry={!showPassword}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </View>
          <Pressable onPress={() => setShowPassword((prev) => !prev)}>
            <MaterialIcons
              name={showPassword ? 'visibility' : 'visibility-off'}
              size={20}
              color="#8C817A"
            />
          </Pressable>
        </View>
        {errors.password ? (
          <Text className="text-xs text-feedback-danger">{errors.password.message}</Text>
        ) : null}
      </View>

      {/* Error banner */}
      {submitError ? (
        <View className="mt-content-md rounded-brand border border-feedback-danger bg-brand-50 p-content-sm">
          <Text className="text-sm text-feedback-danger">{submitError}</Text>
        </View>
      ) : null}

      {/* Login CTA */}
      <Pressable
        className={`mt-content-xl rounded-pill py-content-md ${
          loginMutation.isPending ? 'bg-brand-300' : 'bg-brand-500'
        }`}
        disabled={loginMutation.isPending}
        onPress={submitLogin}>
        <Text className="text-center font-label text-base text-white">
          {loginMutation.isPending ? 'Giriş yapılıyor...' : 'Giriş Yap'}
        </Text>
      </Pressable>

      {/* Divider */}
      <View className="my-content-lg flex-row items-center gap-content-sm">
        <View className="h-px flex-1 bg-border-subtle" />
        <Text className="text-xs text-ink-muted">veya şununla devam et</Text>
        <View className="h-px flex-1 bg-border-subtle" />
      </View>

      {/* Social login */}
      <View className="gap-content-sm">
        <Pressable className="flex-row items-center justify-center gap-content-sm rounded-pill border border-border-subtle bg-surface-raised py-content-md">
          <MaterialIcons name="account-circle" size={20} color="#1F1A17" />
          <Text className="font-label text-ink">Google ile Giriş Yap</Text>
        </Pressable>
        <Pressable className="flex-row items-center justify-center gap-content-sm rounded-pill border border-border-subtle bg-surface-raised py-content-md">
          <MaterialIcons name="phone-iphone" size={20} color="#1F1A17" />
          <Text className="font-label text-ink">Apple ile Giriş Yap</Text>
        </Pressable>
      </View>

      {/* Register link */}
      <View className="mt-content-xl flex-row items-center justify-center gap-1">
        <Text className="text-sm text-ink-soft">Hesabın yok mu?</Text>
        <Pressable onPress={() => router.push('/(auth)/register' as Href)}>
          <Text className="text-sm font-label text-brand-600">Kayıt Ol</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
