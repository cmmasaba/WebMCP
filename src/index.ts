import { HttpFunction } from '@google-cloud/functions-framework';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import type { Transport } from '@modelcontextprotocol/sdk/shared/transport.js';
import { validateWinpToken } from './auth/validateToken';
import { config } from './config';
import { createMcpServer } from './mcp/server';
import { allTools } from './mcp/tools';
import { successResponse, errorResponse } from './utils/response';

export const webMcp: HttpFunction = async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');

  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'GET, POST');
    res.set('Access-Control-Allow-Headers', 'Content-Type, X-Winp-Token, Accept, Mcp-Session-Id');
    res.status(204).send('');
    return;
  }

  // Auth
  if (!config.skipAuth) {
    const token = req.headers['x-winp-token'] as string | undefined;
    if (!token) {
      res.status(401).json(errorResponse(401, ['Missing X-Winp-Token header']));
      return;
    }

    const authResult = await validateWinpToken(token);
    if (!authResult.success || !authResult.data) {
      res.status(401).json(errorResponse(401, [authResult.error ?? 'Invalid token']));
      return;
    }
  }

  const path = req.path || '/';

  // MCP Streamable HTTP transport route
  if (path === '/mcp') {
    const server = createMcpServer();
    const transport = new StreamableHTTPServerTransport();
    await server.connect(transport as unknown as Transport);

    try {
      await transport.handleRequest(req, res);
    } finally {
      await server.close();
      await transport.close();
    }
    return;
  }

  // Direct HTTP tool invocation route
  if (req.method === 'POST' && path === '/') {
    try {
      const rawPayload = typeof req.body.payload === 'string' ? JSON.parse(req.body.payload) : req.body.payload;
      const entry = Array.isArray(rawPayload) ? rawPayload[0] : rawPayload;
      const { tool: toolName, params } = entry ?? {};

      if (!toolName) {
        res.status(400).json(errorResponse(400, ['Missing "tool" in payload']));
        return;
      }

      const tool = allTools.find((t) => t.name === toolName);
      if (!tool) {
        const available = allTools.map((t) => t.name).join(', ');
        res.status(404).json(errorResponse(404, [`Unknown tool "${toolName}". Available: ${available}`]));
        return;
      }

      const result = await tool.handler(params ?? {});
      const text = result.content.map((c) => c.text).join('\n');
      const parsed = (() => {
        try { return JSON.parse(text); } catch { return text; }
      })();

      res.status(200).json(successResponse([{ tool: toolName, result: parsed }]));
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      res.status(500).json(errorResponse(500, [message]));
    }
    return;
  }

  res.status(404).json(errorResponse(404, ['Not found. Use POST / for HTTP tools or /mcp for MCP protocol.']));
};
