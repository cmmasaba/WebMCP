import { getNavigationLinks } from '../../services/navigation';
import { navigationLinksMeta, navigationLinksSchema } from './schemas';
import { ToolDefinition } from './types';

export const getNavigationLinksTool: ToolDefinition = {
  ...navigationLinksMeta,
  inputSchema: navigationLinksSchema,
  handler: async () => {
    const links = getNavigationLinks();
    return {
      content: [
        {
          type: 'text' as const,
          text: JSON.stringify(links, null, 2),
        },
      ],
    };
  },
};
