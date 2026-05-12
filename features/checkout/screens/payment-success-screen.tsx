import { Link, type Href } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function PaymentSuccessScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Payment Success</ThemedText>
      <ThemedText>Your order flow route is ready for confirmation content.</ThemedText>
      <Link href={'/(tabs)/orders' as Href} style={styles.link}>
        <ThemedText type="link">See orders</ThemedText>
      </Link>
      <Link href={'/(tabs)/index' as Href} style={styles.link}>
        <ThemedText type="link">Back to home</ThemedText>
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
    marginTop: 4,
  },
});