"use client";
// CHANGED: the page's HeadlessInterruptPanelRaw sample (useHeadlessInterrupt hook) under a provider for
// the "interrupt-headless" agent it uses; the sample shows no provider. No chat is mounted.
import { CopilotKit } from "@copilotkit/react-core/v2";
import { HeadlessInterruptPanelRaw } from "../panel/headless-panels";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="interrupt-headless">
      <main style={{ padding: 24 }}>
        <HeadlessInterruptPanelRaw />
      </main>
    </CopilotKit>
  );
}
