import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { type Href, useRouter } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, Switch, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  defaultExploreFilters,
  type ExploreCategory,
  type ExploreFilters,
  type ExploreRestaurantCard,
  type ExploreSort,
} from '@/api/contracts/explore';
import { Box } from '@/design/components/box';
import { Button } from '@/design/components/button';
import { Text } from '@/design/components/text';
import { useExploreSearchQuery } from '@/features/explore/hooks/use-explore-queries';
import { getExploreErrorMessage } from '@/features/explore/lib/get-explore-error-message';

const sortOptions: Array<{ value: ExploreSort; label: string }> = [
  { value: 'recommended', label: 'Onerilen' },
  { value: 'eta', label: 'En Hizli' },
  { value: 'rating', label: 'En Yuksek Puan' },
];

const currencyFormatter = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  maximumFractionDigits: 2,
});

function formatCurrency(value: number) {
  return currencyFormatter.format(value);
}

function ExploreFiltersInline({
  filters,
  onChange,
}: {
  filters: ExploreFilters;
  onChange: (next: ExploreFilters) => void;
}) {
  return (
    <Box className="rounded-brand border border-border-subtle bg-surface-raised p-content-md">
      <Text variant="label">Filtreler</Text>

      <View className="mt-content-sm flex-row flex-wrap gap-content-sm">
        {sortOptions.map((option) => {
          const isActive = filters.sortBy === option.value;
          return (
            <Pressable
              key={option.value}
              className={`rounded-pill px-content-md py-content-sm ${
                isActive ? 'bg-brand-500' : 'bg-surface-muted'
              }`}
              onPress={() => onChange({ ...filters, sortBy: option.value })}>
              <Text variant="caption" className={isActive ? 'text-white' : 'text-ink'}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View className="mt-content-md flex-row items-center justify-between">
        <Text>Yalnizca acik restoranlar</Text>
        <Switch
          value={filters.onlyOpen}
          onValueChange={(value) => onChange({ ...filters, onlyOpen: value })}
          trackColor={{ false: '#E7DDD1', true: '#F8A06F' }}
          thumbColor={filters.onlyOpen ? '#C75428' : '#FFFFFF'}
        />
      </View>

      <View className="mt-content-sm flex-row items-center justify-between">
        <Text>Ucretsiz teslimat</Text>
        <Switch
          value={filters.freeDeliveryOnly}
          onValueChange={(value) => onChange({ ...filters, freeDeliveryOnly: value })}
          trackColor={{ false: '#E7DDD1', true: '#F8A06F' }}
          thumbColor={filters.freeDeliveryOnly ? '#C75428' : '#FFFFFF'}
        />
      </View>
    </Box>
  );
}

function CategoryRail({
  categories,
  selectedCategory,
  onSelect,
}: {
  categories: ExploreCategory[];
  selectedCategory: string | null;
  onSelect: (next: string | null) => void;
}) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-content-sm">
      <Pressable
        className={`mr-content-sm rounded-pill px-content-md py-content-sm ${
          selectedCategory === null ? 'bg-brand-500' : 'bg-surface-muted'
        }`}
        onPress={() => onSelect(null)}>
        <Text variant="caption" className={selectedCategory === null ? 'text-white' : 'text-ink'}>
          Hepsi
        </Text>
      </Pressable>
      {categories.map((category) => {
        const isActive = selectedCategory === category.id;
        return (
          <Pressable
            key={category.id}
            className={`mr-content-sm rounded-pill px-content-md py-content-sm ${
              isActive ? 'bg-brand-500' : 'bg-surface-muted'
            }`}
            onPress={() => onSelect(isActive ? null : category.id)}>
            <Text variant="caption" className={isActive ? 'text-white' : 'text-ink'}>
              {category.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

function RestaurantResultCard({
  item,
  onPress,
}: {
  item: ExploreRestaurantCard;
  onPress: () => void;
}) {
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

      <Button className="mt-content-md" variant="secondary" label="Detaya Git" onPress={onPress} />
    </Box>
  );
}

export default function ExploreScreen() {
  const router = useRouter();
  const filtersSheetRef = useRef<BottomSheetModal>(null);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [appliedFilters, setAppliedFilters] = useState<ExploreFilters>({
    ...defaultExploreFilters,
  });
  const [draftFilters, setDraftFilters] = useState<ExploreFilters>({
    ...defaultExploreFilters,
  });

  const normalizedQuery = useMemo(() => searchText.trim(), [searchText]);
  const sheetSnapPoints = useMemo(() => ['52%'], []);
  const hasActiveFilters = useMemo(
    () =>
      appliedFilters.sortBy !== 'recommended' ||
      appliedFilters.onlyOpen ||
      appliedFilters.freeDeliveryOnly,
    [appliedFilters]
  );

  const searchQuery = useExploreSearchQuery({
    query: normalizedQuery.length > 0 ? normalizedQuery : undefined,
    category: selectedCategory ?? undefined,
    filters: appliedFilters,
  });

  const payloadCategory = searchQuery.data?.categories ?? [];
  const results = searchQuery.data?.items ?? [];

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-surface-base">
      <ScrollView contentContainerClassName="px-content-lg pb-content-2xl">
        <View className="mt-content-sm flex-row items-center justify-between">
          <View>
            <Text variant="display">Explore</Text>
            <Text className="mt-content-xs text-ink-soft">Mahallendeki dukkanlari kesfet</Text>
          </View>
          <Pressable
            className="h-11 w-11 items-center justify-center rounded-full bg-surface-raised"
            onPress={() => {
              setDraftFilters(appliedFilters);
              filtersSheetRef.current?.present();
            }}>
            <MaterialIcons name="tune" size={20} color="#1F1A17" />
          </Pressable>
        </View>

        <View className="mt-content-md rounded-brand border border-border-subtle bg-surface-raised px-content-md py-content-sm">
          <TextInput
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Restoran, urun veya kategori ara"
            placeholderTextColor="#8C817A"
            className="text-base text-ink"
          />
        </View>

        <CategoryRail
          categories={payloadCategory}
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {hasActiveFilters ? (
          <View className="mt-content-sm flex-row flex-wrap gap-content-xs">
            {appliedFilters.sortBy !== 'recommended' ? (
              <View className="rounded-pill bg-brand-100 px-content-sm py-content-xs">
                <Text variant="caption" className="text-brand-700">
                  Siralama: {sortOptions.find((option) => option.value === appliedFilters.sortBy)?.label}
                </Text>
              </View>
            ) : null}
            {appliedFilters.onlyOpen ? (
              <View className="rounded-pill bg-brand-100 px-content-sm py-content-xs">
                <Text variant="caption" className="text-brand-700">
                  Yalnizca Acik
                </Text>
              </View>
            ) : null}
            {appliedFilters.freeDeliveryOnly ? (
              <View className="rounded-pill bg-brand-100 px-content-sm py-content-xs">
                <Text variant="caption" className="text-brand-700">
                  Ucretsiz Teslimat
                </Text>
              </View>
            ) : null}
          </View>
        ) : null}

        {searchQuery.isLoading ? (
          <View className="mt-content-lg gap-content-sm">
            {[0, 1, 2].map((item) => (
              <View
                key={`explore-loading-${item}`}
                className="h-24 rounded-brand border border-border-subtle bg-surface-muted"
              />
            ))}
          </View>
        ) : null}

        {searchQuery.isError ? (
          <View className="mt-content-lg rounded-brand border border-feedback-danger bg-brand-50 p-content-lg">
            <Text variant="title" className="text-feedback-danger">
              Explore su an ulasilamiyor
            </Text>
            <Text className="mt-content-xs text-feedback-danger">
              {getExploreErrorMessage(searchQuery.error)}
            </Text>
            <Button
              className="mt-content-md"
              variant="secondary"
              label="Tekrar Dene"
              onPress={() => searchQuery.refetch()}
            />
          </View>
        ) : null}

        {!searchQuery.isLoading && !searchQuery.isError ? (
          <View className="mt-content-lg gap-content-sm">
            <Text variant="title">
              {searchQuery.data?.total ?? 0} sonuc listeleniyor
            </Text>

            {results.length === 0 ? (
              <View className="rounded-brand border border-border-subtle bg-surface-raised p-content-lg">
                <Text variant="title">Sonuc bulunamadi</Text>
                <Text className="mt-content-xs text-ink-soft">
                  Arama kelimeni veya filtrelerini degistirerek tekrar dene.
                </Text>
                <Button
                  className="mt-content-md"
                  variant="secondary"
                  label="Filtreleri Sifirla"
                  onPress={() => {
                    setAppliedFilters({ ...defaultExploreFilters });
                    setDraftFilters({ ...defaultExploreFilters });
                    setSelectedCategory(null);
                  }}
                />
              </View>
            ) : (
              results.map((item) => (
                <RestaurantResultCard
                  key={item.id}
                  item={item}
                  onPress={() => router.push(`/restaurant/${item.id}` as Href)}
                />
              ))
            )}
          </View>
        ) : null}
      </ScrollView>

      <BottomSheetModal
        ref={filtersSheetRef}
        snapPoints={sheetSnapPoints}
        enablePanDownToClose
        backgroundStyle={{ backgroundColor: '#FBF7F1' }}
        handleIndicatorStyle={{ backgroundColor: '#CBBEAF' }}>
        <BottomSheetView style={{ paddingHorizontal: 24, paddingBottom: 24 }}>
          <ExploreFiltersInline filters={draftFilters} onChange={setDraftFilters} />
          <View className="mt-content-md flex-row gap-content-sm">
            <Button
              className="flex-1"
              variant="secondary"
              label="Sifirla"
              onPress={() => setDraftFilters({ ...defaultExploreFilters })}
            />
            <Button
              className="flex-1"
              label="Uygula"
              onPress={() => {
                setAppliedFilters(draftFilters);
                filtersSheetRef.current?.dismiss();
              }}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    </SafeAreaView>
  );
}