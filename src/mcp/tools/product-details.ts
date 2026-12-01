import { getProductDetails } from '../../services/product-details';
import { productDetailsSchema, productDetailsMeta } from './schemas';
import { ToolDefinition } from './types';

export const getProductDetailsTool: ToolDefinition = {
  ...productDetailsMeta,
  inputSchema: productDetailsSchema,
  handler: async (input) => {
    const parsed = productDetailsSchema.parse(input);
    const product = await getProductDetails({
      productId: parsed.product_id,
      language: parsed.language,
    });
    return {
      content: [
        {
          type: 'text' as const,
          text: product
            ? JSON.stringify(product, null, 2)
            : `No product found with ID "${parsed.product_id}".`,
        },
      ],
    };
  },
};
