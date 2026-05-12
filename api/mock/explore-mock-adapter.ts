import {
  exploreSearchRequestSchema,
  exploreSearchResponseSchema,
  type ExploreCategory,
  type ExploreFilters,
  type ExploreRestaurantCard,
  type ExploreSearchRequest,
  type ExploreSearchResponse,
} from '@/api/contracts/explore';

export type ExploreMockErrorCode = 'RATE_LIMITED' | 'UNKNOWN';

export class ExploreMockError extends Error {
  readonly code: ExploreMockErrorCode;

  constructor(code: ExploreMockErrorCode, message: string) {
    super(message);
    this.name = 'ExploreMockError';
    this.code = code;
  }
}

const exploreCategories: ExploreCategory[] = [
  { id: 'vegetables', label: 'Sebze' },
  { id: 'bakery', label: 'Firindan' },
  { id: 'protein', label: 'Kasap' },
  { id: 'dessert', label: 'Tatli' },
  { id: 'breakfast', label: 'Kahvalti' },
  { id: 'drinks', label: 'Icecek' },
];

const exploreRestaurants: ExploreRestaurantCard[] = [
  {
    id: 'rst_101',
    name: 'Komsu Manav',
    cuisine: 'Taze Sebze ve Meyve',
    categoryId: 'vegetables',
    etaMinutes: 18,
    rating: 4.8,
    deliveryFee: 0,
    minOrderAmount: 120,
    isOpen: true,
    tags: ['organik', 'yerel'],
  },
  {
    id: 'rst_102',
    name: 'Firindan Sicak',
    cuisine: 'Unlu Mamuller',
    categoryId: 'bakery',
    etaMinutes: 24,
    rating: 4.6,
    deliveryFee: 19.9,
    minOrderAmount: 150,
    isOpen: true,
    tags: ['taze', 'kahvalti'],
  },
  {
    id: 'rst_103',
    name: 'Evin Kasabi',
    cuisine: 'Et ve Sarkuteri',
    categoryId: 'protein',
    etaMinutes: 30,
    rating: 4.7,
    deliveryFee: 24.9,
    minOrderAmount: 220,
    isOpen: false,
    tags: ['premium', 'gunluk kesim'],
  },
  {
    id: 'rst_104',
    name: 'Tatli Noktasi',
    cuisine: 'Pasta ve Tatli',
    categoryId: 'dessert',
    etaMinutes: 22,
    rating: 4.9,
    deliveryFee: 0,
    minOrderAmount: 140,
    isOpen: true,
    tags: ['firsat', 'ozel gun'],
  },
  {
    id: 'rst_105',
    name: 'Serinleyen Dukkan',
    cuisine: 'Icecek ve Atistirmalik',
    categoryId: 'drinks',
    etaMinutes: 16,
    rating: 4.5,
    deliveryFee: 0,
    minOrderAmount: 90,
    isOpen: true,
    tags: ['hizli teslimat', 'aksam acik'],
  },
];

function delay(ms = 420) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function normalize(value: string | undefined) {
  return (value ?? '').trim().toLowerCase();
}

function applyFilters(data: ExploreRestaurantCard[], filters: ExploreFilters) {
  let filtered = data;

  if (filters.onlyOpen) {
    filtered = filtered.filter((item) => item.isOpen);
  }

  if (filters.freeDeliveryOnly) {
    filtered = filtered.filter((item) => item.deliveryFee === 0);
  }

  const sorted = [...filtered];

  if (filters.sortBy === 'eta') {
    sorted.sort((a, b) => a.etaMinutes - b.etaMinutes);
    return sorted;
  }

  if (filters.sortBy === 'rating') {
    sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }

  sorted.sort((a, b) => b.rating - a.rating || a.etaMinutes - b.etaMinutes);
  return sorted;
}

export const exploreMockAdapter = {
  async search(payload: ExploreSearchRequest): Promise<ExploreSearchResponse> {
    const parsed = exploreSearchRequestSchema.parse(payload);
    await delay();

    const normalizedQuery = normalize(parsed.query);
    const normalizedCategory = normalize(parsed.category);

    if (normalizedQuery.includes('error')) {
      throw new ExploreMockError('UNKNOWN', 'Explore verisi su an alinamiyor.');
    }

    if (normalizedQuery.includes('throttle')) {
      throw new ExploreMockError('RATE_LIMITED', 'Kisa surede cok fazla arama yaptin.');
    }

    let results = exploreRestaurants;

    if (normalizedCategory.length > 0) {
      results = results.filter((item) => item.categoryId === normalizedCategory);
    }

    if (normalizedQuery.length > 0) {
      results = results.filter((item) => {
        if (item.name.toLowerCase().includes(normalizedQuery)) {
          return true;
        }

        if (item.cuisine.toLowerCase().includes(normalizedQuery)) {
          return true;
        }

        return item.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery));
      });
    }

    const filtered = applyFilters(results, parsed.filters);

    return exploreSearchResponseSchema.parse({
      categories: exploreCategories,
      applied: {
        query: parsed.query ?? '',
        category: parsed.category ?? null,
        filters: parsed.filters,
      },
      total: filtered.length,
      items: filtered,
    });
  },
};
