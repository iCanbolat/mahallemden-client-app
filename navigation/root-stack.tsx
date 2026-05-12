import { Stack } from 'expo-router';

export const unstableSettings = {
  initialRouteName: 'index',
};

export function RootStackNavigator() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="restaurant/[restaurantId]" options={{ title: 'Restaurant Detail' }} />
      <Stack.Screen name="product/[productId]" options={{ title: 'Product Detail' }} />
      <Stack.Screen name="cart" options={{ title: 'Cart' }} />
      <Stack.Screen name="checkout" options={{ title: 'Checkout' }} />
      <Stack.Screen name="payment-success" options={{ title: 'Payment Success' }} />
      <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
    </Stack>
  );
}