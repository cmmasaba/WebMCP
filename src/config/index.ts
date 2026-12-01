import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env['PORT'] ?? '3000', 10),
  adminBaseUrl: process.env['ADMIN_BASE_URL'] ?? 'https://admin-test.example.com',
  modulePath: process.env['MODULE_PATH'] ?? 'web-mcp',
  moduleScope: process.env['MODULE_SCOPE'] ?? 'web-mcp',
  shopBaseUrl: process.env['SHOP_BASE_URL'] ?? 'https://www.example-shop.com',
  cacheTtlCategoriesMs: parseInt(process.env['CACHE_TTL_CATEGORIES_MS'] ?? '3600000', 10),
  cacheTtlBannersMs: parseInt(process.env['CACHE_TTL_BANNERS_MS'] ?? '900000', 10),
  skipAuth: process.env['SKIP_AUTH'] === 'true',
};
