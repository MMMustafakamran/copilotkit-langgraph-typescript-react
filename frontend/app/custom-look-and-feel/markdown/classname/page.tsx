"use client"; // ADDED: Next route needs a client component
// Doc: custom-look-and-feel/markdown ("Restyle the whole markdown block"), verbatim.
// Runs inside the app's root provider (the quickstart's CopilotKitProvider).
import { CopilotChat } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <CopilotChat
      messageView={{
        assistantMessage: { markdownRenderer: "text-sm leading-7" },
      }}
    />
  );
}
