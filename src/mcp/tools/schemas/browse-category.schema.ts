import { z } from 'zod';

export const browseCategorySchema = z.object({
  category_id: z.string().default('shoes').describe('Category ID from list_categories, e.g. "shoes", "garden", "electronics"'),
  page: z.number().min(1).default(1).describe('Page number'),
  limit: z.number().min(1).max(50).default(10).describe('Products per page'),
  sort: z.string().default('name').describe('Sort order: "price_asc", "price_desc", "name"'),
  language: z.enum(['de', 'fr']).default('de').describe('Language'),
});

export const browseCategoryMeta = {
  name: 'browse_category',
  description:
    'Browse products in a specific category. Get category IDs from list_categories first. ' +
    'Returns a list of products with titles, prices, images, and links.',
};
