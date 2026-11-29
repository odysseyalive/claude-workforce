# audit — Step 5-IFACE: backfill `## Interface` on reduced skills

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** the conversion journal's COMMITTED `T7b` rows, the chart's `### Reduced skills`, and
  each reduced skill's `SKILL.md`.
- **Writes:** `## Interface` in each backfill-due skill (`wf-remainder --interface-only`).
- **Waits for:** Step 5d.
- **Runs beside it:** Lead units; Step 1's early dispatches.
- **Asks the user:** nothing.
- **Owes the release gate:** nothing. It writes skills, not handbooks. An `## Interface` inside an
  immutable block is healed by Step 5-STAMP.

---

## Step 5-IFACE — backfill `## Interface` on skills reduced before the producer existed

**On a re-audit this is what reaches the skills already reduced.** Step 5c/5d's in-run clause governs
unchanged: healed in this same run, never deferred, never handed back as an optional refinement.

1. **Census.** Every skill the conversion journal shows a COMMITTED `T7b` row for, and every skill the
   chart's `### Reduced skills` names. A reduced skill with no `## Interface` heading is **backfill-due**.
2. **Author the three rows from what the skill already declares** — its `## Usage` or `## Modes`
   section is the `Invoke` row, its `## Exit codes` section is the `Fails` row, and `Returns` is read
   from what the skill actually prints. **This is reading, not inventing.** A skill that declares none of
   these is NOT backfilled with a guess: mark it, name the missing declaration, and let it stay honest.
3. **Apply with `--interface-only`**, never by hand:

   ```
   wf-remainder --interface-only <SKILL.md> \
     --interface-invoke "..." --interface-returns "..." --interface-fails "..."
   ```

   **This is a different mode from T7b's `--apply`, and the difference is the whole reason it exists.**
   `--apply` cuts and then declares; a cut with no removable heading is a no-op that returns before the
   write, so a **fully reduced** skill — which most backfill candidates are — can never gain the
   section through it. `--interface-only` adds the section and nothing else, verifies the invocable
   surface is unchanged, and **REFUSES a skill that already declares one** rather than overwriting it:
   an existing `## Interface` is somebody's contract, and replacing it silently is the two-canonical-texts
   failure wearing a repair's clothes.
4. **An `## Interface` already written INSIDE an `origin: user | immutable: true` block is healed by
   `wf-stamp --directives --execute`** (Step 5-STAMP), never by hand. Sessions wrote the section by
   hand before this producer existed. On amishwbf.com (W5, 2026-11-21) a 2026-08-10 audit put it right
   after the opener of five blocks, and every mirror read CONFLICTED. The stamp pass moves the section
   above the block, verbatim, only when what remains is the mirror's block byte for byte, and moves the
   sidecar row in the same write. Any other difference stays CONFLICTED, because it is an edit to the
   user's own words.

The run prints **`INV-IFACE`** (`references/invariants.md` row 33), all counts, always:

```
INV-IFACE    reduced 33 · declared 33 · backfilled 33 · 0 undeclarable · 0 declined
```

`undeclarable` is the honest residual: a skill whose own text names no invocation, no return shape and
no exit codes, so the three rows cannot be read off it. It is NAMED, never filled with a placeholder,
and it is not a failure — it is a skill whose contract nobody ever wrote down, which is a finding about
that skill and not about this step. `reduced 0` on a project with no conversions is printed, not skipped.
