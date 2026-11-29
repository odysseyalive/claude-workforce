# audit — Step 5g: reconcile the chain of command

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** every handbook's ORG-RECORD `reports-to` and `direct-reports`.
- **Writes:** each parent's `direct-reports`, rebuilt from its children's `reports-to`.
- **Waits for:** Step 5f, and every outstanding unit that writes a file this step writes, until it hands back (`procedures/audit.md` § Who runs what).
- **Runs beside it:** Lead units on other handbooks; Step 1's early dispatches.
- **Asks the user:** nothing.
- **Owes the release gate:** each handbook it edits joins Step 5's change set and is probed in Step 5's
  probe wave (`step-5d-doctrine-refresh.md` item 3).

---

## Step 5g — Reconcile the chain of command, and install the handoff check-in

**Two heals, one step, because both are edges the org already has and cannot see.** Step 5c's in-run
clause governs unchanged: the detector below ships with its fix, applied in this same run, never
handed back as an optional refinement.

1. **Re-derive every edge from `reports-to`.** Read each handbook's `ORG-RECORD`, build the edge set
   from the CHILD's `reports-to`, and rewrite every parent's `direct-reports` from that set
   (`org-chart-format.md` § Chart layout). Each disagreement is an `EDGE-MISMATCH`, healed here
   and named with both handbooks. **A missing edge is the dangerous direction**: the chart reads as a
   correct chart of a smaller org, and `/org` routes around an employee that exists and is staffed.
   Reported 2026-09-07 from a live org whose `test-engineer` reported to `platform-engineer` on disk
   while the tree drew `platform-engineer` with no reports.
2. *The handoff-clause install stood here and is REMOVED (2026-09-09). It ran
   `wf-handoff --wire --execute`, and the simplification release deleted that script — so this step
   instructed every run to execute a command that does not exist, recorded state in a
   `.handoff-wired.json` nothing writes, and named a reversal nothing can perform. Its rule's spec
   file, `handoff.md`, went with it. **A rule whose spec, producer and reversal are all gone
   is not a weakened rule; it is a step that fails on every run** — found by the collision sweep, which
   asked which invariants cite a spec that no longer ships.*

The run prints **`INV-EDGES`** (`references/invariants.md` row 34), all counts, always:

```
INV-EDGES    employees 9 · edges 8 · mismatched 1 · healed 1 · 0 declined
```

*`INV-HANDOFF` was printed here beside it until 2026-09-09 and is removed with the step that produced
it — a counted line whose producer had been deleted reports a measurement nobody took.*

A declined heal names the shipped rule that refused it. `mismatched 0` on a coherent org is the
expected steady state and is printed rather than skipped — an absent row and a zero row must not look
the same.
