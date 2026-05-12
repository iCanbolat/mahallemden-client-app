import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { forgotPasswordRequestSchema, type ForgotPasswordRequest } from '@/api/contracts/auth';
import { useForgotPasswordMutation } from '@/features/auth/hooks/use-auth-mutations';
import { getAuthErrorMessage } from '@/features/auth/lib/get-auth-error-message';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const forgotPasswordMutation = useForgotPasswordMutation();
  const [linkSent, setLinkSent] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState<number | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordRequest>({
    resolver: zodResolver(forgotPasswordRequestSchema),
    defaultValues: {
      email: '',
    },
  });

  const submitForgotPassword = handleSubmit(async (values) => {
    setSubmitError(null);
    setLinkSent(false);
    try {
      const response = await forgotPasswordMutation.mutateAsync(values);
      setLinkSent(response.sent);
      setCooldownSeconds(response.cooldownSeconds);
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error));
    }
  });

  useEffect(() => {
    if (!cooldownSeconds || cooldownSeconds <= 0) return;
    const timer = setInterval(() => {
      setCooldownSeconds((current) => {
        if (!current || current <= 1) {
          clearInterval(timer);
          return null;
        }
        return current - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownSeconds]);

  return (
    <ScrollView
      className="flex-1 bg-surface-base"
      contentContainerStyle={{ paddingTop: insets.top + 24, paddingBottom: insets.bottom + 32, paddingHorizontal: 24 }}
      keyboardShouldPersistTaps="handled">
      {/* Back button */}
      <Pressable
        className="mb-content-xl h-10 w-10 items-center justify-center rounded-full bg-surface-raised"
        onPress={() => router.back()}>
        <MaterialIcons name="arrow-back" size={22} color="#1F1A17" />
      </Pressable>

      {/* Header */}
      <View className="mb-content-2xl">
        <View className="mb-content-md h-16 w-16 items-center justify-center rounded-full bg-brand-100">
          <MaterialIcons name="lock-reset" size={32} color="#E86A33" />
        </View>
        <Text className="font-display text-3xl text-ink">Şifremi Unuttum</Text>
        <Text className="mt-content-sm text-base text-ink-soft">
          E-posta adresini gir, sana şifreni sıfırlaman için bir bağlantı gönderelim.
        </Text>
      </View>

      {/* Success state */}
      {linkSent ? (
        <View className="mb-content-lg rounded-brand border border-green-200 bg-green-50 p-content-md">
          <View className="flex-row items-center gap-content-sm">
            <MaterialIcons name="check-circle" size={20} color="#2F6A56" />
            <Text className="font-label text-sm text-green-800">Bağlantı gönderildi!</Text>
          </View>
          <Text className="mt-content-xs text-sm text-green-700">
            E-posta kutunu kontrol et. Spam klasörünü de unutma.
          </Text>
        </View>
      ) : null}

      {/* Email input */}
      <View className="flex-row items-center gap-content-sm rounded-brand border border-border-subtle bg-surface-raised px-content-md py-content-sm">
        <MaterialIcons name="email" size={20} color="#8C817A" />
        <View className="flex-1">
          <Text className="text-xs text-ink-muted">E-posta</Text>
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
        <Text className="mt-content-xs text-xs text-feedback-danger">{errors.email.message}</Text>
      ) : null}

      {/* Error banner */}
      {submitError ? (
        <View className="mt-content-md rounded-brand border border-feedback-danger bg-brand-50 p-content-sm">
          <Text className="text-sm text-feedback-danger">{submitError}</Text>
        </View>
      ) : null}

      {/* CTA */}
      <Pressable
        className={`mt-content-xl rounded-pill py-content-md ${
          forgotPasswordMutation.isPending || !!cooldownSeconds ? 'bg-brand-300' : 'bg-brand-500'
        }`}
        disabled={forgotPasswordMutation.isPending || !!cooldownSeconds}
        onPress={submitForgotPassword}>
        <Text className="text-center font-label text-base text-white">
          {forgotPasswordMutation.isPending
            ? 'Gönderiliyor...'
            : cooldownSeconds
              ? `Tekrar gönder (${cooldownSeconds}s)`
              : 'Sıfırlama Bağlantısı Gönder'}
        </Text>
      </Pressable>

      {/* Back to login */}
      <Pressable
        className="mt-content-xl flex-row items-center justify-center gap-content-sm"
        onPress={() => router.back()}>
        <MaterialIcons name="arrow-back" size={16} color="#5A514B" />
        <Text className="text-sm font-label text-ink-soft">Giriş ekranına dön</Text>
      </Pressable>
    </ScrollView>
  );
}
