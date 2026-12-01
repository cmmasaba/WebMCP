import { Banner } from '../types';
import { TtlCache } from './cache';
import { config } from '../config';

const bannerCache = new TtlCache<Banner[]>(config.cacheTtlBannersMs);
const CACHE_KEY = 'promoted_banners';

/**
 * Returns currently promoted banners via the Narrative API.
 * TODO: Wire to Narrative API endpoint.
 */
export async function getPromotedBanners(language: string = 'de'): Promise<Banner[]> {
  const cached = bannerCache.get(`${CACHE_KEY}_${language}`);
  if (cached) return cached;

  // Stub — returns empty list until data access layer is implemented
  console.log(`[banners] fetching promoted banners for lang=${language}`);
  const banners: Banner[] = [];

  bannerCache.set(`${CACHE_KEY}_${language}`, banners);
  return banners;
}
