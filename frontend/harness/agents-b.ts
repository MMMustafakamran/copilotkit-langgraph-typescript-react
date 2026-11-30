// CHANGED: agent names the group B guide pages use but no doc step registers. Group file, owned by one builder.
// Graphs: agent/group-b/langgraph.json, served by the LangGraph CLI on port 8163 (never 8000 / 8123).
// Agent name -> graph id as in the Code tab's src/app/api/copilotkit/route.ts. The pages with their own
// runtime (A2UI, JSON Render, Hashbrown, MCP Apps, Open Generative UI, Components) register their agents there.
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

const at = (graphId: string) =>
  new LangGraphAgent({ deploymentUrl: "http://localhost:8163", graphId });

export const harnessAgents: Record<string, LangGraphAgent> = {
  "gen-ui-tool-based": at("gen_ui_tool_based"),
  // The three Tool Rendering variants share the one tool_rendering graph.
  "tool-rendering": at("tool_rendering"),
  "tool-rendering-default-catchall": at("tool_rendering"),
  "tool-rendering-custom-catchall": at("tool_rendering"),
};
