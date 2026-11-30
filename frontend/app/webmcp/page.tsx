"use client";
// CHANGED: mounts the doc's OrderSearch "inside your existing CopilotKitProvider", with a toggle to
// check that unmounting unregisters the WebMCP tool. The provider's agent is the frontend-tools.ts
// graph (HITL overview, "Wire CopilotKit state + tools into your graph"), so the chat agent can call
// the same frontend tool; the quickstart's agent binds no frontend tools.
import { useState } from "react";
import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2";
import { OrderSearch } from "./OrderSearch";

export default function WebMcpPage() {
  const [mounted, setMounted] = useState(true);
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="webmcp">
      <main style={{ padding: 24 }}>
        <button data-testid="toggle" onClick={() => setMounted((m) => !m)}>
          {mounted ? "Unmount OrderSearch" : "Mount OrderSearch"}
        </button>
        {mounted && <OrderSearch />}
        <CopilotSidebar />
      </main>
    </CopilotKit>
  );
}
