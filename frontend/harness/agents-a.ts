// CHANGED: agent names the group A guide pages use but no doc step registers. Group file, owned by one builder.
// Graphs: agent/group-a/langgraph.json, served by the LangGraph CLI on port 8162 (never 8000 / 8123).
// The name -> graph map follows the pages' Code tab route.ts (src/app/api/copilotkit/route.ts).
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

const at = (graphId: string) =>
  new LangGraphAgent({ deploymentUrl: "http://localhost:8162", graphId });

export const harnessAgents: Record<string, LangGraphAgent> = {
  // Chat-UI pages on the starter graph (agent/src/showcase/graph.ts).
  agentic_chat: at("starterAgent"), // prebuilt-components/chat
  "prebuilt-sidebar": at("starterAgent"),
  "prebuilt-popup": at("starterAgent"),
  "chat-customization-css": at("starterAgent"), // custom-look-and-feel/css
  "chat-slots": at("starterAgent"), // custom-look-and-feel/slots
  "headless-simple": at("starterAgent"), // custom-look-and-feel/headless-ui (minimal example)
  "my-agent": at("starterAgent"), // multimodal-attachments: the page's agentId, never registered by the page
  // Pages with their own graph.
  "headless-complete": at("headless_complete"), // custom-look-and-feel/headless-ui (complete example)
  "reasoning-default": at("agentic-chat-reasoning"),
  "reasoning-custom": at("agentic-chat-reasoning"),
  frontend_tools: at("frontend_tools"),
  frontend_tools_no_model: at("frontend_tools_no_model"), // frontend-tools, "node with no model"
  programmatic_control: at("frontend_tools"), // programmatic-control shows the frontend-tools.ts graph
};
