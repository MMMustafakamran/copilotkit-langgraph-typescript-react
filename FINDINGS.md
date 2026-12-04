# Findings: CopilotKit docs, LangGraph (TypeScript) + React

Open doc defects for https://docs.copilotkit.ai/langgraph-typescript (React pages), found by following each page verbatim in this harness.

Stack: `@copilotkit/react-core` 1.90.0, `@copilotkit/runtime` 1.90.0, `@ag-ui/client` 1.0.5 (the doc pins 1.0.2), Next.js 16.4.5, React 19.3.0 · `@langchain/langgraph` 1.7.5, `@langchain/core` 1.5.1, `@langchain/openai` 1.8.5, `@copilotkit/sdk-js` 1.90.2, `@ag-ui/langgraph` 0.0.47, `@langchain/langgraph-cli` 1.8.1 · Node 26.7.0, npm 12 · Microsoft Windows 11 Pro · docs snapshot 2026-11-30. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers

Probe evidence: CI probe run 46434509692 (2026-11-30), two runs per failing page. Entries marked *unconfirmed* still need a second probe day.

### [Components and surfaces](https://docs.copilotkit.ai/langgraph-typescript/generative-ui/components)

**#1** Following "step 3 only" on the LangGraph TypeScript quickstart, no component ever renders (*unconfirmed*, 2/2 CI runs).
- **Doc:** "Already have CopilotKit running? Do step 3 only. Your runtime needs no change … Your agent must pass the run's tools and context to its model, as in step 2. For a LangGraph Python agent, add `CopilotKitMiddleware`." Step 2 is a TanStack built-in agent; nothing says what a LangGraph TypeScript agent needs.
- **Result (2/2 CI runs):** the agent answers in plain text (a markdown table); no generative-UI surface appears. The quickstart graph (`agent/src/agent.ts`) calls the model with no tools and no context, so `render_ui` is never offered.
- **Confirmed by harness:** the sub-pages run on an `ADDED:` stand-in agent (`agent/src/showcase/components-agent.ts`, `createAgent` + `copilotkitMiddleware`).

### [Render agent state in your app](https://docs.copilotkit.ai/langgraph-typescript/shared-state/rendering-in-app)

**#2** The page as written crashes, and its "Try it" step can't be done with any agent the docs give for TypeScript (*unconfirmed*, 2/2 CI runs).
- **Doc:** `const { agent, isReady } = useAgent();` with "No agentId means the "default" agent", and "Ask the agent to add a task called "Write the launch post". A new item appears in the canvas list." The agent state is to be defined "in the shared-state setup for that framework", which shows no agent with `title` / `items`.
- **Error:** `useAgent: Agent 'default' not found after runtime sync (runtimeUrl=/api/copilotkit). Known agents: [sample_agent, …]`. On the harness copy (`agent="sample_agent"`) the agent replies "I can't add tasks directly here" and no item appears.

### [A2UI](https://docs.copilotkit.ai/langgraph-typescript/generative-ui/a2ui)

**#22** The dashboard never renders (*unconfirmed*, 2/2 CI runs).
- **Doc:** "The middleware finds tool results that contain A2UI operations. It renders them as surfaces in the chat." Run on the Dynamic Schema demo (the page has no demo of its own).
- **Error:** `A2UI render error: Cannot read properties of undefined (reading 'map')` / `Unable to display this surface: Cannot read properties of undefined (reading 'map')`, while the agent says the dashboard is ready.

### [Dynamic Schema A2UI](https://docs.copilotkit.ai/langgraph-typescript/generative-ui/a2ui/dynamic-schema)

**#23** Following the Code tab's LangGraph TS agent (`a2ui-dynamic.ts`, `generate_a2ui`), the surface never renders (*unconfirmed*, 2/2 CI runs).
- **Doc:** "The A2UI middleware intercepts the stream and renders cards progressively as data items arrive."
- **Error:** `A2UI render error: Cannot read properties of undefined (reading 'map')` / `Unable to display this surface: …`.

### [Adopt from A2UI](https://docs.copilotkit.ai/langgraph-typescript/generative-ui/components/from-a2ui)

**#24** No LangGraph TypeScript agent is given, and on a stand-in agent the `Airport` / `Arrow` card never renders (*unconfirmed*, 2/2 CI runs).
- **Doc:** "Your agent integration must also emit native 1.0 `a2ui_operations` through the `a2ui-surface` activity." The page never shows such an agent for LangGraph TypeScript.
- **Result:** empty assistant reply, no surface.

### [State and actions](https://docs.copilotkit.ai/langgraph-typescript/generative-ui/components/state-and-actions)

**#25** No LangGraph TypeScript agent is given, and on a stand-in agent no product card renders (*unconfirmed*, 2/2 CI runs).
- **Doc:** "You want a product card that the agent rendered to act like the rest of your app. It must show how many of the product are in the cart, add to the cart when the user clicks …"
- **Result:** empty assistant reply, no card, cart never fills.

### [Configurable](https://docs.copilotkit.ai/langgraph-typescript/configurable)

**#26** The page gives no frontend code and no runnable TypeScript graph (*unconfirmed*: not probed).
- **Doc:** the TypeScript tab is only `const result = await graph.invoke(input, { context: { tenantId: verifiedTenantId }, recursionLimit: 50 });` plus "Read the validated context through the node's LangGraph runtime. See LangGraph's runtime configuration guide …".
- **Result:** a reader has nothing to wire end to end: no context schema, node or frontend that sets the values.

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
- **#17** WebMCP: `searchOrders` is never defined. Since 2026-12-04 the "Keep one tool private" snippet (`DeleteOrder.tsx`) also calls an undefined `deleteOrder` and has no `"use client"`, and the `defaultWebMCPTools` `layout.tsx` snippet has no import.
- **#18** MCP Apps: `https://mcp.excalidraw.com` answers 308 (redirect to `/mcp`).
- **#19** Many Code tabs import helper files they never show (`suggestions.ts`, `chat.tsx`, `slot-marker`, `background.tsx`, `demo-layout.tsx`, `./openai-headers`); each is added in the harness (`ADDED:`).
- **#27** Guardrails & DLP: every code block is Python (`agent.py`, `guardrails.py`) on the LangGraph TypeScript page.
- **#20** `CopilotKitProvider` reads `Date.now()` during render; with `cacheComponents` on, Next.js dev shows an "N Issues" badge on every page (badge hidden in the harness).

## Build-only

- **#21** `tsc`: zod 3 / zod 4 type mismatches in the A2UI catalog / renderer files; `BaseMessage` imported from `@langchain/langgraph` (not exported) in `reasoning-agent.ts` / `gen-ui-tool-based.ts`; `import.meta` in CommonJS in `a2ui-fixed.ts`; `toReversed` needs lib es2023 in `agent-config.ts`; `ToolMessage` not exported from `@copilotkit/shared` (headless complete); `openai` 7 vs the 5.x `@copilotkit/voice` uses (`transcription-service.ts`).
