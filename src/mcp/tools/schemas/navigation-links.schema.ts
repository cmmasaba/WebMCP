import { z } from 'zod';

export const navigationLinksSchema = z.object({});

export const navigationLinksMeta = {
  name: 'get_navigation_links',
  description:
    'Returns all actionable navigation links on the shop website, ' +
    'including customer service, account management, shopping basket, ' +
    'language switching, jobs, and other key pages.',
};
