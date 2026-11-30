// ADDED: the page's provider points at /api/copilotkit-declarative-gen-ui, but the Code tab shows only
// src/app/api/copilotkit/route.ts, which registers no "declarative-gen-ui" agent. This runtime is the
// showcase's: the agent brings its own generate_a2ui tool, so `injectA2UITool: false` (A2UI page,
// "Customize or opt out").
// Dedicated runtime for the Declarative Generative UI (A2UI — Dynamic Schema) cell.

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

const LANGGRAPH_URL =
  "http://localhost:8163"; // CHANGED: the group B agent server (LANGGRAPH_DEPLOYMENT_URL is the quickstart agent in this app; never 8123)

const declarativeGenUiAgent = new LangGraphAgent({
  deploymentUrl: `${LANGGRAPH_URL}/`,
  graphId: "a2ui_dynamic",
  langsmithApiKey: process.env.LANGSMITH_API_KEY || "",
});

const runtime = new CopilotRuntime({
  // @ts-ignore -- see main route.ts
  agents: { "declarative-gen-ui": declarativeGenUiAgent },
  // The graph owns generate_a2ui using the pinned LangGraph adapter.
  a2ui: {
    injectA2UITool: false,
    defaultCatalogId: "declarative-gen-ui-catalog",
  },
});

export const POST = async (req: NextRequest) => {
  try {
    const copilotHandler = createCopilotRuntimeHandler({
      runtime,
      basePath: "/api/copilotkit-declarative-gen-ui",
      mode: "single-route",
    });
    return await copilotHandler(req);
  } catch (error: unknown) {
    const e = error as { message?: string; stack?: string };
    return NextResponse.json(
      { error: e.message, stack: e.stack },
      { status: 500 },
    );
  }
};
