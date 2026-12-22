# audit — Step 5g: reconcile the chain of command

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** every handbook's ORG-RECORD `reports-to` and `direct-reports`.
- **Writes:** each parent's `direct-reports`, rebuilt from its children's `reports-to`.
- **Waits for:** Step 5f, and every outstanding unit that writes a file this step writes, until it hands back (`procedures/audit.md` § Who runs what).
- **Runs beside it:** Step 1's early dispatches.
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
2. *The handoff-clause install stood here and is REMOVED. Its command `wf-handoff --wire --execute`,
   its state file `.handoff-wired.json` and its spec `handoff.md` no longer ship, so there is nothing
   to run. **A rule whose spec, producer and reversal are all gone is not a weakened rule; it is a
   step that fails on every run.***

The run prints **`INV-EDGES`** (`references/invariants.md` row 34), all counts, always:

```
INV-EDGES    employees 9 · edges 8 · mismatched 1 · healed 1 · 0 declined
```

*`INV-HANDOFF` is not printed: a counted line whose producer is deleted reports a measurement nobody
took.*

A declined heal names the shipped rule that refused it. `mismatched 0` on a coherent org is the
expected steady state and is printed rather than skipped — an absent row and a zero row must not look
the same.
