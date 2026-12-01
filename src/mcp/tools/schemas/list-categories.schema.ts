import { z } from 'zod';

export const listCategoriesSchema = z.object({
  language: z.enum(['de', 'fr']).default('de').describe('Language for category names'),
});

export const listCategoriesMeta = {
  name: 'list_categories',
  description:
    'Returns the full category tree of the shop with category IDs, names, and URLs. ' +
    'Use a category ID with the browse_category tool to see products in that category.',
};
