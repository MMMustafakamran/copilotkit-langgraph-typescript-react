"use client";
// CHANGED: the page's HeadlessInterruptPanel sample (headless-panels.tsx) under a provider for the
// "interrupt-headless" agent it uses; the sample shows no provider. No chat is mounted, as the page says.
import { CopilotKit } from "@copilotkit/react-core/v2";
import { HeadlessInterruptPanel } from "./headless-panels";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="interrupt-headless">
      <main style={{ padding: 24 }}>
        <HeadlessInterruptPanel />
      </main>
    </CopilotKit>
  );
}
