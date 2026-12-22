# audit — Steps 0 through 0.9: the setup gates

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session. The setup questions reach the user only from it.
- **Reads:** `references/audit-setup.md`, every gate in it, in its order.
- **Writes:** what those gates write: `RUN-ORDER.md`, the run record and `.current-run` (Step
  0.01, `wf-audit start`), the backup (0.2), absent companions (0.3), the budget answers and the `audit-disclaimer`
  marker in `org-config.md` (0, 0.4), and the settings grants and repairs (0.8). Under `--review`,
  nothing.
- **Waits for:** nothing. It is first.
- **Runs beside it:** nothing. No later step writes until these gates have run.
- **Asks the user:** the six setup questions (consent, backup, model A, model B, effort A, effort
  B), each alone in its message, and one `!` command for each write the classifier would refuse
  (Step 0.05). A headless, non-interactive or `--quick` run renders none of them
  (`audit-setup.md` § The question budget).
- **Owes the release gate:** no probe. Step 0.9's `INV-SPAWN` decides whether any later probe can
  spawn, and Step 0.6 decides whether Step 4b spawns.

---

## Steps 0 through 0.9 — the setup gates

**Specified in `references/audit-setup.md`, not here.** Backup (automatic), companion skills (automatic),
consent and the backup (questions 1 and 2), the
**settings preflight (Step 0.05)** — which runs right after the backup and before every writing gate,
discovering the `deny`/`ask` rules, the auto-mode self-modification classifier exposure, and the missing
grants that would refuse the run's own writes, and handing the human the single `! wf-settings-apply …`
command that clears each so the block is gone before Step 6 could hit it — the model and effort budgets
(questions 3–6), VCS preflight, the canary readiness check (Step 0.6, which writes nothing), and the
**ownership and collision preflight (Step 0.7)** — which reads the `succession:` marker and censuses
name collisions — the **settings review (Step 0.8)**, which resolves the permissions file, adds only
what the designed org is missing, removes nothing the user wrote, and **runs
`wf-permissions --root <project> --apply`** to repair inert path grants it owns, and the
**spawn capability preflight (Step 0.9)**, which measures whether this host will spawn at all by
attempting one throwaway spawn.

**Step 0.8's repair is a script invocation, not a review instruction, and it is listed HERE for the
reason the paragraph below states.** `Edit(path)` covers every file-editing tool; `Write(path)` is not
matched by file permission checks at all, so it sits in `permissions.allow` reading as a grant and
granting nothing — MEASURED 2026-08-04 from the harness's own startup warning, on a tree this project
had just written. Nothing shipped wrote permissions before then, so the JSON was hand-composed on every
run. **Doctrine could not fix it**: rules concatenate, so writing a correct grant never retracts a dead
one, and the warning recurs on every session start until something removes the line. Its outcome is
`INV-PERMS` — `dead · repaired · left · suspect` — reported last with the other permission findings.

**Step 0.9 is the producer for a measurement two later steps consume.** Step 2's design panel and every
Phase B cold probe are spawns from this session (Step 4b's tier canary is not: it runs in headless child
sessions, `staging.md` § Phase C); until 2026-08-04 each of them read an
outcome that no gate produced, and a run that inferred `UNAVAILABLE` from its own ambient instructions
degraded everything downstream without ever attempting one. Its outcome is `INV-SPAWN`.

**Step 0.8 writes early and reports last, and the split is deliberate.** The grants have to be in place
before anything dispatches or runs a mechanical check, so the write belongs in Step 0; the findings are
the final section of the closing report, per the user directive at `audit-setup.md` § Permissions. It is
never a question — the question budget is a ceiling (`audit-setup.md` § The question budget).

**Step 0.7 was absent from this list while Steps 3 and 3a consumed its output.** A run following this
file literally never executed it, so the succession branch had no input and the disposition arithmetic
had no annotation table to separate out. Any gate added to `audit-setup.md` must be added here too; the
entry point is the only thing that sequences them.

Run them in order and carry their outcomes forward, because three of them change what the rest of the audit may do: the backup state gates conversion's destructive step, the budget answers are what Step 6's
receipt asserts against, and Step 0.6's record check decides whether Step 4b spawns at all.

**Nothing below writes anything until those gates have run.** A fast-path run
(`procedures/audit.md` § The fast path) runs Steps 0.01, 0.2 and 0.9 only.
