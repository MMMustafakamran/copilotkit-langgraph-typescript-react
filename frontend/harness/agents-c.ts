// CHANGED: agent names the group C guide pages use but no doc step registers. Group file, owned by one builder.
// Graphs: agent/group-c/langgraph.json, served by the LangGraph CLI on port 8164 (never 8000 / 8123).
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

const at = (graphId: string) =>
  new LangGraphAgent({ deploymentUrl: "http://localhost:8164", graphId });

export const harnessAgents: Record<string, LangGraphAgent> = {
  // Agent names as the pages' Code tabs use them, mapped to graph ids the way the Code tab's
  // src/app/api/copilotkit/route.ts maps them.
  "shared-state-read-write": at("shared_state_read_write"), // shared-state
  "shared-state-streaming": at("shared_state_streaming"), // shared-state/streaming
  "readonly-state-agent-context": at("readonly_state_agent_context"), // shared-state/agent-readonly
  "hitl-in-chat": at("hitl_in_chat"), // human-in-the-loop
  "gen-ui-interrupt": at("interrupt_agent"), // human-in-the-loop/useInterrupt
  "interrupt-headless": at("interrupt_agent"), // human-in-the-loop/headless
  subagents: at("subagents"), // multi-agent/subagents
  // Pages that show no provider: one agent name per route (see the route's CHANGED: comment).
  "governed-actions": at("frontend_tools"), // human-in-the-loop/governed-actions (useHumanInTheLoop path)
  "governed-actions-interrupt": at("governed_actions_interrupt"), // same page, useInterrupt path (ADDED stand-in agent)
  webmcp: at("frontend_tools"), // webmcp
  "agent-app-context-graph": at("agent_app_context_graph"), // agent-app-context?impl=graph
  "agent-app-context-prebuilt": at("agent_app_context_prebuilt"), // agent-app-context?impl=prebuilt
  // shared-state/rendering-in-app: the doc's page asks for "default"; nothing registers it on purpose.
};
