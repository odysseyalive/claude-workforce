# audit — Step 4b: the tier canary

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session. `wf-apply --run-canary` spawns its own headless child sessions
  (`staging.md` § Phase C).
- **Reads:** Step 0.6's record check and `platform-local.md`.
- **Writes:** `.claude/workforce/platform-local.md` on `PASS` (`--execute`), and the `INV-CANARY`
  reading for the chart header. Under `--review`, nothing.
- **Waits for:** Step 4. It is the last step before anything is registered.
- **Runs beside it:** Step 1's early dispatches.
- **Asks the user:** nothing.
- **Owes the release gate:** it produces the `canary:` value every registration requires. `FAIL`
  aborts before any registration. `UNAVAILABLE` registers DEGRADED and is read again at Step 6a.

---

## Step 4b — Tier canary (the last step before anything is registered)

Run `staging.md` § Phase C now — after the org is designed, before a single handbook is authored or
registered. **This is the step that produces the `canary:` value every registration precondition
requires** (`hire.md` § Preconditions, and SKILL.md's Tier-Ceiling and Atomic-or-Absent gates).

```bash
"$WF/bin/wf-apply" --root <absolute path to project> --run-canary --by 'audit, run <run-id>' --execute
```

Under `--review`, the same command **without** `--execute`: it measures and writes nothing. On `PASS`
the `--execute` form records `platform-local.md` through `--record-canary` in the same call, so the
PASS-on-record step at Step 7 has already run. It makes two attempts itself on `UNAVAILABLE` and prints
`INV-CANARY`; paste that line into the org chart header as this step's reading.

Resolve to exactly one of the four outcomes in `staging.md` § The three outcomes:

| Result | What Step 5 does |
|---|---|
| `PASS` / `PASS (on record)` | author and register normally |
| `UNAVAILABLE` | **proceed, DEGRADED — and carry the state into Step 6a, which reads it again later in this run.** Register, mark every handbook `Tier ceiling: unverified this run`. That mark is provisional until 6a resolves it |
| `FAIL` | **abort before any registration.** Confirm the expectation first — on the one occasion this has fired, the spec was at fault |

**`PASS` is the expected result on a first audit.** `UNAVAILABLE` now means the runner said why — `claude`
absent or signed out, a flag the harness rejects, a timeout, an unparseable answer — and it is also the
result on a headless host with no `claude` to call. Never report it as FAIL, and never abort on it — a
gate that refuses a fresh install because it cannot measure a host it has a shipped baseline for is a
gate that fails for a reason that is not true.

*Amended 2026-09-15. Until then this step ran against fixtures Step 0.6 wrote into `.claude/agents/`, so
`UNAVAILABLE` was structurally certain on every first audit (`platform.md` fact 3); and from 1.30.2,
which removed the fixtures on the user's marks, it was certain on every audit. The runner defines its
agents per headless session and writes no agent file (`platform.md` fact 24).*
