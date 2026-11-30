/**
 * Group C pages (shared state, human in the loop, WebMCP, sub-agents, readables) of
 * https://docs.copilotkit.ai/langgraph-typescript. Spread into PAGES in pages.config.ts.
 * Graphs: agent/group-c/langgraph.json (LangGraph CLI on 8164); agent names: frontend/harness/agents-c.ts.
 * No entry (nothing a reader can run): configurable, subgraphs, guardrails.
 */
export const PAGES_C = [
  {
    id: 'shared-state', name: 'Shared State - read and write', videoName: 'SharedState',
    docPath: 'shared-state', route: 'shared-state-read-write',
    ideFile: 'frontend/app/shared-state-read-write/page.tsx', startLine: 39, endLine: 82,
    extraTabs: [
      { filePath: 'agent/src/showcase/shared-state-read-write.ts', startLine: 58, endLine: 73 },
      { filePath: 'frontend/app/shared-state-read-write/notes-card.tsx', startLine: 33, endLine: 60 },
    ],
    prompt: 'Remember that I love hiking. Also, what is my name?',
    waitAfterPromptMs: 20000, // recorder: the text reply lands before set_notes fills the scratch pad, so a shorter wait ends the take mid-run
  },
  {
    // The doc's page as published (provider with no agent, Canvas calls useAgent() with no id). The
    // action then opens the CHANGED copy (agent="sample_agent") and tries the page's "Try it" step.
    id: 'rendering-in-app', name: 'Shared State - Render agent state in your app', videoName: 'RenderAgentState',
    docPath: 'shared-state/rendering-in-app', route: 'shared-state/rendering-in-app',
    ideFile: 'frontend/components/Canvas.tsx', startLine: 20, endLine: 54,
    extraTabs: [
      { filePath: 'frontend/app/shared-state/rendering-in-app/page.tsx', startLine: 1, endLine: 17 },
      { filePath: 'frontend/app/shared-state/rendering-in-app/harness/page.tsx', startLine: 1, endLine: 17 },
    ],
    prompt: 'Add a task called "Write the launch post".',
    demoMayError: true,
  },
  {
    id: 'state-streaming', name: 'Shared State - State Streaming', videoName: 'StateStreaming',
    docPath: 'shared-state/streaming', route: 'shared-state-streaming',
    ideFile: 'agent/src/showcase/shared-state-streaming.ts', startLine: 123, endLine: 138,
    extraTabs: [{ filePath: 'frontend/app/shared-state-streaming/page.tsx', startLine: 26, endLine: 34 }],
    prompt: 'Write a short poem about autumn leaves.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'agent-readonly', name: 'Shared State - Agent Read-Only Context', videoName: 'AgentReadOnly',
    docPath: 'shared-state/agent-readonly', route: 'readonly-state-agent-context',
    ideFile: 'agent/src/showcase/readonly-state.ts', startLine: 35, endLine: 83,
    extraTabs: [{ filePath: 'frontend/app/readonly-state-agent-context/page.tsx', startLine: 39, endLine: 52 }],
    prompt: 'What do you know about me from my context?',
  },
  {
    id: 'human-in-the-loop', name: 'Human in the Loop - useHumanInTheLoop', videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: 'hitl-in-chat',
    ideFile: 'frontend/app/hitl-in-chat/page.tsx', startLine: 51, endLine: 74,
    extraTabs: [{ filePath: 'agent/src/showcase/hitl-in-chat.ts', startLine: 31, endLine: 47 }],
    prompt: 'Please book an intro call with the sales team to discuss pricing.',
  },
  {
    id: 'use-interrupt', name: 'Human in the Loop - useInterrupt', videoName: 'UseInterrupt',
    docPath: 'human-in-the-loop/useInterrupt', route: 'gen-ui-interrupt',
    ideFile: 'frontend/app/gen-ui-interrupt/page.tsx', startLine: 34, endLine: 68,
    extraTabs: [{ filePath: 'agent/src/showcase/interrupt-agent.ts', startLine: 87, endLine: 129 }],
    prompt: 'Please book an intro call with the sales team to discuss pricing.',
  },
  {
    // The Code tab's demo (interrupt resolved from the app surface, chat beside it), then the page's
    // HeadlessInterruptPanel sample (no chat: "Book call" button, slot buttons) on its own route.
    id: 'headless-interrupts', name: 'Human in the Loop - Headless Interrupts', videoName: 'HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: 'interrupt-headless',
    ideFile: 'frontend/app/interrupt-headless/page.tsx', startLine: 72, endLine: 147,
    extraTabs: [
      { filePath: 'frontend/app/interrupt-headless/panel/headless-panels.tsx', startLine: 9, endLine: 43 },
      { filePath: 'agent/src/showcase/interrupt-agent.ts', startLine: 87, endLine: 129 },
    ],
    prompt: 'Book an intro call with the sales team to discuss pricing.',
  },
  {
    id: 'governed-actions', name: 'Human in the Loop - Governed Actions', videoName: 'GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: 'human-in-the-loop/governed-actions',
    ideFile: 'frontend/app/human-in-the-loop/governed-actions/governed.tsx', startLine: 118, endLine: 172,
    extraTabs: [
      { filePath: 'frontend/app/human-in-the-loop/governed-actions/page.tsx', startLine: 1, endLine: 19 },
      { filePath: 'agent/src/showcase/frontend-tools.ts', startLine: 32, endLine: 69 },
    ],
    prompt: 'Send an email to bob@example.com saying the invoice is paid. Ask for approval first with approve_governed_action (verdict require_approval).',
  },
  {
    id: 'webmcp', name: 'Browser Agents - WebMCP', videoName: 'WebMCP',
    docPath: 'webmcp', route: 'webmcp',
    ideFile: 'frontend/app/webmcp/OrderSearch.tsx', startLine: 1, endLine: 35,
    extraTabs: [{ filePath: 'frontend/app/webmcp/page.tsx', startLine: 1, endLine: 23 }],
    prompt: 'Which of my orders are shipped?',
  },
  {
    id: 'subagents', name: 'Multi-Agent - Sub-Agents', videoName: 'SubAgents',
    docPath: 'multi-agent/subagents', route: 'subagents',
    ideFile: 'agent/src/showcase/subagents.ts', startLine: 142, endLine: 291,
    extraTabs: [{ filePath: 'frontend/app/subagents/page.tsx', startLine: 41, endLine: 95 }],
    prompt: 'Write a short blog post about why cats are great.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'agent-app-context-impl-graph', name: 'Readables - Custom graph', videoName: 'ReadablesCustomGraph',
    docPath: 'agent-app-context?impl=graph', route: 'agent-app-context/graph',
    ideFile: 'agent/src/showcase/agent-app-context-graph.ts', startLine: 23, endLine: 51,
    extraTabs: [
      { filePath: 'frontend/app/agent-app-context/YourComponent.tsx', startLine: 1, endLine: 22 },
      { filePath: 'frontend/app/agent-app-context/graph/page.tsx', startLine: 1, endLine: 17 },
    ],
    prompt: 'Who are my colleagues?',
  },
  {
    id: 'agent-app-context-impl-prebuilt', name: 'Readables - Prebuilt agent', videoName: 'ReadablesPrebuilt',
    docPath: 'agent-app-context?impl=prebuilt', route: 'agent-app-context/prebuilt',
    ideFile: 'agent/src/showcase/agent-app-context-prebuilt.ts', startLine: 1, endLine: 11,
    extraTabs: [
      { filePath: 'frontend/app/agent-app-context/YourComponent.tsx', startLine: 1, endLine: 22 },
      { filePath: 'frontend/app/agent-app-context/prebuilt/page.tsx', startLine: 1, endLine: 17 },
    ],
    prompt: 'Who are my colleagues?',
  },
  {
    // The Subgraphs page's Demo / Code switcher shows the Sub-agents demo; its own snippet is
    // the `useAgent` state read, which that demo's page already does.
    id: 'subgraphs', name: 'Subgraphs', videoName: 'Subgraphs',
    docPath: 'subgraphs', route: 'subagents',
    ideFile: 'frontend/app/subagents/page.tsx', startLine: 41, endLine: 95,
    extraTabs: [{ filePath: 'agent/src/showcase/subagents.ts', startLine: 142, endLine: 291 }],
    prompt: 'Write a short blog post about why cats are great.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
];
