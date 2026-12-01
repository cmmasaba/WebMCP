import { z } from 'zod';

export const searchProductsSchema = z.object({
  query: z.string().default('schuhe').describe('Search query, e.g. "schuhe", "gartenmöbel", "jacke"'),
  limit: z.number().min(1).max(50).default(10).describe('Maximum number of results to return'),
  language: z.enum(['de', 'fr']).default('de').describe('Language for results'),
});

export const searchProductsMeta = {
  name: 'search_products',
  description:
    'Search for products in the shop by keyword. ' +
    'Returns product names, prices, images, and links. ' +
    'Use this to find specific products or explore what is available.',
};
