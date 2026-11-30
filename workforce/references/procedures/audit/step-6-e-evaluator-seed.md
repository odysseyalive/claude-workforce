# audit — Step 6-E: seed evaluator additions and refresh the house rules

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** each evaluator skill's shipped `skills/<evaluator>/references/additions.md`, the installed catalogs and
  their `CATALOG-ANCHOR.md`.
- **Writes:** `WF-ADDITIONS:<tag>` regions and the `additions-seeded` record (`wf-seed --execute`),
  and the `WF-HOUSE-RULES` region in each `CATALOG-ANCHOR.md` (`wf-catalog --house-rules --execute`).
- **Waits for:** Step 6-M. It runs before `checksums` and `verify`.
- **Runs beside it:** Step 1's early dispatches still out.
- **Asks the user:** nothing.
- **Owes the release gate:** nothing. It writes catalog files, not handbooks.

---

## Step 6-E — Seed evaluator additions and refresh the house rules

The evaluator wiring in Step 4 is a DESIGN decision; **this is where the writes happen**, and until this
step existed they did not — the append that carries the evaluator skill's own `skills/<evaluator>/references/additions.md` into an installed
catalog was prose-only, performed by whoever ran the audit and remembered. `code-evaluator` is the proof:
its own additions sat unseeded from 2026-08-06 to 2026-08-25 while its anchor reported the gap every run.
A detector without its fix is a flag (SKILL.md § Directives), and the fix is a step that always runs.

```
wf-seed --root ${CLAUDE_PROJECT_DIR} --execute
```

`wf-seed` appends each shipped additions slot VERBATIM as one `WF-ADDITIONS:<tag>` machine-owned region
inside a catalog file the evaluator already reads, updates the `additions-seeded` record in that catalog's
`CATALOG-ANCHOR.md`, and is idempotent — a re-run with an unchanged slot version is a no-op, so this step
is both the detector and the reconciler in one pass (`evaluators.md` § When the catalog cannot be
appended, § Seeding step 1b). It keys on the **single insertion-point blocker** and on nothing else: a
missing machine-owned region is created here, a foreign anchor or foreign skill ownership never stops it,
and the supersession register — which guards only the VENDORED append — never withholds workforce's own
additions. A catalog it reports `unappendable` is immutable end to end, and it names the file and the
spans. Print its `INV-SEED` line (`references/invariants.md` row 42), including the zeroes.

A catalog it reports `retired` is a copy `--migrate` has already retired, and that is the finished
state, not a skip: the kind resolves to the install and the install carries the additions. The
retirement is read from the `method=retired` record `--migrate --execute` writes into that copy's
`CATALOG-ANCHOR.md`, never inferred from an empty directory — a retirement keeps every project file a
live reader cites, so a retired copy is rarely empty, and a run that inferred it seeded workforce's
additions straight back into the copy it had just retired.

Then refresh the house rules — the producer, not by hand (`step-4-chain-of-command.md`, "Refresh the house rules in every
installed evaluator") — and print `INV-HOUSERULES` in the same block:

```
wf-catalog --root ${CLAUDE_PROJECT_DIR} --house-rules
wf-catalog --root ${CLAUDE_PROJECT_DIR} --house-rules --execute
```

The additions carry the catalog CONTENTS; the house-rules refresh
carries the RULES the evaluator applies them under — both are "never skipped, never offered, never a
question," and both run here before `verify` so `verify` checks their result.
