// CHANGED: the guide pages' runtime. It is the quickstart route with the `intelligence` and
// `identifyUser` options dropped, as the quickstart's callout "Running without the Intelligence
// Platform?" describes, plus the agent names the guide pages use. The quickstart page itself runs
// the doc's route verbatim at /api/copilotkit-quickstart; the threads pages have their own
// Intelligence routes.
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
// [!code highlight]
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";
// CHANGED: guide pages target other agent names; registered from these group files (no doc step does it).
import { harnessAgents as ga } from "../../../../harness/agents-a";
import { harnessAgents as gb } from "../../../../harness/agents-b";
import { harnessAgents as gc } from "../../../../harness/agents-c";

const runtime = new CopilotRuntime({
  agents: {
  // [!code highlight:5]
    sample_agent: new LangGraphAgent({
      deploymentUrl:  process.env.LANGGRAPH_DEPLOYMENT_URL || "http://localhost:8123", // CHANGED: LANGGRAPH_DEPLOYMENT_URL=http://localhost:8161 in .env.local (the doc's own override)
      graphId: "sample_agent",
      langsmithApiKey: process.env.LANGSMITH_API_KEY || "",
    }),
    ...ga, ...gb, ...gc, // CHANGED
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
