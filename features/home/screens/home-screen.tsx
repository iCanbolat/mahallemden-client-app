import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { type Href, useRouter } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type {
  HomeCampaign,
  HomeCategory,
  HomeReorderItem,
  HomeRestaurantCard,
} from '@/api/contracts/home';
import { Box } from '@/design/components/box';
import { Button } from '@/design/components/button';
import { Text } from '@/design/components/text';
import { useHomeFeedQuery } from '@/features/home/hooks/use-home-queries';
import { getHomeErrorMessage } from '@/features/home/lib/get-home-error-message';

const currencyFormatter = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  maximumFractionDigits: 2,
});

function formatCurrency(value: number) {
  return currencyFormatter.format(value);
}

function HomeSkeleton() {
  return (
    <View className="mt-content-lg gap-content-sm">
      {[0, 1, 2].map((item) => (
        <View
          key={`home-skeleton-${item}`}
          className="h-24 rounded-brand border border-border-subtle bg-surface-muted"
        />
      ))}
    </View>
  );
}

function CampaignCard({ item }: { item: HomeCampaign }) {
  return (
    <Box className="mr-content-sm w-72 rounded-brand border border-brand-200 bg-brand-100 p-content-md">
      <Text variant="label" className="text-brand-700">
        Kampanya
      </Text>
      <Text variant="title" className="mt-content-xs text-brand-700">
        {item.title}
      </Text>
      <Text className="mt-content-xs text-ink-soft">{item.subtitle}</Text>
      <View className="mt-content-sm flex-row items-center gap-content-xs">
        <Text variant="label" className="text-brand-600">
          {item.ctaLabel}
        </Text>
        <MaterialIcons name="arrow-forward" size={16} color="#C75428" />
      </View>
    </Box>
  );
}

function CategoryChip({ item }: { item: HomeCategory }) {
  return (
    <View className="mr-content-sm flex-row items-center gap-content-xs rounded-pill border border-border-subtle bg-surface-raised px-content-md py-content-sm">
      <Text>{item.emoji}</Text>
      <Text variant="label">{item.label}</Text>
    </View>
  );
}

function FeaturedRestaurantCard({ item, onPress }: { item: HomeRestaurantCard; onPress: () => void }) {
  return (
    <Box className="rounded-brand border border-border-subtle bg-surface-raised p-content-md">
      <View className="flex-row items-start justify-between gap-content-sm">
        <View className="flex-1">
          <Text variant="title">{item.name}</Text>
          <Text className="mt-content-xs text-ink-soft">{item.cuisine}</Text>
        </View>
        <View className={`rounded-pill px-content-sm py-content-xs ${item.isOpen ? 'bg-leaf-100' : 'bg-surface-muted'}`}>
          <Text variant="caption" className={item.isOpen ? 'text-leaf-700' : 'text-ink-soft'}>
            {item.isOpen ? 'Acik' : 'Kapali'}
          </Text>
        </View>
      </View>

      <View className="mt-content-sm flex-row flex-wrap gap-content-sm">
        <Text variant="caption">⭐ {item.rating.toFixed(1)}</Text>
        <Text variant="caption">{item.etaMinutes} dk</Text>
        <Text variant="caption">Teslimat {formatCurrency(item.deliveryFee)}</Text>
        <Text variant="caption">Min. {formatCurrency(item.minOrderAmount)}</Text>
      </View>

      <View className="mt-content-sm flex-row flex-wrap gap-content-xs">
        {item.tags.map((tag) => (
          <View key={tag} className="rounded-pill bg-surface-muted px-content-sm py-content-xs">
            <Text variant="caption">{tag}</Text>
          </View>
        ))}
      </View>

      <Button className="mt-content-md" variant="secondary" label="Restorana Git" onPress={onPress} />
    </Box>
  );
}

