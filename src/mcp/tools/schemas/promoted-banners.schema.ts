import { z } from 'zod';

export const promotedBannersSchema = z.object({
  language: z.enum(['de', 'fr']).default('de').describe('Language'),
});

export const promotedBannersMeta = {
  name: 'get_promoted_banners',
  description:
    'Returns current promotional banners on the shop homepage. ' +
    'Each banner includes a title, image, link, and filter query. ' +
    'Use search_products or browse_category with the filter to find related products.',
};
