import { listCategories, browseCategory } from '../../services/categories';
import { listCategoriesSchema, listCategoriesMeta, browseCategorySchema, browseCategoryMeta } from './schemas';
import { ToolDefinition } from './types';

export const listCategoriesTool: ToolDefinition = {
  ...listCategoriesMeta,
  inputSchema: listCategoriesSchema,
  handler: async (input) => {
    const params = listCategoriesSchema.parse(input);
    const categories = await listCategories(params.language);
    return {
      content: [
        {
          type: 'text' as const,
          text: categories.length > 0
            ? JSON.stringify(categories, null, 2)
            : 'No categories available.',
        },
      ],
    };
  },
};

export const browseCategoryTool: ToolDefinition = {
  ...browseCategoryMeta,
  inputSchema: browseCategorySchema,
  handler: async (input) => {
    const params = browseCategorySchema.parse(input);
    const products = await browseCategory({
      categoryId: params.category_id,
      page: params.page,
      limit: params.limit,
      sort: params.sort,
      language: params.language,
    });
    return {
      content: [
        {
          type: 'text' as const,
          text: products.length > 0
            ? JSON.stringify(products, null, 2)
            : `No products found in category "${params.category_id}".`,
        },
      ],
    };
  },
};
