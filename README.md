# LangGraph-TS-React: CopilotKit docs QA (LangGraph TypeScript, React)

QA harness for https://docs.copilotkit.ai/langgraph-typescript. Every reachable doc page has a route in a real Next.js app with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:` or `ADDED:`.

## Layout

```
agent/          LangGraph TypeScript agents, served by the LangGraph CLI (`@langchain/langgraph-cli dev`):
                  langgraph.json         8161  quickstart agent (src/agent.ts)
                  group-a/langgraph.json 8162  chat, look and feel, threads, frontend tools
                  group-b/langgraph.json 8163  generative UI
                  group-c/langgraph.json 8164  shared state, human in the loop, WebMCP, sub-agents, LangGraph pages
                src/showcase/  the agents the pages' Code tabs show
frontend/       Next.js app (3160), one route per doc page; Copilot Runtime at /api/copilotkit*
autorecorder/   clip recorder (config/pages*.ts, actions/); films only ✅ pages
doc-snapshot/   docs snapshot used by the drift check
assignment.json per-page status, findings and clip links
start-all.sh    starts every server on the harness ports (never 3000 / 8000 / 8123)
```

## Run

1. `agent/.env`: `OPENAI_API_KEY=...`; `frontend/.env.local`: `LANGGRAPH_DEPLOYMENT_URL=http://localhost:8161`, `CPK_INTELLIGENCE_API_KEY=...` and the rest of `.env.example`.
2. `cd agent && npm install`, `cd frontend && npm install`, then `bash start-all.sh`.
3. Open http://localhost:3160 (quickstart) or http://localhost:3160/<route>. The LangGraph CLI binds `localhost` (IPv6 `::1` on dual-stack machines): use `localhost`, not `127.0.0.1`.
