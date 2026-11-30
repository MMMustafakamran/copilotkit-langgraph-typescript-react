/**
 * Group B pages (generative UI) of https://docs.copilotkit.ai/langgraph-typescript.
 * Page agents: agent/group-b/langgraph.json (LangGraph CLI, port 8163). Agent names on the shared
 * runtime: frontend/harness/agents-b.ts; pages with their own runtime register theirs in it
 * (frontend/app/api/copilotkit-<x>/).
 */
export const PAGES_B = [
  {
    id: 'tool-rendering', name: 'Generative UI - Tool Rendering (per-tool)', videoName: 'ToolRendering',
    docPath: 'generative-ui/tool-rendering', route: 'tool-rendering',
    ideFile: 'frontend/app/tool-rendering/(app)/tool-renderers.tsx', startLine: 1, endLine: 68,
    extraTabs: [
      { filePath: 'frontend/app/tool-rendering/(app)/page.tsx', startLine: 1, endLine: 15 },
      { filePath: 'agent/src/showcase/tool-rendering.ts', startLine: 57, endLine: 72 },
    ],
    prompt: "What's the weather in San Francisco?",
  },
  {
    id: 'tool-rendering-default', name: 'Generative UI - Tool Rendering (default catch-all)', videoName: 'ToolRenderingDefault',
    docPath: 'generative-ui/tool-rendering', route: 'tool-rendering-default-catchall',
    ideFile: 'frontend/app/tool-rendering-default-catchall/page.tsx', startLine: 40, endLine: 57,
    prompt: 'Find flights from SFO to JFK.',
  },
  {
    id: 'tool-rendering-custom', name: 'Generative UI - Tool Rendering (custom catch-all)', videoName: 'ToolRenderingCustom',
    docPath: 'generative-ui/tool-rendering', route: 'tool-rendering-custom-catchall',
    ideFile: 'frontend/app/tool-rendering-custom-catchall/page.tsx', startLine: 36, endLine: 64,
    extraTabs: [{ filePath: 'frontend/app/tool-rendering-custom-catchall/custom-catchall-renderer.tsx', startLine: 1, endLine: 60 }],
    prompt: 'Roll a d20',
  },
  {
    id: 'tool-based', name: 'Generative UI - Components as Tools', videoName: 'ComponentsAsTools',
    docPath: 'generative-ui/tool-based', route: 'gen-ui-tool-based',
    ideFile: 'frontend/app/gen-ui-tool-based/page.tsx', startLine: 12, endLine: 48,
    extraTabs: [
      { filePath: 'frontend/app/gen-ui-tool-based/bar-chart.tsx', startLine: 1, endLine: 30 },
      { filePath: 'agent/src/showcase/gen-ui-tool-based.ts', startLine: 1, endLine: 83 },
    ],
    prompt: 'Show me a bar chart of quarterly sales: Q1 120, Q2 150, Q3 170, Q4 210.',
  },
  {
    id: 'state-rendering', name: 'Generative UI - State Rendering', videoName: 'StateRendering',
    docPath: 'generative-ui/state-rendering', route: 'shared-state-streaming',
    // Same demo as the page's Code tab: route and agent are group C's shared-state-streaming.
    ideFile: 'frontend/app/shared-state-streaming/page.tsx', startLine: 25, endLine: 43,
    extraTabs: [{ filePath: 'agent/src/showcase/shared-state-streaming.ts', startLine: 1, endLine: 182 }],
    prompt: 'Write a short poem about autumn leaves.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components', name: 'Generative UI - Components and surfaces (step 3 only)', videoName: 'Components',
    docPath: 'generative-ui/components', route: 'generative-ui/components',
    ideFile: 'frontend/app/generative-ui/components/providers.tsx', startLine: 1, endLine: 13,
    extraTabs: [
      { filePath: 'frontend/app/generative-ui/components/page.tsx', startLine: 1, endLine: 7 },
      { filePath: 'frontend/app/api/copilotkit-components/[[...slug]]/route.ts', startLine: 1, endLine: 28 },
    ],
    prompt: 'Compare the Starter, Team, and Enterprise plans in a table',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-surfaces', name: 'Generative UI - Components: Surfaces', videoName: 'ComponentsSurfaces',
    docPath: 'generative-ui/components/surfaces', route: 'generative-ui/components-sub/surfaces',
    ideFile: 'frontend/app/generative-ui/components-sub/surfaces/page.tsx', startLine: 12, endLine: 49,
    extraTabs: [{ filePath: 'agent/src/showcase/components-agent.ts', startLine: 1, endLine: 13 }],
    prompt: "Show two running shoes in the featured products area: AeroRun 79 dollars image https://picsum.photos/200, Trail 59 dollars image https://picsum.photos/201. No questions.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-catalogs', name: 'Generative UI - Components: Catalogs', videoName: 'ComponentsCatalogs',
    docPath: 'generative-ui/components/catalogs', route: 'generative-ui/components-sub/catalogs',
    ideFile: 'frontend/app/generative-ui/components-sub/catalogs/catalog.tsx', startLine: 1, endLine: 42,
    extraTabs: [
      { filePath: 'frontend/app/generative-ui/components-sub/catalogs/page.tsx', startLine: 1, endLine: 16 },
      { filePath: 'agent/src/showcase/components-agent.ts', startLine: 1, endLine: 13 },
    ],
    prompt: 'Show me two running shoes as product cards in a grid.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-standard-catalog', name: 'Generative UI - Components: Standard catalog', videoName: 'ComponentsStandardCatalog',
    docPath: 'generative-ui/components/standard-catalog', route: 'generative-ui/components-sub/standard-catalog',
    ideFile: 'frontend/app/generative-ui/components-sub/standard-catalog/page.tsx', startLine: 1, endLine: 21,
    prompt: 'Show a table of three plans, Starter 19 dollars 3 seats, Growth 49 dollars 10 seats, Business 99 dollars 25 seats, and a bar chart of the prices. No questions.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-state-actions', name: 'Generative UI - Components: State and actions', videoName: 'ComponentsStateActions',
    docPath: 'generative-ui/components/state-and-actions', route: 'generative-ui/components-sub/state-and-actions',
    ideFile: 'frontend/app/generative-ui/components-sub/state-and-actions/catalog.tsx', startLine: 16, endLine: 53,
    extraTabs: [{ filePath: 'frontend/app/generative-ui/components-sub/state-and-actions/page.tsx', startLine: 1, endLine: 47 }],
    prompt: 'Show me product cards for productId shoe-1 named Runner and productId shoe-2 named Trail.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-theming', name: 'Generative UI - Components: Theming', videoName: 'ComponentsTheming',
    docPath: 'generative-ui/components/theming', route: 'generative-ui/components-sub/theming',
    ideFile: 'frontend/app/generative-ui/components-sub/theming/page.tsx', startLine: 1, endLine: 25,
    prompt: 'Show me a card with a title, a short description and a primary button.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-transports', name: 'Generative UI - Components: Transports', videoName: 'ComponentsTransports',
    docPath: 'generative-ui/components/transports', route: 'generative-ui/components-sub/transports',
    ideFile: 'frontend/app/generative-ui/components-sub/transports/page.tsx', startLine: 1, endLine: 15,
    prompt: 'Show me a card with a seats slider and a price label.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-markdown-mode', name: 'Generative UI - Components: Markdown mode', videoName: 'ComponentsMarkdownMode',
    docPath: 'generative-ui/components/markdown-mode', route: 'generative-ui/components-sub/markdown-mode',
    ideFile: 'frontend/app/generative-ui/components-sub/markdown-mode/page.tsx', startLine: 1, endLine: 15,
    prompt: 'Show me a card with a seats slider and a price label.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-from-a2ui', name: 'Generative UI - Components: Adopt from A2UI', videoName: 'ComponentsFromA2UI',
    docPath: 'generative-ui/components/from-a2ui', route: 'generative-ui/components-sub/from-a2ui',
    ideFile: 'frontend/app/generative-ui/components-sub/from-a2ui/page.tsx', startLine: 1, endLine: 37,
    prompt: 'Render UI with two Airport components and an Arrow between them: SFO San Francisco, then JFK New York. No questions.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'a2ui', name: 'Generative UI - A2UI', videoName: 'A2UI',
    docPath: 'generative-ui/a2ui', route: 'declarative-gen-ui',
    // The overview page has no demo of its own; it points at Dynamic Schema, whose demo is used here.
    ideFile: 'frontend/app/declarative-gen-ui/page.tsx', startLine: 27, endLine: 41,
    extraTabs: [
      { filePath: 'frontend/app/declarative-gen-ui/a2ui/catalog.ts', startLine: 1, endLine: 22 },
      { filePath: 'frontend/app/api/copilotkit-declarative-gen-ui/route.ts', startLine: 1, endLine: 49 },
    ],
    prompt: 'Show me my sales dashboard for this quarter.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'a2ui-dynamic', name: 'Generative UI - A2UI Dynamic Schema', videoName: 'A2UIDynamicSchema',
    docPath: 'generative-ui/a2ui/dynamic-schema', route: 'declarative-gen-ui',
    ideFile: 'frontend/app/declarative-gen-ui/page.tsx', startLine: 27, endLine: 41,
    extraTabs: [
      { filePath: 'agent/src/showcase/a2ui-dynamic.ts', startLine: 1, endLine: 56 },
      { filePath: 'frontend/app/api/copilotkit-declarative-gen-ui/route.ts', startLine: 1, endLine: 49 },
    ],
    prompt: 'Show me my sales dashboard for this quarter.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'a2ui-fixed', name: 'Generative UI - A2UI Fixed Schema', videoName: 'A2UIFixedSchema',
    docPath: 'generative-ui/a2ui/fixed-schema', route: 'a2ui-fixed-schema',
    ideFile: 'frontend/app/a2ui-fixed-schema/page.tsx', startLine: 26, endLine: 41,
    extraTabs: [
      { filePath: 'agent/src/showcase/a2ui-fixed.ts', startLine: 89, endLine: 118 },
      { filePath: 'frontend/app/api/copilotkit-a2ui-fixed-schema/route.ts', startLine: 1, endLine: 37 },
    ],
    prompt: 'Find me a flight from SFO to JFK on United for $289',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'json-render', name: 'Generative UI - JSON Render', videoName: 'JsonRender',
    docPath: 'generative-ui/json-render', route: 'declarative-json-render',
    ideFile: 'frontend/app/declarative-json-render/chat.tsx', startLine: 1, endLine: 25,
    extraTabs: [{ filePath: 'agent/src/showcase/byoc-json-render.ts', startLine: 1, endLine: 180 }],
    prompt: 'Show me the sales dashboard with metrics and a revenue chart',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'hashbrown', name: 'Generative UI - Hashbrown', videoName: 'Hashbrown',
    docPath: 'generative-ui/hashbrown', route: 'declarative-hashbrown',
    ideFile: 'frontend/app/declarative-hashbrown/page.tsx', startLine: 1, endLine: 30,
    extraTabs: [{ filePath: 'agent/src/showcase/byoc-hashbrown.ts', startLine: 1, endLine: 124 }],
    prompt: 'Show me a sales summary with a chart',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'mcp-apps', name: 'Generative UI - MCP Apps', videoName: 'McpApps',
    docPath: 'generative-ui/mcp-apps', route: 'mcp-apps',
    ideFile: 'frontend/app/api/copilotkit-mcp-apps/[[...slug]]/route.ts', startLine: 39, endLine: 64,
    extraTabs: [{ filePath: 'frontend/app/mcp-apps/page.tsx', startLine: 25, endLine: 38 }],
    prompt: 'Use Excalidraw to draw a simple flowchart with three steps.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'open-generative-ui', name: 'Generative UI - Open Generative UI', videoName: 'OpenGenerativeUI',
    docPath: 'generative-ui/open-generative-ui', route: 'open-gen-ui',
    ideFile: 'frontend/app/api/copilotkit-ogui/route.ts', startLine: 36, endLine: 50,
    extraTabs: [{ filePath: 'frontend/app/open-gen-ui/page.tsx', startLine: 28, endLine: 47 }],
    prompt: 'build me a simple greeting card',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'open-generative-ui-advanced', name: 'Generative UI - Open Generative UI (sandbox functions)', videoName: 'OpenGenerativeUIAdvanced',
    docPath: 'generative-ui/open-generative-ui', route: 'open-gen-ui-advanced',
    ideFile: 'frontend/app/open-gen-ui-advanced/page.tsx', startLine: 1, endLine: 58,
    extraTabs: [{ filePath: 'frontend/app/open-gen-ui-advanced/sandbox-functions.ts', startLine: 1, endLine: 69 }],
    prompt: 'Ping the host (calls notifyHost)',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
];
