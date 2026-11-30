"use client";
// Doc: transports "Markdown transport" provider, verbatim.
// ADDED: a chat on components-agent (passes the run's tools and context to its model; the page names that step for LangGraph Python only).
// CHANGED: runtimeUrl "/api/copilotkit-components", the Components pages' runtime (doc: "/api/copilotkit").
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components" generativeUI={{ ui: standardUI, transport: "markdown" }}>
      <div style={{ height: "100vh" }}><CopilotChat agentId="components-agent" /></div>
    </CopilotKitProvider>
  );
}
