import { z } from 'zod';

export const exploreSortSchema = z.enum(['recommended', 'eta', 'rating']);

export const exploreFiltersSchema = z.object({
  sortBy: exploreSortSchema,
  onlyOpen: z.boolean(),
  freeDeliveryOnly: z.boolean(),
});

export const exploreSearchRequestSchema = z.object({
  query: z.string().trim().max(64).optional(),
  category: z.string().trim().min(1).optional(),
  filters: exploreFiltersSchema,
});

export const exploreCategorySchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
});

export const exploreRestaurantCardSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  cuisine: z.string().min(1),
  categoryId: z.string().min(1),
  etaMinutes: z.number().int().positive(),
  rating: z.number().min(1).max(5),
  deliveryFee: z.number().nonnegative(),
  minOrderAmount: z.number().nonnegative(),
  isOpen: z.boolean(),
  tags: z.array(z.string().min(1)),
});

export const exploreSearchResponseSchema = z.object({
  categories: z.array(exploreCategorySchema),
  applied: z.object({
    query: z.string(),
    category: z.string().nullable(),
    filters: exploreFiltersSchema,
  }),
  total: z.number().int().nonnegative(),
  items: z.array(exploreRestaurantCardSchema),
});

export const defaultExploreFilters = {
  sortBy: 'recommended',
  onlyOpen: false,
  freeDeliveryOnly: false,
} as const;

export type ExploreSort = z.infer<typeof exploreSortSchema>;
export type ExploreFilters = z.infer<typeof exploreFiltersSchema>;
export type ExploreSearchRequest = z.infer<typeof exploreSearchRequestSchema>;
export type ExploreCategory = z.infer<typeof exploreCategorySchema>;
export type ExploreRestaurantCard = z.infer<typeof exploreRestaurantCardSchema>;
export type ExploreSearchResponse = z.infer<typeof exploreSearchResponseSchema>;
