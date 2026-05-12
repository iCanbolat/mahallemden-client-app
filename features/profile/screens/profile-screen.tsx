import { useQueryClient } from '@tanstack/react-query';
import { Link, type Href, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet } from 'react-native';

import { clearApiAuthTokens } from '@/api/client/fetch-client';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ProfileScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      await clearApiAuthTokens();
      queryClient.clear();
      router.replace('/(auth)/login' as Href);
    } catch {
      Alert.alert('Hata', 'Oturum kapatilirken bir sorun olustu.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Profile</ThemedText>
      <ThemedText>Profile route scaffold is ready for session and account settings.</ThemedText>

      <Pressable
        accessibilityRole="button"
        disabled={isLoggingOut}
        onPress={handleLogout}
        style={({ pressed }) => [styles.logoutButton, pressed && styles.logoutButtonPressed]}>
        <ThemedText type="defaultSemiBold" style={styles.logoutButtonLabel}>
          {isLoggingOut ? 'Cikis yapiliyor...' : 'Cikis Yap'}
        </ThemedText>
      </Pressable>

      <Link href={'/(auth)/login' as Href} style={styles.link}>
        <ThemedText type="link">Go to auth flow</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 12,
    justifyContent: 'center',
  },
  link: {
    marginTop: 8,
  },
  logoutButton: {
    marginTop: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E7DDD1',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  logoutButtonPressed: {
    opacity: 0.75,
  },
  logoutButtonLabel: {
    textAlign: 'center',
  },
});