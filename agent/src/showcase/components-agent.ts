// ADDED: the Components and surfaces pages need an agent that "must pass the run's tools and context to
// its model" and name the fix for LangGraph Python only (CopilotKitMiddleware). This is the TypeScript form
// the Open Generative UI page gives: `createAgent` with `copilotkitMiddleware` from @copilotkit/sdk-js/langgraph.
import { ChatOpenAI } from "@langchain/openai";
import { createAgent } from "langchain";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";

export const graph = createAgent({
  model: new ChatOpenAI({ modelKwargs: { reasoning_effort: "none" }, model: "gpt-6-luna" }),
  tools: [],
  middleware: [copilotkitMiddleware],
  systemPrompt: "You are a helpful assistant. When a visual answer helps, render it with generative UI.",
});
