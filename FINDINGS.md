# Findings: CopilotKit docs, LangGraph (TypeScript) + React

Open doc defects for https://docs.copilotkit.ai/langgraph-typescript (React pages), found by following each page verbatim in this harness.

Stack: `@copilotkit/react-core` 1.90.0, `@copilotkit/runtime` 1.90.0, `@ag-ui/client` 1.0.5 (the doc pins 1.0.2), Next.js 16.4.5, React 19.3.0 · `@langchain/langgraph` 1.7.5, `@langchain/core` 1.5.1, `@langchain/openai` 1.8.5, `@copilotkit/sdk-js` 1.90.2, `@ag-ui/langgraph` 0.0.47, `@langchain/langgraph-cli` 1.8.1 · Node 26.7.0, npm 12 · Microsoft Windows 11 Pro · docs snapshot 2026-11-30. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers

(None confirmed yet: blockers are written from the CI probe.)

## Minor notes

- **#3** Threads Drawer: the snippet's provider has no `agentId`, so it resolves `default`; the LangGraph quickstart registers only `sample_agent` (harness adds a `default` alias).
- **#4** Headless Threads: `server.ts` uses `agent` and `verifyAppSession` without defining them; the App mount and provider are never shown.
- **#5** Headless UI: the complete example's Code tab has no agent or runtime route, but its check step ("ask the agent for the weather in Tokyo") needs an agent with `get_weather`; the minimal example works on any agent.
- **#6** Multimodal Attachments: `agentId="my-agent"` is never registered; the page assumes "a working CopilotChat".
- **#7** Voice: `<VoiceChat />` is not shown (the page says to render `<CopilotChat />` in its place); the `openai` package the transcription service imports is in no install step.
- **#8** Open, close, and feedback: `analytics` is undefined; the page doesn't say where `OpenChatButton` mounts.
- **#9** Programmatic Control: the page never shows where `<AgentTrigger>` mounts or which runtime / agent name it uses.
- **#10** Shared State: "See `src/agent/shared-state-read-write.ts`", but only its state annotation is shown, with no Code tab or link.
- **#11** Components as Tools: `page.tsx` imports `./pie-chart` and `./suggestions`, never shown.
- **#12** Fixed Schema A2UI: `a2ui-fixed.ts` loads `a2ui_schemas/booked_schema.json`, never shown (the graph throws ENOENT on load without it).
- **#13** Dynamic Schema A2UI: the Code tab's runtime route registers no `declarative-gen-ui` agent; the page's own route (`/api/copilotkit-declarative-gen-ui`) is never shown.
- **#14** A2UI: the "How it works" snippet is Python on a TypeScript page.
- **#15** Governed Action Approval UI: the `useInterrupt` path's agent is given in Python only.
- **#16** Readables (custom graph): `RunnableConfig` is used but never imported, and no graph is built around `chat_node`.
- **#17** WebMCP: `searchOrders` is never defined.
- **#18** MCP Apps: `https://mcp.excalidraw.com` answers 308 (redirect to `/mcp`).
- **#19** Many Code tabs import helper files they never show (`suggestions.ts`, `chat.tsx`, `slot-marker`, `background.tsx`, `demo-layout.tsx`, `./openai-headers`); each is added in the harness (`ADDED:`).
- **#20** `CopilotKitProvider` reads `Date.now()` during render; with `cacheComponents` on, Next.js dev shows an "N Issues" badge on every page (badge hidden in the harness).

## Build-only

- **#21** `tsc`: zod 3 / zod 4 type mismatches in the A2UI catalog / renderer files; `BaseMessage` imported from `@langchain/langgraph` (not exported) in `reasoning-agent.ts` / `gen-ui-tool-based.ts`; `import.meta` in CommonJS in `a2ui-fixed.ts`; `toReversed` needs lib es2023 in `agent-config.ts`; `ToolMessage` not exported from `@copilotkit/shared` (headless complete); `openai` 7 vs the 5.x `@copilotkit/voice` uses (`transcription-service.ts`).
