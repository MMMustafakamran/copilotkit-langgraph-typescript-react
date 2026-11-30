/**
 * Group A pages (prebuilt components, look and feel, reasoning, multimodal, voice, threads, frontend
 * tools, ...) of https://docs.copilotkit.ai/langgraph-typescript. Spread into PAGES in pages.config.ts.
 * Graphs: agent/group-a/langgraph.json (LangGraph CLI, port 8162); agent names: frontend/harness/agents-a.ts.
 * Pages with no provider of their own (chat-controls, markdown) run on the quickstart's root provider.
 */
export const PAGES_A = [
  {
    id: 'prebuilt-chat', name: 'Prebuilt Components - Chat', videoName: 'PrebuiltChat',
    docPath: 'prebuilt-components/chat', route: 'agentic-chat',
    ideFile: 'frontend/app/agentic-chat/page.tsx', startLine: 1, endLine: 24,
    extraTabs: [{ filePath: 'agent/src/showcase/graph.ts', startLine: 1, endLine: 60 }],
    prompt: 'Tell me a joke about developers.',
  },
  {
    id: 'prebuilt-sidebar', name: 'Prebuilt Components - Sidebar', videoName: 'PrebuiltSidebar',
    docPath: 'prebuilt-components/sidebar', route: 'prebuilt-sidebar',
    ideFile: 'frontend/app/prebuilt-sidebar/page.tsx', startLine: 1, endLine: 20,
    prompt: 'Say hi!',
  },
  {
    id: 'prebuilt-popup', name: 'Prebuilt Components - Popup', videoName: 'PrebuiltPopup',
    docPath: 'prebuilt-components/popup', route: 'prebuilt-popup',
    ideFile: 'frontend/app/prebuilt-popup/page.tsx', startLine: 1, endLine: 24,
    prompt: 'Say hi from the popup!',
  },
  {
    id: 'chat-controls', name: 'Prebuilt Components - Chat Controls', videoName: 'ChatControls',
    docPath: 'prebuilt-components/chat-controls', route: 'prebuilt-components/chat-controls/feedback',
    ideFile: 'frontend/app/prebuilt-components/chat-controls/feedback/page.tsx', startLine: 1, endLine: 33,
    extraTabs: [
      { filePath: 'frontend/app/prebuilt-components/chat-controls/open-state/page.tsx', startLine: 1, endLine: 21 },
      { filePath: 'frontend/app/prebuilt-components/chat-controls/programmatic/page.tsx', startLine: 1, endLine: 41 },
    ],
    prompt: 'Give me a link to the React docs and a short heading.',
  },
  {
    id: 'programmatic-control', name: 'Programmatic Control', videoName: 'ProgrammaticControl',
    docPath: 'programmatic-control', route: 'programmatic-control',
    ideFile: 'frontend/app/programmatic-control/AgentTrigger.tsx', startLine: 1, endLine: 39,
    extraTabs: [
      { filePath: 'agent/src/showcase/frontend-tools.ts', startLine: 12, endLine: 70 },
      { filePath: 'frontend/app/programmatic-control/page.tsx', startLine: 1, endLine: 18 },
    ],
    prompt: 'Say hi in five words.',
  },
  {
    id: 'css', name: 'Custom Look and Feel - CSS', videoName: 'CSS',
    docPath: 'custom-look-and-feel/css', route: 'chat-customization-css',
    ideFile: 'frontend/app/chat-customization-css/page.tsx', startLine: 1, endLine: 30,
    prompt: 'Hi! In one sentence, what can you do?',
  },
  {
    id: 'slots', name: 'Custom Look and Feel - Slots', videoName: 'Slots',
    docPath: 'custom-look-and-feel/slots', route: 'chat-slots',
    ideFile: 'frontend/app/chat-slots/page.tsx', startLine: 30, endLine: 112,
    prompt: 'Write a short sonnet about AI.',
  },
  {
    id: 'markdown', name: 'Custom Look and Feel - Markdown', videoName: 'Markdown',
    docPath: 'custom-look-and-feel/markdown', route: 'custom-look-and-feel/markdown/tags',
    ideFile: 'frontend/app/custom-look-and-feel/markdown/tags/page.tsx', startLine: 1, endLine: 39,
    prompt: 'Reply with a markdown h2 heading and a link to https://react.dev',
  },
  {
    id: 'headless-ui', name: 'Custom Look and Feel - Headless UI', videoName: 'HeadlessUI',
    docPath: 'custom-look-and-feel/headless-ui', route: 'headless-simple',
    ideFile: 'frontend/app/headless-simple/chat.tsx', startLine: 1, endLine: 117,
    extraTabs: [{ filePath: 'frontend/app/headless-complete/page.tsx', startLine: 1, endLine: 49 }],
    prompt: 'What is the capital of France? One sentence.',
  },
  {
    // The page leads with the "Reasoning: Default" demo (built-in card, no slot override).
    id: 'reasoning-messages', name: 'Custom Look and Feel - Reasoning Messages', videoName: 'ReasoningMessages',
    docPath: 'custom-look-and-feel/reasoning-messages', route: 'reasoning-default',
    ideFile: 'frontend/app/reasoning-default/page.tsx', startLine: 1, endLine: 37,
    extraTabs: [
      { filePath: 'agent/src/showcase/reasoning-agent.ts', startLine: 26, endLine: 93 },
      { filePath: 'frontend/app/reasoning-custom/page.tsx', startLine: 1, endLine: 52 },
    ],
    prompt: 'What is 17 times 23? Think step by step.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    // The page leads with the "Reasoning: Custom" demo (ReasoningBlock in the reasoningMessage slot).
    id: 'reasoning', name: 'Generative UI - Reasoning', videoName: 'Reasoning',
    docPath: 'generative-ui/reasoning', route: 'reasoning-custom',
    ideFile: 'frontend/app/reasoning-custom/page.tsx', startLine: 1, endLine: 52,
    extraTabs: [
      { filePath: 'frontend/app/reasoning-custom/reasoning-block.tsx', startLine: 1, endLine: 46 },
      { filePath: 'agent/src/showcase/reasoning-agent.ts', startLine: 26, endLine: 93 },
    ],
    prompt: 'What is 17 times 23? Think step by step.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'multimodal', name: 'Multimodal Attachments', videoName: 'Multimodal',
    docPath: 'multimodal-attachments', route: 'multimodal',
    ideFile: 'frontend/app/multimodal/page.tsx', startLine: 1, endLine: 21,
    prompt: 'What kinds of files can you read?',
  },
  {
    id: 'voice', name: 'Voice', videoName: 'Voice',
    docPath: 'voice', route: 'voice',
    ideFile: 'frontend/app/voice/page.tsx', startLine: 1, endLine: 26,
    extraTabs: [
      { filePath: 'frontend/app/api/copilotkit-voice/[[...slug]]/route.ts', startLine: 22, endLine: 79 },
      { filePath: 'frontend/lib/transcription-service.ts', startLine: 1, endLine: 20 },
      { filePath: 'frontend/app/voice/voice-chat.tsx', startLine: 1, endLine: 30 },
    ],
    // Spoken through the mic, not typed: assets/voice-prompt.wav (Windows SAPI voice) is the take's fake mic.
    prompt: 'What is the weather in Tokyo?',
    fakeMicWav: 'assets/voice-prompt.wav',
    timeouts: { replyStartMs: 120_000, replyStreamMs: 90_000 },
  },
  {
    id: 'prebuilt-components-copilot-threads-drawer', name: 'Prebuilt Components - Threads Drawer', videoName: 'ThreadsDrawer',
    docPath: 'prebuilt-components/copilot-threads-drawer', route: 'threads-drawer',
    ideFile: 'frontend/app/threads-drawer/page.tsx', startLine: 1, endLine: 23,
    extraTabs: [{ filePath: 'frontend/app/api/copilotkit-intelligence/[[...slug]]/route.ts', startLine: 1, endLine: 44 }],
    prompt: 'Say hi in five words.',
  },
  {
    id: 'headless-threads', name: 'Headless Threads', videoName: 'HeadlessThreads',
    docPath: 'headless-threads', route: 'headless-threads',
    ideFile: 'frontend/app/api/copilotkit-threads/[[...slug]]/route.ts', startLine: 1, endLine: 53,
    extraTabs: [
      { filePath: 'frontend/app/headless-threads/ThreadSidebar.tsx', startLine: 1, endLine: 38 },
      { filePath: 'frontend/app/headless-threads/App.tsx', startLine: 1, endLine: 17 },
    ],
    prompt: 'Say hi in five words.',
  },
  {
    id: 'frontend-tools', name: 'App Control - Frontend Tools', videoName: 'FrontendTools',
    docPath: 'frontend-tools', route: 'frontend-tools',
    ideFile: 'agent/src/showcase/frontend-tools.ts', startLine: 12, endLine: 70,
    extraTabs: [{ filePath: 'frontend/app/frontend-tools/page.tsx', startLine: 1, endLine: 50 }],
    prompt: 'Change the background to a sunset gradient.',
  },
  {
    // Second graph on the same page: "Call a frontend tool from a node with no model".
    id: 'frontend-tools-no-model', name: 'App Control - Frontend Tools (node with no model)', videoName: 'FrontendToolsNoModel',
    docPath: 'frontend-tools', route: 'frontend-tools/no-model',
    ideFile: 'agent/src/showcase/frontend-tools-no-model.ts', startLine: 1, endLine: 47,
    extraTabs: [{ filePath: 'frontend/app/frontend-tools/no-model/page.tsx', startLine: 1, endLine: 50 }],
    prompt: 'Change the background.',
  },
  {
    id: 'agent-config', name: 'Agent Config', videoName: 'AgentConfig',
    docPath: 'agent-config', route: 'agent-config',
    ideFile: 'agent/src/showcase/agent-config.ts', startLine: 16, endLine: 190,
    extraTabs: [
      { filePath: 'frontend/app/agent-config/config-context-relay.tsx', startLine: 1, endLine: 20 },
      { filePath: 'frontend/app/agent-config/page.tsx', startLine: 1, endLine: 44 },
    ],
    prompt: 'Hi! Explain what an API is.',
  },
];
