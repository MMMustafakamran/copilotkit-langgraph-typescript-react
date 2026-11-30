# LangGraph (TypeScript) + react harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + LangGraph (TypeScript) (react): https://docs.copilotkit.ai/langgraph-typescript. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **3160**: frontend (Next.js; Copilot Runtime at /api/copilotkit)
  - **8161**: quickstart agent (agent/, LangGraph CLI)
  - **8162**: page agents group A (agent/group-a, LangGraph CLI)
  - **8163**: page agents group B (agent/group-b, LangGraph CLI)
  - **8164**: page agents group C (agent/group-c, LangGraph CLI)
- Keys: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- Guide pages' agent names are registered in `frontend/harness/agents-{a,b,c}.ts` (one LangGraphAgent per group server, ports 8162-8164).
- Env files: `agent/.env` (`OPENAI_API_KEY`), `frontend/.env.local` (`LANGGRAPH_DEPLOYMENT_URL`, `CPK_INTELLIGENCE_API_KEY`, `OPENAI_TRANSCRIPTION_API_KEY`, `OPENAI_API_KEY`).
- `npm run dev` never type-checks: TS errors are build-only findings.
- The doc's port 8123 is overridden with `--port` and its own `LANGGRAPH_DEPLOYMENT_URL`; the LangGraph CLI binds localhost (::1 on dual-stack), so clients use localhost, never 127.0.0.1.
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.
