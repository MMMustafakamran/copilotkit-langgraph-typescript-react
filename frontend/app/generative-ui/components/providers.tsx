// CHANGED: the page's app/providers.tsx (step 3), kept in this route's folder so the other routes keep the quickstart provider.
"use client";
import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import "@copilotkit/react-core/v2/styles.css";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components" generativeUI={{ ui: standardUI }}> {/* CHANGED: this page's runtime (doc: "/api/copilotkit") */}
      {children}
    </CopilotKitProvider>
  );
}
