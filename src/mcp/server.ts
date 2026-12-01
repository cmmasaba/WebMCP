import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { allTools } from './tools';

export function createMcpServer(): McpServer {
  const server = new McpServer({
    name: 'admin-fn-web-mcp',
    version: '1.0.0',
  });

  for (const tool of allTools) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (server.tool as any)(
      tool.name,
      tool.description,
      tool.inputSchema.shape,
      async (args: Record<string, unknown>) => {
        try {
          return await tool.handler(args);
        } catch (error: unknown) {
          const message = error instanceof Error ? error.message : String(error);
          return {
            content: [{ type: 'text' as const, text: `Error: ${message}` }],
            isError: true,
          };
        }
      }
    );
  }

  return server;
}
