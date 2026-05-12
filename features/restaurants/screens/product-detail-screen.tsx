import { Link, type Href, useLocalSearchParams } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ProductDetailScreen() {
  const { productId, restaurantId } = useLocalSearchParams<{
    productId: string;
    restaurantId?: string;
  }>();

  const resolvedProductId = Array.isArray(productId) ? productId[0] : (productId ?? 'unknown-product');
  const resolvedRestaurantId = Array.isArray(restaurantId)
    ? restaurantId[0]
    : (restaurantId ?? 'unknown-restaurant');

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Product Detail</ThemedText>
      <ThemedText type="defaultSemiBold">Product ID: {resolvedProductId}</ThemedText>
      <ThemedText>Restaurant ID: {resolvedRestaurantId}</ThemedText>
      <ThemedText>Product route is ready for item options and add-to-cart logic.</ThemedText>
      <Link href={'/cart' as Href} style={styles.link}>
        <ThemedText type="link">Add to cart (route scaffold)</ThemedText>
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