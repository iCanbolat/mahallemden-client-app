import { Link, type Href } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function CartScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Cart</ThemedText>
      <ThemedText>Cart route scaffold is ready for Zustand cart integration.</ThemedText>
      <Link href={'/checkout' as Href} style={styles.link}>
        <ThemedText type="link">Proceed to checkout</ThemedText>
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