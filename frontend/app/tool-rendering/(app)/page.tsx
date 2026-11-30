// CHANGED: the page's app/ folder is the route group (app) here, so this page is served at /tool-rendering.
"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { ToolRenderers } from "./tool-renderers";

export default function Page() {
  return (
    // Use the agent name you registered on CopilotRuntime
    <CopilotKit runtimeUrl="/api/copilotkit" agent="tool-rendering"> {/* CHANGED: the agent name registered on this runtime (doc: "default") */}
      <ToolRenderers />
      <CopilotChat agentId="tool-rendering" /> {/* CHANGED: same agent name */}
    </CopilotKit>
  );
}
