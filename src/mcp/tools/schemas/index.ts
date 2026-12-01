export { searchProductsSchema, searchProductsMeta } from './search-products.schema';
export { listCategoriesSchema, listCategoriesMeta } from './list-categories.schema';
export { browseCategorySchema, browseCategoryMeta } from './browse-category.schema';
export { promotedBannersSchema, promotedBannersMeta } from './promoted-banners.schema';
export { navigationLinksSchema, navigationLinksMeta } from './navigation-links.schema';
export { productDetailsSchema, productDetailsMeta } from './product-details.schema';

import { searchProductsSchema, searchProductsMeta } from './search-products.schema';
import { listCategoriesSchema, listCategoriesMeta } from './list-categories.schema';
import { browseCategorySchema, browseCategoryMeta } from './browse-category.schema';
import { promotedBannersSchema, promotedBannersMeta } from './promoted-banners.schema';
import { navigationLinksSchema, navigationLinksMeta } from './navigation-links.schema';
import { productDetailsSchema, productDetailsMeta } from './product-details.schema';

export const allSchemas = [
  { schema: searchProductsSchema, meta: searchProductsMeta },
  { schema: listCategoriesSchema, meta: listCategoriesMeta },
  { schema: browseCategorySchema, meta: browseCategoryMeta },
  { schema: promotedBannersSchema, meta: promotedBannersMeta },
  { schema: navigationLinksSchema, meta: navigationLinksMeta },
  { schema: productDetailsSchema, meta: productDetailsMeta },
];
