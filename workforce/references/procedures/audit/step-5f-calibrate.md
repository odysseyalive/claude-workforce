# audit — Step 5f: calibrate the judgment roles

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** each handbook's `## Role` and ORG-RECORD `owns-records`,
  `.claude/workforce/evals/<employee>.md`, the gate's past reports under
  `.claude/workforce/work/*/<employee>/`, and the `PERF` records.
- **Writes:** seeded eval sets at `.claude/workforce/evals/<employee>.md`, and the `PERF` records
  filed first.
- **Waits for:** Step 5e.
- **Runs beside it:** Lead units; Step 1's early dispatches.
- **Asks the user:** nothing at this step.
- **Owes the release gate:** nothing. It writes no handbook.
- **Settled here:** where a heal needs the principal's verdict on surfaces already on disk, the ask
  goes as a `DECIDED` row in Step 6b's one prompt, the only form `audit-setup.md` § The question
  budget counts. Until it is answered `INV-EVALS` prints `NOT UPHELD` with the count. The answer is
  applied in Step 6b's fixpoint: the `PERF`s are filed and the set is seeded there.

---

## Step 5f — Calibrate the judgment roles: does each gate agree with the principal?

**Enumerate the judgment roles.** An employee is one when its `## Role` states a **verdict** rather
than an artifact and its `ORG-RECORD` `owns-records` names an **evaluator catalog**
(`references/verification.md` § Judgment roles — the calibration tier). Both halves are read off the
handbook, so the set is derived, never declared. Most orgs have none or one; an org with none prints
the zero and moves on.

**For each, answer one question: has this gate ever been checked against the principal?** The set
lives at `.claude/workforce/evals/<employee>.md` and its cases are recorded principal verdicts on
frozen captures (`verification.md` § Judgment roles — the calibration tier). Three states, and only one of them is a
finding:

| State | Reading | Action |
|---|---|---|
| set exists, cases recorded | calibrated, or measurably not | count it, report the agreement rate |
| no set, **and the gate has never produced a report** | a gate hired this run has nothing to calibrate against | **name that precondition** — the invariant holds |
| no set, **and the principal has ruled on this gate's output** | the org discarded its own ground truth | **heal in-run** |

**The heal seeds the set from what is already on disk.** Every past pass of that gate left its report
and its captures under `.claude/workforce/work/<run-id>/<employee>/`; pair each with what the principal
said about that surface and write the cases. Where the principal's words are in a conversation rather
than a record, **file the `PERF` first** (the eval set: the rejection is recorded against the
gate that passed it) — a case sourced from an unrecorded memory is a case nobody can audit. Never
invent a verdict the principal did not give, and never seed a case from the gate's own reasoning: the
whole point is a second source.

**"Nothing to calibrate against" is measured, never read.** The middle row's precondition is
satisfied by exactly one condition: the gate has produced **zero** `OUTPUT*.md` reports under
`.claude/workforce/work/*/<employee>/`. Count them; do not infer the state from the absence of `PERF`
records, because that inverts the invariant into one the failure satisfies. **A gate with N past
reports, zero `PERF` records and no eval set has NOT escaped** — that is the disagreement going
unrecorded, which is the condition this row exists to detect, and the run may not print `UPHELD` on
it. It heals by asking the principal for a verdict on the surfaces already on disk and filing the
`PERF`s, or it reports `NOT UPHELD` naming the count it found. An org whose gate has run twenty times
and been checked zero times is the failure, not the exemption.

**Rank a gate with recorded disagreement and no eval set LOAD-BEARING**, alongside a missing
`## Sources`. A gate that passes what the principal rejects is not a quality problem in the surface it
graded — it is a broken instrument, and every surface it clears afterward inherits the error.

The run prints **`INV-EVALS`** (`references/invariants.md` row 30), all counts, always:

```
INV-EVALS    judgment roles 1 · sets present 1 · seeded 1 · agreement 0/6 · 0 declined
```

`judgment roles 0` is a measurement and is printed. A declined seed names the shipped rule that
refused it. **An agreement rate is reported even when it is bad** — especially then: `0/6` is this
mechanism working, and a run that quietly omits the number has reproduced the defect the row exists to
catch.
