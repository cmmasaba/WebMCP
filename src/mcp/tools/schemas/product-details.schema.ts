import { z } from 'zod';

export const productDetailsSchema = z.object({
  product_id: z.string().describe('Product ID or SKU'),
  language: z.enum(['de', 'fr']).default('de').describe('Language for product details'),
});

export const productDetailsMeta = {
  name: 'get_product_details',
  description:
    'Get detailed information about a specific product including title, description, ' +
    'price, availability, sizes, images, and related products.',
};
