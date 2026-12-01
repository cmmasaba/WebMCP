import { ToolDefinition } from './types';
import { searchProductsTool } from './product-search';
import { listCategoriesTool, browseCategoryTool } from './category-browse';
import { getPromotedBannersTool } from './banners';
import { getNavigationLinksTool } from './navigation';
import { getProductDetailsTool } from './product-details';

export const allTools: ToolDefinition[] = [
  searchProductsTool,
  listCategoriesTool,
  browseCategoryTool,
  getPromotedBannersTool,
  getNavigationLinksTool,
  getProductDetailsTool,
];

export type { ToolDefinition } from './types';
