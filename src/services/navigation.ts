import { NavigationLink } from '../types';
import { config } from '../config';

const BASE = config.shopBaseUrl;

/**
 * Returns all actionable navigation links on the site.
 * These are structural links that rarely change, so they are hardcoded.
 */
export function getNavigationLinks(): NavigationLink[] {
  return [
    { name: 'Customer Service', url: `${BASE}/kundenservice`, type: 'customer_service' },
    { name: 'My Account', url: `${BASE}/customer/account`, type: 'account' },
    { name: 'Login', url: `${BASE}/customer/account/login`, type: 'account' },
    { name: 'Shopping Basket', url: `${BASE}/checkout/cart`, type: 'shopping' },
    { name: 'Jobs', url: `${BASE}/jobs`, type: 'info' },
    { name: 'Language: Deutsch', url: `${BASE}/?___store=de`, type: 'language' },
    { name: 'Language: Français', url: `${BASE}/?___store=fr`, type: 'language' },
  ];
}
