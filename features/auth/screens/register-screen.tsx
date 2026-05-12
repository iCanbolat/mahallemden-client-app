import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { type Href, useRouter } from 'expo-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { registerRequestSchema, type RegisterRequest } from '@/api/contracts/auth';
import { useRegisterMutation } from '@/features/auth/hooks/use-auth-mutations';
import { getAuthErrorMessage } from '@/features/auth/lib/get-auth-error-message';

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const registerMutation = useRegisterMutation();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterRequest>({
    resolver: zodResolver(registerRequestSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      password: '',
      passwordConfirm: '',
      consentAccepted: false,
    },
  });

  const consentChecked = watch('consentAccepted');

  const submitRegister = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      await registerMutation.mutateAsync(values);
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
      {/* Header */}
      <View className="mb-content-2xl items-center">
        <View className="mb-content-lg h-16 w-16 items-center justify-center rounded-full bg-brand-100">
          <MaterialIcons name="person-add" size={32} color="#E86A33" />
        </View>
        <Text className="font-display text-3xl text-ink">Kayıt Ol</Text>
        <Text className="mt-content-sm text-center text-base text-ink-soft">
          Mahallenin lezzetlerine katılmak için hesap oluştur.
        </Text>
      </View>

      {/* Form */}
      <View className="gap-content-sm">
        {/* Full Name */}
        <View className="flex-row items-center gap-content-sm rounded-brand border border-border-subtle bg-surface-raised px-content-md py-content-sm">
          <MaterialIcons name="person" size={20} color="#8C817A" />
          <View className="flex-1">
            <Text className="text-xs text-ink-muted">Ad Soyad</Text>
            <Controller
              control={control}
              name="fullName"
              render={({ field: { onBlur, onChange, value } }) => (
                <TextInput
                  className="mt-0.5 text-base text-ink"
                  placeholder="Örnek Kullanıcı"
                  placeholderTextColor="#8C817A"
                  autoCapitalize="words"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </View>
        </View>
        {errors.fullName ? (
          <Text className="text-xs text-feedback-danger">{errors.fullName.message}</Text>
        ) : null}

        {/* Email */}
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
          <Text className="text-xs text-feedback-danger">{errors.email.message}</Text>
        ) : null}

        {/* Phone */}
        <View className="flex-row items-center gap-content-sm rounded-brand border border-border-subtle bg-surface-raised px-content-md py-content-sm">
          <MaterialIcons name="phone" size={20} color="#8C817A" />
          <View className="flex-1">
            <Text className="text-xs text-ink-muted">Telefon Numarası</Text>
            <Controller
              control={control}
              name="phone"
              render={({ field: { onBlur, onChange, value } }) => (
                <TextInput
                  className="mt-0.5 text-base text-ink"
                  placeholder="05xx xxx xx xx"
                  placeholderTextColor="#8C817A"
                  keyboardType="phone-pad"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </View>
        </View>
        {errors.phone ? (
          <Text className="text-xs text-feedback-danger">{errors.phone.message}</Text>
        ) : null}

        {/* Password */}
        <View className="flex-row items-center gap-content-sm rounded-brand border border-border-subtle bg-surface-raised px-content-md py-content-sm">
          <MaterialIcons name="lock" size={20} color="#8C817A" />
          <View className="flex-1">
            <Text className="text-xs text-ink-muted">Şifre</Text>
            <Controller
              control={control}
              name="password"
              render={({ field: { onBlur, onChange, value } }) => (
                <TextInput
                  className="mt-0.5 text-base text-ink"
                  placeholder="Min. 6 karakter"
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

        {/* Password Confirm */}
        <View className="flex-row items-center gap-content-sm rounded-brand border border-border-subtle bg-surface-raised px-content-md py-content-sm">
          <MaterialIcons name="lock-outline" size={20} color="#8C817A" />
          <View className="flex-1">
            <Text className="text-xs text-ink-muted">Şifre Tekrar</Text>
            <Controller
              control={control}
              name="passwordConfirm"
              render={({ field: { onBlur, onChange, value } }) => (
                <TextInput
                  className="mt-0.5 text-base text-ink"
                  placeholder="Şifreyi tekrar girin"
                  placeholderTextColor="#8C817A"
                  secureTextEntry={!showPasswordConfirm}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </View>
          <Pressable onPress={() => setShowPasswordConfirm((prev) => !prev)}>
            <MaterialIcons
              name={showPasswordConfirm ? 'visibility' : 'visibility-off'}
              size={20}
              color="#8C817A"
            />
          </Pressable>
        </View>
        {errors.passwordConfirm ? (
          <Text className="text-xs text-feedback-danger">{errors.passwordConfirm.message}</Text>
        ) : null}
      </View>

      {/* Terms consent */}
      <Pressable
        className="mt-content-md flex-row items-start gap-content-sm"
        onPress={() => setValue('consentAccepted', !consentChecked, { shouldValidate: true })}>
        <MaterialIcons
          name={consentChecked ? 'check-box' : 'check-box-outline-blank'}
          size={20}
          color={consentChecked ? '#E86A33' : '#8C817A'}
        />
        <Text className="flex-1 text-sm text-ink-soft">
          Kullanım Koşulları ve Gizlilik Politikası'nı kabul ediyorum.
        </Text>
      </Pressable>
      {errors.consentAccepted ? (
        <Text className="mt-content-xs text-xs text-feedback-danger">
          {errors.consentAccepted.message}
        </Text>
      ) : null}

      {/* Error banner */}
      {submitError ? (
        <View className="mt-content-md rounded-brand border border-feedback-danger bg-brand-50 p-content-sm">
          <Text className="text-sm text-feedback-danger">{submitError}</Text>
        </View>
      ) : null}

      {/* Submit CTA */}
      <Pressable
        className={`mt-content-xl rounded-pill py-content-md ${
          registerMutation.isPending ? 'bg-brand-300' : 'bg-brand-500'
        }`}
        onPress={submitRegister}
        disabled={registerMutation.isPending}>
        <Text className="text-center font-label text-base text-white">
          {registerMutation.isPending ? 'Hesap oluşturuluyor...' : 'Hesap Oluştur'}
        </Text>
      </Pressable>

      {/* Login link */}
      <View className="mt-content-xl flex-row items-center justify-center gap-1">
        <Text className="text-sm text-ink-soft">Zaten hesabın var mı?</Text>
        <Pressable onPress={() => router.push('/(auth)/login' as Href)}>
          <Text className="text-sm font-label text-brand-600">Giriş Yap</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
