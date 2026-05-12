import {
  homeFeedRequestSchema,
  homeFeedResponseSchema,
  type HomeCampaign,
  type HomeCategory,
  type HomeFeedRequest,
  type HomeFeedResponse,
  type HomeReorderItem,
  type HomeRestaurantCard,
} from '@/api/contracts/home';

export type HomeMockErrorCode = 'RATE_LIMITED' | 'UNKNOWN';

export class HomeMockError extends Error {
  readonly code: HomeMockErrorCode;

  constructor(code: HomeMockErrorCode, message: string) {
    super(message);
    this.name = 'HomeMockError';
    this.code = code;
  }
}

const homeCategories: HomeCategory[] = [
  { id: 'vegetables', label: 'Sebze', emoji: '🥬' },
  { id: 'bakery', label: 'Firindan', emoji: '🥖' },
  { id: 'protein', label: 'Kasap', emoji: '🥩' },
  { id: 'dessert', label: 'Tatli', emoji: '🍰' },
  { id: 'breakfast', label: 'Kahvalti', emoji: '🍳' },
  { id: 'drinks', label: 'Icecek', emoji: '🧃' },
];

const featuredRestaurants: HomeRestaurantCard[] = [
  {
    id: 'rst_101',
    name: 'Komsu Manav',
    cuisine: 'Taze Sebze ve Meyve',
    etaMinutes: 18,
    rating: 4.8,
    deliveryFee: 0,
    minOrderAmount: 120,
    isOpen: true,
    tags: ['Mahalle favorisi', 'Ayni gun hasat'],
  },
  {
    id: 'rst_102',
    name: 'Firindan Sicak',
    cuisine: 'Unlu Mamuller',
    etaMinutes: 24,
    rating: 4.6,
    deliveryFee: 19.9,
    minOrderAmount: 150,
    isOpen: true,
    tags: ['Simit 2 al 1 ode', 'Erken teslimat'],
  },
  {
    id: 'rst_103',
    name: 'Evin Kasabi',
    cuisine: 'Et ve Sarkuteri',
    etaMinutes: 32,
    rating: 4.7,
    deliveryFee: 24.9,
    minOrderAmount: 220,
    isOpen: false,
    tags: ['Aksam 22.00ye kadar', 'Guvenilir tedarik'],
  },
];

const reorderItems: HomeReorderItem[] = [
  {
    id: 'reo_01',
    restaurantId: 'rst_101',
    restaurantName: 'Komsu Manav',
    productSummary: 'Domates, salatalik, yesillik paketi',
    totalPrice: 289.9,
    lastOrderedAtLabel: 'Gecen hafta',
  },
  {
    id: 'reo_02',
    restaurantId: 'rst_102',
    restaurantName: 'Firindan Sicak',
    productSummary: 'Tam bugday ekmek + acma + pogaca',
    totalPrice: 174.5,
    lastOrderedAtLabel: '3 gun once',
  },
];

function delay(ms = 500) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function buildCampaigns(locationHint: string): HomeCampaign[] {
  return [
    {
      id: 'cmp_today',
      title: 'Gunluk pazar indirimi',
      subtitle: `${locationHint} icin secili urunlerde %20 avantaj`,
      ctaLabel: 'Kampanyayi ac',
    },
    {
      id: 'cmp_reorder',
      title: 'Tekrar siparise ozel kupon',
      subtitle: 'Son siparisindeki marketlerden 50 TL indirim',
      ctaLabel: 'Kuponu kullan',
    },
  ];
}

export const homeMockAdapter = {
  async getHomeFeed(payload: HomeFeedRequest = {}): Promise<HomeFeedResponse> {
    const parsed = homeFeedRequestSchema.parse(payload);
    await delay(550);

    const locationHint = parsed.locationHint ?? 'Kadikoy, Istanbul';
    const normalizedLocation = normalize(locationHint);

    if (normalizedLocation.includes('throttle')) {
      throw new HomeMockError('RATE_LIMITED', 'Cok fazla istek gonderildi. Lutfen tekrar dene.');
    }

    if (normalizedLocation.includes('error')) {
      throw new HomeMockError('UNKNOWN', 'Anlik bir sorun olustu. Home verisi alinamadi.');
    }

    if (parsed.scenario === 'empty') {
      return homeFeedResponseSchema.parse({
        location: {
          title: locationHint,
          subtitle: 'Bu bolge icin su an aktif liste bulunamadi.',
        },
        campaigns: [],
        categories: [],
        featuredRestaurants: [],
        reorderItems: [],
      });
    }

    return homeFeedResponseSchema.parse({
      location: {
        title: locationHint,
        subtitle: 'Tahmini teslimat 20-35 dakika',
      },
      campaigns: buildCampaigns(locationHint),
      categories: homeCategories,
      featuredRestaurants,
      reorderItems,
    });
  },
};
