/**
 * WebMCP tool registration utility.
 * Loads tool schemas from tool-schemas.json and registers page-specific tools
 * via navigator.modelContext.registerTool().
 *
 * Execute handlers try the backend API first, falling back to mock data.
 */

// Backend URL — change to your Cloud Run URL for production
const API_BASE = window.WEBMCP_API_BASE || 'http://localhost:8080';

/**
 * Call the backend HTTP tool endpoint, falling back to mock data on failure.
 */
async function callBackendTool(toolName, params) {
  try {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ payload: [{ tool: toolName, params }] }),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    const result = data.payload?.[0]?.result;
    return {
      content: [{ type: 'text', text: typeof result === 'string' ? result : JSON.stringify(result, null, 2) }],
    };
  } catch (err) {
    console.warn(`[WebMCP] Backend call failed for "${toolName}", using mock data:`, err.message);
    return getMockResult(toolName, params);
  }
}

/**
 * Register a set of tools on the current page via WebMCP API.
 * @param {string[]} toolNames - Names of tools to register on this page
 */
async function registerTools(toolNames) {
  // Check if WebMCP API is available
  if (!('modelContext' in navigator)) {
    console.warn('[WebMCP] navigator.modelContext not available. Install the WebMCP Chrome extension.');
    updateToolIndicator(toolNames, false);
    return;
  }

  try {
    const res = await fetch('./js/tool-schemas.json');
    const allSchemas = await res.json();
    const pageTools = allSchemas.filter(t => toolNames.includes(t.name));

    for (const tool of pageTools) {
      navigator.modelContext.registerTool({
        name: tool.name,
        description: tool.description,
        inputSchema: tool.inputSchema,
        execute: (params) => callBackendTool(tool.name, params),
      });
    }

    console.log(`[WebMCP] Registered ${pageTools.length} tools:`, pageTools.map(t => t.name));
    updateToolIndicator(toolNames, true);
  } catch (err) {
    console.error('[WebMCP] Failed to register tools:', err);
    updateToolIndicator(toolNames, false);
  }
}

/**
 * Update the on-page indicator showing which tools are active.
 */
function updateToolIndicator(toolNames, registered) {
  const indicator = document.getElementById('webmcp-tools');
  if (!indicator) return;

  const status = registered ? 'Registered' : 'Not registered (extension not detected)';
  const statusClass = registered ? 'status-active' : 'status-inactive';

  indicator.innerHTML = `
    <div class="tools-header">
      <span class="tools-icon">&#9881;</span>
      WebMCP Tools <span class="tools-status ${statusClass}">${status}</span>
    </div>
    <div class="tools-list">
      ${toolNames.map(name => `<span class="tool-badge">${name}</span>`).join('')}
    </div>
  `;
}