function ReorderCard({ item, onPress }: { item: HomeReorderItem; onPress: () => void }) {
  return (
    <Box className="mr-content-sm w-72 rounded-brand border border-border-subtle bg-surface-raised p-content-md">
      <Text variant="label">{item.restaurantName}</Text>
      <Text className="mt-content-xs text-ink-soft">{item.productSummary}</Text>
      <View className="mt-content-sm flex-row items-center justify-between">
        <Text variant="caption">{item.lastOrderedAtLabel}</Text>
        <Text variant="label">{formatCurrency(item.totalPrice)}</Text>
      </View>
      <Button className="mt-content-sm" label="Tekrar Siparis" onPress={onPress} />
    </Box>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const feedQuery = useHomeFeedQuery({
    locationHint: 'Kadikoy, Istanbul',
  });

  const feed = feedQuery.data;

  if (feedQuery.isLoading) {
    return (
      <SafeAreaView edges={['top']} className="flex-1 bg-surface-base px-content-lg pb-content-lg">
        <Text variant="display" className="mt-content-lg">
          Home
        </Text>
        <HomeSkeleton />
      </SafeAreaView>
    );
  }

  if (feedQuery.isError) {
    return (
      <SafeAreaView edges={['top']} className="flex-1 bg-surface-base px-content-lg pb-content-lg">
        <View className="mt-content-xl rounded-brand border border-feedback-danger bg-brand-50 p-content-lg">
          <Text variant="title" className="text-feedback-danger">
            Bir seyler ters gitti
          </Text>
          <Text className="mt-content-xs text-feedback-danger">{getHomeErrorMessage(feedQuery.error)}</Text>
          <Button
            className="mt-content-md"
            variant="secondary"
            label="Tekrar Dene"
            onPress={() => feedQuery.refetch()}
          />
        </View>
      </SafeAreaView>
    );
  }

  if (!feed || (feed.categories.length === 0 && feed.featuredRestaurants.length === 0)) {
    return (
      <SafeAreaView edges={['top']} className="flex-1 bg-surface-base px-content-lg pb-content-lg">
        <View className="mt-content-xl rounded-brand border border-border-subtle bg-surface-raised p-content-lg">
          <Text variant="title">Home henuz hazir degil</Text>
          <Text className="mt-content-sm text-ink-soft">
            Bu bolge icin su an icerik bulunamadi. Konumu degistirerek tekrar deneyebilirsin.
          </Text>
          <Button className="mt-content-md" label="Yeniden Yukle" onPress={() => feedQuery.refetch()} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-surface-base">
      <ScrollView contentContainerClassName="px-content-lg pb-content-2xl">
        <View className="mt-content-sm rounded-brand bg-surface-raised p-content-md">
          <Text variant="caption" className="text-ink-soft">
            Teslimat Konumu
          </Text>
          <Text variant="title" className="mt-content-xs">
            {feed.location.title}
          </Text>
          <Text className="mt-content-xs text-ink-soft">{feed.location.subtitle}</Text>
        </View>

        <View className="mt-content-lg">
          <Text variant="title">Gunluk Kampanyalar</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-content-sm">
            {feed.campaigns.map((campaign) => (
              <CampaignCard key={campaign.id} item={campaign} />
            ))}
          </ScrollView>
        </View>

        <View className="mt-content-lg">
          <Text variant="title">Kategoriler</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-content-sm">
            {feed.categories.map((category) => (
              <CategoryChip key={category.id} item={category} />
            ))}
          </ScrollView>
        </View>

        <View className="mt-content-lg gap-content-sm">
          <Text variant="title">One Cikan Restoranlar</Text>
          {feed.featuredRestaurants.map((restaurant) => (
            <FeaturedRestaurantCard
              key={restaurant.id}
              item={restaurant}
              onPress={() => router.push(`/restaurant/${restaurant.id}` as Href)}
            />
          ))}
        </View>

        <View className="mt-content-lg">
          <Text variant="title">Tekrar Siparis</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-content-sm">
            {feed.reorderItems.map((item) => (
              <ReorderCard
                key={item.id}
                item={item}
                onPress={() => router.push(`/restaurant/${item.restaurantId}` as Href)}
              />
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}