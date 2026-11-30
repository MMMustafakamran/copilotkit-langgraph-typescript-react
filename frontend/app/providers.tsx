"use client";

import { CopilotKitProvider } from "@copilotkit/react-core/v2";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-quickstart" agentId="sample_agent" useSingleEndpoint={false}> {/* CHANGED: the quickstart runtime is served at /api/copilotkit-quickstart (doc: "/api/copilotkit") */}
      {children}
    </CopilotKitProvider>
  );
}
