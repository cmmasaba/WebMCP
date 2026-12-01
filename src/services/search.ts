import { Product } from '../types';

export interface SearchParams {
  query: string;
  limit?: number;
  language?: 'de' | 'fr';
}

/**
 * Product search via the Narrative API.
 * TODO: Wire to Narrative API endpoint with proper authentication.
 */
export async function searchProducts(params: SearchParams): Promise<Product[]> {
  // Stub — will call the Narrative API once integration is wired
  console.log(`[search] query="${params.query}" limit=${params.limit ?? 10} lang=${params.language ?? 'de'}`);
  return [];
}
