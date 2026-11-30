// CHANGED: the Threads Drawer page's runtime. The page says threads need CopilotKit Intelligence and
// points its provider at "/api/copilotkit": the reader's quickstart runtime, which is connected to
// Intelligence. This is that quickstart route (app/api/copilotkit-quickstart) on its own path, with
// the `default` alias below; the harness's /api/copilotkit serves the other guide pages without
// Intelligence.
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

const sampleAgent = new LangGraphAgent({
  deploymentUrl:  process.env.LANGGRAPH_DEPLOYMENT_URL || "http://localhost:8123", // CHANGED: LANGGRAPH_DEPLOYMENT_URL=http://localhost:8161 in .env.local (the doc's own override)
  graphId: "sample_agent",
  langsmithApiKey: process.env.LANGSMITH_API_KEY || "",
});

const runtime = new CopilotRuntime({
  agents: {
    sample_agent: sampleAgent,
    // CHANGED: the drawer page's <CopilotKitProvider> has no agentId, so the drawer and the chat
    // resolve "default" (the page's own resolution order); alias it to the quickstart agent.
    default: sampleAgent,
  },
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Threads are per-user. Without this, every visitor shares one history.
  identifyUser: (request) => ({
    id: request.headers.get("x-user-id") ?? "anonymous",
    name: request.headers.get("x-user-name") ?? "Anonymous",
  }),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-intelligence", // CHANGED: own path (doc: "/api/copilotkit")
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
