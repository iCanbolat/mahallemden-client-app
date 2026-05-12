import { Link, type Href } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function OrdersScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Orders</ThemedText>
      <ThemedText>Order history route is ready. Query integration will be added in phase 6.</ThemedText>
      <Link href={'/restaurant/ankara-doner-01' as Href} style={styles.link}>
        <ThemedText type="link">Open sample restaurant detail</ThemedText>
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