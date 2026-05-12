import { Link, type Href, useLocalSearchParams } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function RestaurantDetailScreen() {
  const { restaurantId } = useLocalSearchParams<{ restaurantId: string }>();
  const resolvedRestaurantId = Array.isArray(restaurantId)
    ? restaurantId[0]
    : (restaurantId ?? 'unknown-restaurant');

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Restaurant Detail</ThemedText>
      <ThemedText type="defaultSemiBold">Restaurant ID: {resolvedRestaurantId}</ThemedText>
      <ThemedText>Detail route is ready for menu and campaign query wiring.</ThemedText>
      <Link
        href={`/product/sample-product-01?restaurantId=${resolvedRestaurantId}` as Href}
        style={styles.link}>
        <ThemedText type="link">Open sample product detail</ThemedText>
      </Link>
      <Link href={'/cart' as Href} style={styles.link}>
        <ThemedText type="link">Go to cart</ThemedText>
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