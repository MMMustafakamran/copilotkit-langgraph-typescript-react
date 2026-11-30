// CHANGED: runtime for the Components and surfaces pages. The page says "Already have CopilotKit running?
// Do step 3 only. Your runtime needs no change", so this is the existing setup: the quickstart's LangGraph
// agent (sample_agent, port 8161), under the name `default` that the page's bare provider and
// <CopilotChat /> use.
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

const runtime = new CopilotRuntime({
  agents: {
    default: new LangGraphAgent({ deploymentUrl: "http://localhost:8161", graphId: "sample_agent" }), // CHANGED
    // ADDED: a LangGraph TypeScript agent that passes the run's tools and context to its model
    // (agent/src/showcase/components-agent.ts). The page names the fix for LangGraph Python only.
    "components-agent": new LangGraphAgent({ deploymentUrl: "http://localhost:8163", graphId: "components_agent" }),
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-components",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
