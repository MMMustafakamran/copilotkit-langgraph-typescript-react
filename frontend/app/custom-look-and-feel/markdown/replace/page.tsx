"use client"; // ADDED: Next route needs a client component
// Doc: custom-look-and-feel/markdown ("Replace the renderer"), verbatim.
// Runs inside the app's root provider (the quickstart's CopilotKitProvider).
import { CopilotChat } from "@copilotkit/react-core/v2";

const PlainText = ({ content }: { content: string }) => (
  <pre className="whitespace-pre-wrap">{content}</pre>
);

export default function Page() {
  return (
    <CopilotChat
      messageView={{ assistantMessage: { markdownRenderer: PlainText } }}
    />
  );
}
