"use client";
// CHANGED: page around the doc's provider line ("Then give it to the provider"), with a chat.
// ADDED: the chat uses components-agent, a LangGraph TypeScript agent that passes the run's tools and
// context to its model (the page names that step for LangGraph Python only).
// CHANGED: runtimeUrl "/api/copilotkit-components", the Components pages' runtime (doc: "/api/copilotkit").
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { shopUI } from "./catalog";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components" generativeUI={{ ui: shopUI }}>
      <div style={{ height: "100vh" }}><CopilotChat agentId="components-agent" /></div>
    </CopilotKitProvider>
  );
}
