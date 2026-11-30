"use client";
// CHANGED: the page shows only YourComponent (../YourComponent.tsx, verbatim, shared by both variants).
// Mounted under a provider for this variant's agent (agent/src/showcase/agent-app-context-prebuilt.ts) with
// a chat to ask "Who are my colleagues?".
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { YourComponent } from "../YourComponent";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="agent-app-context-prebuilt">
      <YourComponent />
      <div style={{ height: "100vh" }}>
        <CopilotChat />
      </div>
    </CopilotKit>
  );
}
