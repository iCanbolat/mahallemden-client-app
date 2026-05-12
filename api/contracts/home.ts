import { z } from 'zod';

export const homeScenarioSchema = z.enum(['default', 'empty']);

export const homeFeedRequestSchema = z.object({
  locationHint: z.string().trim().min(2).max(64).optional(),
  scenario: homeScenarioSchema.optional(),
});

export const homeLocationSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().min(1),
});

export const homeCampaignSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  ctaLabel: z.string().min(1),
});

export const homeCategorySchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  emoji: z.string().min(1),
});

export const homeRestaurantCardSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  cuisine: z.string().min(1),
  etaMinutes: z.number().int().positive(),
  rating: z.number().min(1).max(5),
  deliveryFee: z.number().nonnegative(),
  minOrderAmount: z.number().nonnegative(),
  isOpen: z.boolean(),
  tags: z.array(z.string().min(1)),
});

export const homeReorderItemSchema = z.object({
  id: z.string().min(1),
  restaurantId: z.string().min(1),
  restaurantName: z.string().min(1),
  productSummary: z.string().min(1),
  totalPrice: z.number().positive(),
  lastOrderedAtLabel: z.string().min(1),
});

export const homeFeedResponseSchema = z.object({
  location: homeLocationSchema,
  campaigns: z.array(homeCampaignSchema),
  categories: z.array(homeCategorySchema),
  featuredRestaurants: z.array(homeRestaurantCardSchema),
  reorderItems: z.array(homeReorderItemSchema),
});

export type HomeScenario = z.infer<typeof homeScenarioSchema>;
export type HomeFeedRequest = z.infer<typeof homeFeedRequestSchema>;
export type HomeLocation = z.infer<typeof homeLocationSchema>;
export type HomeCampaign = z.infer<typeof homeCampaignSchema>;
export type HomeCategory = z.infer<typeof homeCategorySchema>;
export type HomeRestaurantCard = z.infer<typeof homeRestaurantCardSchema>;
export type HomeReorderItem = z.infer<typeof homeReorderItemSchema>;
export type HomeFeedResponse = z.infer<typeof homeFeedResponseSchema>;
