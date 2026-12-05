# audit — Step 6: conversions reduce, and Step 6-S: stage the removal set

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** `dispositions.md`, the conversion journal, `census.json`'s `immutable_blocks.by_file`,
  `.claude/workforce/directives/`, and each target directory.
- **Writes:** each reduced `SKILL.md` (`wf-remainder --apply`, at T7b), the cut and its reason in
  `dispositions.md`, journal rows (`T2`, `T7s`, `T7c`, `T8`), the extracted spans under
  `.claude/workforce/directives/`, and `staging/<name>/SKILL.md.orig` and `staging/<name>/tree/`.
  Nothing is unlinked.
- **Waits for:** Step 5-STAMP, and per skill its own T6 registration check.
- **Runs beside it:** Step 1's early dispatches still out.
- **Asks the user:** nothing.
- **Owes the release gate:** no probe of its own. A conversion's handbook is probed in its own
  transaction, before T5.

---

## Conversions REDUCE — this is the step, and it runs unasked

**Every converted skill is reduced in its own transaction, at T7b, in this run.** Not proposed, not
queued, not left for a later pass. The user's directive makes skills the mechanism layer and employees
the judgment layer, so a conversion that authors a handbook and leaves the skill whole has done half
the job and produced two live copies of it.

Per skill, immediately after T6 verifies the registration:

1. **Decide the cut** — a judgment, per skill, from the evidence
   (`conversion-taxonomy.md` § The remainder test). Name the headings whose content became handbook
   text. Record the cut and its reason in `dispositions.md`.
2. **Apply it mechanically**, never by hand-editing:

   ```
   wf-remainder --apply <SKILL.md> --drop "<heading>" [--drop "<heading>" …] \
     --interface-invoke  "<the literal invocation, runnable as written>" \
     --interface-returns "<the shape of what comes back, and whether it is stable>" \
     --interface-fails   "<each non-zero exit and what it means>"
   ```

   It removes the named sections, recomputes the invocation manifest, and **writes only if the surface
   is unchanged**. A cut that would drop a command, a script path, a fenced command line, a mechanism
   heading, or a declared verb is REFUSED with the lost tokens named and **the file left untouched** —
   which means the cut named a mechanism section, so re-cut and apply again.

   **The three `--interface-*` strings are REQUIRED, and they are the run's judgment.** A reduction
   whose result carries no `## Interface` is refused exactly as a cut that narrows the surface is
   refused (`conversion-taxonomy.md` § The remainder test). The script writes the section; it cannot
   compose the strings, because it cannot know what a skill returns — and a generated placeholder
   would be the "declaration nobody can write wrongly" that the taxonomy already warns about. Where
   the skill already carries an `## Interface` the flags are accepted and ignored, so re-running is
   safe.

   *Added 2026-09-05. `## Interface` had been required of every reduced skill since 2026-08-04 and
   checked by `procedures/verify.md`, and **nothing in the distribution wrote one** — no shipped
   script contained the string and this step never named it, so no run following this procedure
   could produce it. MEASURED on odyssey-alive: 33 reduced skills, five audits, 33 without the
   section. A requirement with no producer is the defect this project records more than any other,
   and it is recorded here, in the step that should have carried the producer from the day the rule
   shipped.*
3. **T7c** — mark for the sweep only if the remainder is now empty.

**Exit 1 from `--apply` is a re-cut, not a stop.** The skill stays ✓; the run tries the corrected cut.
A skill that cannot be reduced after a second attempt is marked ✗ with the refused tokens and the batch
continues — never a deferral, never a queued row.

**`INV-REMAINDER` is what proves this happened.** `N promoted · 0 reduced` is `NOT UPHELD`, which blocks
the sweep and must be repaired in the run (`references/invariants.md`). That is the whole reason the row
exists: the reduction has been specified since the beginning, no run ever performed it, **and nothing
counted it** — so a run reducing zero looked exactly like a run reducing everything.

**Under `--review`: print the cut per skill and the manifest token counts, apply nothing.**

## Step 6-S — Stage the removal set (the step the sweep was reading and nobody was writing)

**Every target the dispositions decided to remove WHOLE is staged here, in this run, unasked.** That is
the superseded generator under `succession: declared`, plus anything else the succession branch
dispositioned `removed entirely` (`conversion-taxonomy.md` § What succession removes). A converted skill
is not in this population — it was marked, or not, by its own T7c at conversion time.

Per target, and it is the conversion machinery reused rather than a second system:

```
T2   extract every immutable span, byte-exact, read back      ← BLOCKING. Short by one → ✗, no mark
     the count is `wf-census --json` → immutable_blocks.by_file, scoped to the target
     directory and joined on `file:line` against .claude/workforce/directives/.
     NEVER a grep: an unanchored one read 37 spans in `skill-builder` against 6.
T7s  staging/<name>/SKILL.md.orig  ← hashed single-file undo, same name and contract as T7's
     staging/<name>/tree/          ← the WHOLE directory, which is what the sweep unlinks
     prior-sha = SKILL.md's digest, 64 hex, never a pointer
     A TARGET WITH NO `SKILL.md` STAGES ONLY THE TREE. Run directories are reaped by
     Step 6p (`step-6p-prune.md`), not here; a record that stages one by name still goes
     through this same order, and `.claude/workforce/work/<run-id>/` holds no `SKILL.md`:
     there is no single file to copy, so `tree/` is the whole undo, no `.orig` is written,
     and `prior-sha` is not a file digest and is not compared against one. `wf-conform`
     checks the tree for such a row — the artifact the sweep actually reverses.
T7c  write the mark row — action `mark`
T8   COMMITTED
```

**Nothing is unlinked here.** Step 6c still performs the only deletion in the run, still once, still
after `verify`. This step makes the deletion *reachable*: `sweep.md` § Procedure and Step 6c (`step-6c-sweep.md`) both
enumerate the removal set from COMMITTED `T7c` rows, and before this step existed nothing wrote one for
a removal target.

*Added 2026-08-06. `conversion-taxonomy.md` decided the removals and never named the journal; this
Order line never named a step that wrote one. Measured on `odyssey-alive` over three consecutive
audits: `skill-builder` dispositioned* **removed entirely**, *`.claude/skills/skill-builder/` on disk,
**zero journal rows naming it**, and `INV-SUCCESSION  sweep NOT executed — removal set is empty  NOT
UPHELD` printed every run. The gap was invisible from either end — the disposition was right, the sweep
was right to refuse an unstaged deletion, and no file owned the space between them.*

**Under `--review`: print the targets, the rule that put each one there, and the tree each would stage.
Copy nothing, journal nothing.**
