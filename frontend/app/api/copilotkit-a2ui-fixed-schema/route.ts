// ADDED: the page's provider points at /api/copilotkit-a2ui-fixed-schema; the page shows only the runtime
// options ("Turn off tool injection on the runtime"), so the agent and the handler around them are added.
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

// ADDED: the page's `agent`: the a2ui_fixed graph (src/agent/a2ui-fixed.ts) on the group B agent server.
const agent = new LangGraphAgent({
  deploymentUrl: "http://localhost:8163", // CHANGED: group B agent server (never 8123)
  graphId: "a2ui_fixed",
});

const runtime = new CopilotRuntime({
  agents: { "a2ui-fixed-schema": agent },
  a2ui: { injectA2UITool: false, agents: ["a2ui-fixed-schema"] },
});

export const POST = async (req: NextRequest) => {
  try {
    const copilotHandler = createCopilotRuntimeHandler({
      runtime,
      basePath: "/api/copilotkit-a2ui-fixed-schema",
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
