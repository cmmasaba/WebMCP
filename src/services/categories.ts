import { Category, Product } from '../types';
import { TtlCache } from './cache';
import { config } from '../config';

const categoryCache = new TtlCache<Category[]>(config.cacheTtlCategoriesMs);
const CACHE_KEY = 'category_tree';

export interface BrowseCategoryParams {
  categoryId: string;
  page?: number;
  limit?: number;
  sort?: string;
  language?: 'de' | 'fr';
}

/**
 * Returns the full category tree via the Narrative API.
 * TODO: Wire to Narrative API endpoint.
 */
export async function listCategories(language: string = 'de'): Promise<Category[]> {
  const cached = categoryCache.get(`${CACHE_KEY}_${language}`);
  if (cached) return cached;

  // Stub — returns empty tree until data access layer is implemented
  console.log(`[categories] fetching tree for lang=${language}`);
  const tree: Category[] = [];

  categoryCache.set(`${CACHE_KEY}_${language}`, tree);
  return tree;
}

/**
 * Browse products within a specific category via the Narrative API.
 * TODO: Wire to Narrative API endpoint.
 */
export async function browseCategory(params: BrowseCategoryParams): Promise<Product[]> {
  console.log(`[categories] browsing category=${params.categoryId} page=${params.page ?? 1} lang=${params.language ?? 'de'}`);
  return [];
}
