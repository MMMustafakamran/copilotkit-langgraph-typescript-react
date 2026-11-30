"use client";
// CHANGED: the doc's app/page.tsx with one change so the provider finds an agent: agent="sample_agent"
// (the quickstart's agent). Canvas (verbatim) still calls useAgent() with no id. The page gives no agent
// that keeps `title` / `items` in its state or can add an item, which its "Try it" step needs.
import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2";
import { Canvas } from "../../../../components/Canvas";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="sample_agent">
      <div className="app-shell">
        <Canvas />
        <CopilotSidebar />
      </div>
    </CopilotKit>
  );
}
