"use client";
// ADDED: the Headless Threads page never shows where App goes or which provider wraps it. Mounted under a
// provider pointing at the doc's server.ts runtime (app/api/copilotkit-threads/[[...slug]]/route.ts).
// CHANGED: the doc's server.ts registers the agent as "default" (and useThreads asks for "default"),
// so the provider's agent is "default" (the LangGraph quickstart's provider uses agentId="sample_agent").
import { CopilotKit } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { App } from "./App";

export default function HeadlessThreadsPage() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-threads" agent="default">
      <App />
    </CopilotKit>
  );
}
