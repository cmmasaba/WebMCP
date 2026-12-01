import { searchProducts } from '../../services/search';
import { searchProductsSchema, searchProductsMeta } from './schemas';
import { ToolDefinition } from './types';

export const searchProductsTool: ToolDefinition = {
  ...searchProductsMeta,
  inputSchema: searchProductsSchema,
  handler: async (input) => {
    const parsed = searchProductsSchema.parse(input);
    const products = await searchProducts({
      query: parsed.query,
      limit: parsed.limit,
      language: parsed.language,
    });
    return {
      content: [
        {
          type: 'text' as const,
          text: products.length > 0
            ? JSON.stringify(products, null, 2)
            : `No products found for "${parsed.query}".`,
        },
      ],
    };
  },
};
