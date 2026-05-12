import { Link, type Href } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function CheckoutScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Checkout</ThemedText>
      <ThemedText>Checkout route scaffold is ready for payment and address steps.</ThemedText>
      <Link href={'/payment-success' as Href} style={styles.link}>
        <ThemedText type="link">Complete payment (mock)</ThemedText>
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
});