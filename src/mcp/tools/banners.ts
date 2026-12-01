import { getPromotedBanners } from '../../services/banners';
import { promotedBannersSchema, promotedBannersMeta } from './schemas';
import { ToolDefinition } from './types';

export const getPromotedBannersTool: ToolDefinition = {
  ...promotedBannersMeta,
  inputSchema: promotedBannersSchema,
  handler: async (input) => {
    const params = promotedBannersSchema.parse(input);
    const banners = await getPromotedBanners(params.language ?? 'de');
    return {
      content: [
        {
          type: 'text' as const,
          text: banners.length > 0
            ? JSON.stringify(banners, null, 2)
            : 'No promoted banners available.',
        },
      ],
    };
  },
};
