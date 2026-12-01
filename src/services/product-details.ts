export interface ProductDetails {
  sku: string;
  title: string;
  description: string;
  price: string;
  currency: string;
  availability: string;
  imageUrl: string;
  productUrl: string;
  sizes: string[];
  colors: string[];
}

export interface ProductDetailsParams {
  productId: string;
  language?: 'de' | 'fr';
}

/**
 * Fetch detailed product information via the Narrative API.
 * TODO: Wire to Narrative API endpoint with proper authentication.
 */
export async function getProductDetails(params: ProductDetailsParams): Promise<ProductDetails | null> {
  // Stub — will call the Narrative API once integration is wired
  console.log(`[product-details] id="${params.productId}" lang=${params.language ?? 'de'}`);
  return null;
}
