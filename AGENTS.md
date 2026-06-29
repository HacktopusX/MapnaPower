use lean ctx for exploring and grepping code and it's logic
use payloadc skills for admin.

## Session memory (lean-ctx)

At the **end of each session**, persist work so the next session can pick it up:

1. `ctx_session action=task` — what was being done
2. `ctx_session action=finding` — important outcomes, file paths, decisions (repeat as needed)
3. `ctx_session action=decision` — choices that affect future work
4. `ctx_session action=episodes value=record` — start episode
5. `ctx_session action=episodes value="outcome success|failure|partial|unknown"` — close episode
6. `ctx_session action=save` — persist session

Use `ctx_knowledge` for durable project facts and gotchas (`remember`, `gotcha`) — not one-off task detail.

At the **start of a new session** (or when context is unclear), recall prior work:

- `ctx_session action=load` — restore latest session
- `ctx_session action=episodes value="search <topic>"` — find past episodes
- `ctx_knowledge action=recall query="<topic>"` — project facts and gotchas

Do **not** duplicate episode findings in this file; `AGENTS.md` is the workflow reminder only.
