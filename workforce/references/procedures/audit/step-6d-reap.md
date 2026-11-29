# audit — Step 6d: reap this run's own teammates

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** this run's `.spawn` edges and each teammate's result on disk.
- **Writes:** nothing in the project. It calls `TaskStop` on the teammates this run spawned.
- **Waits for:** each teammate's result being on disk. It runs at the latest before Step 7.
- **Runs beside it:** anything. It is hygiene and never a gate.
- **Asks the user:** nothing.
- **Owes the release gate:** nothing.

---

## Step 6d — Reap this run's own teammates (hygiene, NEVER a gate)

**Once their results are committed to disk, the run `TaskStop`s the teammates IT spawned this
run** — the org-design panel, the handbook authors, and the cold-read probes — so it does not
leave a roster of idle-but-addressable agents behind. Results first, teardown second: a panel
brief on disk, a handbook returned and registered, a probe verdict written under
`.claude/workforce/work/<run-id>/` — then, and only then, the spawn that produced it is reaped.

**This is CLEANUP, and it is NEVER a gate, a precondition, or a blocking step. A run that
cannot reap still succeeds.** A `TaskStop` that fails or is unavailable is reported and stepped
past; nothing about the audit's outcome depends on it. IF reaping is ever the stated reason a
run stops, defers, or reports DEGRADED → STOP: it is hygiene, and hygiene never blocks a run.

**Reap ONLY teammates THIS run spawned** — the ones this run recorded in its own spawn ledger,
the `.spawn` edge records written before every dispatch (`references/staging.md`). A pre-existing
or adopted agent belongs to the user and is NEVER reaped by an audit that merely ran alongside it.

**What it does NOT buy, stated so no later reader turns it into a landmine:**

- **It does not refund the session cap.** `platform.md` fact 8 counts a subagent at creation;
  reaping a completed one refunds nothing against the session's subagent total. Fact 8 is a
  `REPEAT OFFENDER` that has twice become a blocking check, so this step MUST NEVER be wired to
  a cap count — it frees no budget.
- **It does not free a concurrent slot.** Whether a COMPLETED teammate still holds a concurrent
  slot after finishing is UNMEASURED, and this step claims nothing about it. Never justify the
  teardown by a slot it may not free.

**The justification is exactly two things and no more:** removing idle-teammate clutter from
the user's roster, and removing the ambiguity that produced the false-death misread `step-5-author.md`
guards against — **a run that reaps its own teammates deliberately means a LATER empty listing
is the EXPECTED consequence of teardown, not evidence that a mid-flight teammate died**
(`references/staging.md` § Liveness is confirmed by the artifact).
