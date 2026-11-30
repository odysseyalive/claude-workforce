# audit — Step 6c: the sweep

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session. It is the only step that deletes.
- **Reads:** the COMMITTED `T7c` rows, `dispositions.md`, every Run Invariant, `INV-MARKERS`, the
  backup state, each `.orig` and its recorded `prior-sha` (checked by `wf-conform`), and the
  swept-reference scan (`wf-remainder --swept-refs`).
- **Writes:** the deletions; the rewrites of dangling references in surviving files (§ After the
  sweep); the journal's `T8` rows; and a `DEF-Q` row in `deferred.md` only when a precondition
  refuses.
- **Waits for:** the end of Step 6b's fixpoint, the pass whose `verify` adds no row. No unit or
  re-measurement is still out by then.
- **Runs beside it:** nothing that writes the tree.
- **Asks the user:** nothing.
- **Owes the release gate:** nothing.

---

## Step 6c — The sweep (the only step that deletes)

**A deferred sweep is completed by `/workforce sweep`, not by re-running this command.** When a
precondition here refuses — and refusing is the gate working — everything above it succeeded and must
not be discarded to retry one step. `procedures/sweep.md` re-asserts every precondition against the
tree as it stands *then*, and finishes the one act. Queue `DEF-Q` rows against `/workforce sweep`.

**BLOCKING — that sentence begins "when a precondition here refuses", and a row may be written for no
other reason.** A `DEF-Q` row naming `/workforce sweep` carries **the precondition that must change
first**, in the cell, or it is malformed: this command's own gates and that command's are the same
gates, so a row with nothing to change names a re-run that will refuse identically
(`references/deferred.md` § Location and shape — *a row may never be discharged by re-running the
command that wrote it*, whose measured note lists `/workforce sweep` by name among five malformed
dischargers). **IF every
precondition below passes, there is no row to write — there is a deletion to perform**, and this step
performs it.

**And the ask that started this run does not scope what it must finish** — the ask scopes what a run
STARTS (`references/invariants.md` § When they are computed). A run invoked for a subset — "the
conversions and the evacuation" — that reaches this step with a marked target has *created* the
intermediate state, and finishing it is inside the ask that created it. **"You asked for something
narrower" is not a precondition and never becomes one.**

**Print `INV-SWEPT  staged N · removed N · refused N · K uncited refusals`** (`invariants.md` row 20,
specified at `procedures/sweep.md` § Reporting). It is owed on **every** run that reaches this step,
including the ones that delete nothing, and **`K > 0` is `NOT UPHELD` — which is a failure to repair in
this run, never a legitimate exit.**

*Added 2026-08-07. This step was gated at both ends and counted at neither: row 19 proved the removal
set got written, the preconditions below proved a deletion would be safe, and **nothing counted whether
one happened.** Measured that day — a run staged the superseded generator, hashed its undo, wrote "the
sweep is now unblocked", and stopped, citing the invocation's wording. Every invariant it printed was
UPHELD.*

**The removal set is every COMMITTED `T7c` row and nothing else** (`procedures/hire.md` § The journal).
A conversion wrote one only if its remainder came out empty (T7c); a removal target got one from
Step 6-S. Nothing has been unlinked. This step does it, once, after the whole org has verified.

**Print `dispositioned N · staged N · marked N` and refuse the sweep when they do not balance.** A
target the dispositions named and Step 6-S did not stage is reported by name with the step it is
missing — never folded into an empty set, and never swept on the strength of the disposition alone.

**Compute every Run Invariant FIRST** (`references/invariants.md` — that file owns the count; it is not
restated here, which is how this line came to say "ten" while the table held twelve). Every row,
including the zeroes.
**Any row that computes to `NOT UPHELD` aborts the sweep** — that is the whole reason they are computed
here rather than at close, where they are merely printed. `INV-STAMP` is the line Step 5-STAMP's
final check printed, and it is UPHELD when every MISMATCH on it is named under an excused class on
that step's `LEFT UNSTAMPED` lines (`step-5-stamp.md`). `INV-VERIFY` (the org verified),
`INV-CENSUS` (residual zero), and `INV-HOOKS` (no dead wiring) are computed at this point and gate here.

**Then four preconditions, all asserted, any failure aborts the sweep and leaves the tree in its
two-paths-live state** — which is degraded but correct, and reversible by `disband`:

1. **`verify` passed for the whole org this run.** Not per skill — the whole org. A sweep is authorized
   by a working replacement, and "working" is an org-level property.
2. **Extraction is complete — BOTH populations.** `N of N` immutable spans **and** `M of M` embedded
   user quotes, each extracted and read back byte-exact (`conversion-taxonomy.md` § What succession
   removes). **A single short extraction in either population blocks the entire sweep**, not just that
   skill's removal.

   **A short count is not a `NOT UPHELD` row and the invariants gate will not catch it.** `INV-EMBEDDED`
   printing `40 of 96` is a *computed* count — the run measured successfully and the answer was bad.
   That is why this is a named precondition and not left to the invariants block: without it, a run
   prints an honest number directly above the deletion that number was measuring, and proceeds.

2b. **Unpaired files are excluded.** `INV-MARKERS` names the files whose markers do not balance
   (`legacy-markers.md` § Pairing is verified). **The sweep may not touch them**, and re-deriving what to
   remove from marker matches at this step would silently re-include them — an orphan opener runs a span
   to the next closer and takes the content between two blocks with it.
3. **The backup exists and verified.**
**The canary is deliberately NOT in this list, and `sweep.md`'s is not wrong for having it.** Step 4b
already gated on it *before any registration*: a `FAIL` aborted the run and never reached here, and an
`UNAVAILABLE` registered DEGRADED with every handbook marked. By this point the canary's verdict has
already decided what exists to sweep. **Standalone `/workforce sweep` must re-check it** because it runs
later — possibly days later, possibly on an upgraded harness — and its own § 4 says every precondition
is a claim about the tree *right now*.

So an `UNAVAILABLE` canary does **not** block the sweep here. That is correct rather than lax: the
canary establishes the **tier ceiling**, which governs whether an IC can spawn. **It says nothing about
whether a deletion is recoverable**, and deletion safety rests entirely on preconditions 2, 3, and 4 —
extraction complete, backup verified, `.orig` on disk and hash-matched.

*Stated 2026-08-03. The two lists differed with no explanation, and `verify.md` § Detection vs treatment
already warns what that produces: "five surfaces each carrying their own copy of the same rule is five
copies that drift apart." A reader comparing them could only conclude one was missing a check.*

4. **Every marked skill's `.orig` EXISTS ON DISK and hashes to its recorded `prior-sha`** — checked
   against the filesystem by `wf-conform`, never against the journal alone. **"Marked" is the `T7c`
   row; the `.orig` it is checked against comes from that target's `T7` (a conversion) or `T7s` (a
   removal), and for a `T7s` target the staged artifact is the whole directory.**

   *This read "recorded and hashed **in the journal**" until 2026-08-03, which is a gate reading the
   journal to check a claim the journal makes about itself. Measured the same day on
   `apps-odyssey-alive`: row 101 marked `skill-builder` at T7, status COMMITTED, `prior-sha` reading
   `see .orig`, and **zero `.orig` files on disk**. A pointer is not a hash and cannot be compared
   against anything. **The sweep is the only command that deletes and `.orig` is its only single-file
   undo**, so the one precondition standing between a deletion and an unrecoverable one could not tell
   an undo that existed from a sentence saying one did.*

   **A `prior-sha` that is not 64 hex characters fails this precondition** regardless of what the file
   on disk looks like. An aggregate row that marks a class of edits rather than one skill — a path cell
   naming no skill directory — is exempt and says so: its undo is the backup.

Then, in order:

| | Removed | Kept |
|---|---|---|
| marked skills | **only the blocks that moved** — every `RULE` and `DIRECTIVE-STATEMENT` span now living in a handbook | the `SKILL.md` itself, carrying its `MECHANISM` blocks; plus `references/`, `scripts/`, `hooks/`, and every dataset — **untouched, paths unchanged** |
| predecessor scaffolding | marker-matched embeds, annotations, gates, sidecars, sentinels | anything matching no marker → **quarantined to the report** |
| the superseded generator | itself — **staged at Step 6-S, marked at T7c, or it is not in this table at runtime** | the working machinery it wrote, relocated first (`sweep.md` § Procedure step 5) |

**The sweep REDUCES a converted skill; it deletes one only when nothing invocable remains**
(`conversion-taxonomy.md` § The remainder test). Removing the `SKILL.md` wholesale destroys the one-off
entry point for that capability and takes the employees' own access with it, since an employee reaches a
capability by invoking the skill.

**Reduction is subtractive and it happens HERE, not later.** The blocks that became handbook text are
deleted in this step. A skill left holding a workflow an employee now owns is two live copies of one
job, and they drift on the first amendment.

**Delete the `SKILL.md` only when the remainder is a pointer** — no command, no script call, no dataset
access, nothing but a redirect to the employee. That is a stub, and `conversion-taxonomy.md` § Nothing is left behind forbids it.

**A skill directory that still holds datasets, scripts, or hooks is never removed.** The directory
continues to exist as the data skill's home, and its `SKILL.md` is the only sanctioned path to that data
(`data-skills.md` § The gateway survives every optimisation). Removing a directory because its
instruction file left would take the data with it, which is the one outcome the whole design is built to
prevent — and removing the gateway while keeping the files is the quieter version of the same failure.

### After the sweep

- **Rewrite dangling references — and this is a procedure, not a sentence.** Any surviving skill that
  named a removed command gets that reference stripped. A gate telling a reader to invoke something
  deleted is worse than no gate.

  **Count the survivors with the detector, on every audit that reaches Step 6c, including one that swept
  nothing this run:**

  ```
  wf-remainder --root <absolute path> --swept-refs
  ```

  The swept set comes from every COMMITTED `T8` sweep row in the conversion journal, not only this run's.
  That is what lets a re-audit heal residue an earlier sweep left behind. The scan covers `.claude/`
  skills, agents, hooks and scripts. It looks for the swept skill's command (`/<name>`) and for its
  directory path (`.claude/skills/<name>/…`) where that path no longer exists. Each row names its
  disposition. `LIVE` is rewritten by the table below. `USER-SPAN` is reported and never edited.
  `SHIPPED` is the distribution's own file, which `update` would overwrite, so it is reported for the
  maintainer and not edited here. `RECORD` is history inside a data skill's record, and a record body
  is never edited, so it is reported and left. Run it before the rewrite and again after. Its `swept refs` line is
  the before-and-after count this section requires, and **the step is not finished while it exits 1**,
  which it does on any `LIVE` row.

  *Added 2026-09-14. A peer host swept `skill-builder` on 2026-08-10, and four audits later seven live
  instructions still named it: two hook messages, three paths into its deleted `references/`, and a
  `SKILL.md` naming one of its commands. This section already required the rewrite, but nothing counted
  what survived, and `--dead-scripts` and `wf-conform` read clean on every run.*

  **A REDUCED skill points at its own moved sections, and this case is new.** Under the old rule the
  whole `SKILL.md` was deleted, so an intra-skill dangling reference could not exist; reduction creates
  it. Measured on a sandbox reduction of `invest`, 2026-08-01: the reduced skill kept
  *"See § News Gather"* — a section that had just become handbook content, in a paragraph that itself
  correctly stayed as `MECHANISM`.

  So the sweep rewrites **two** populations, not one: references to removed *commands*, and references
  to *sections that moved into a handbook*. The second resolves to the employee that now owns it —
  "see § News Gather" becomes "the news-gather step is owned by `<employee>`" — never to a heading that
  is no longer there. **A reduced skill whose cross-references still point at its own deleted sections
  reads as corrupt to the next person who opens it**, and it is the most likely first impression of the
  whole design.

  **Measured on the first sweep ever run: removing ONE `SKILL.md` left 16 surviving files naming the
  removed command.** At that scale "stripped" has to say what it removes, because the choices are not
  equivalent:

  | The reference sits in | Strip |
  |---|---|
  | a machine-owned marker block whose whole purpose was that command | **the whole block**, markers included |
  | a sentence inside otherwise-live prose | **the clause**, leaving the sentence grammatical — never the paragraph |
  | an immutable user span | **nothing.** Report it; the user's words are not edited to tidy up after a sweep |
  | a `references/` file the sweep kept | same rules — kept files are not exempt, and they are where most of the 16 were |

  **Report the count before and after.** A sweep that removed one file and left sixteen dangling
  pointers has produced exactly the residue the no-residue directive forbids, and the only way that is
  visible is a number.
- **Re-run the hook census** and print **`INV-HOOKS`**. Dead wiring must be **zero**; a nonzero count means a relocation in Step 6
  did not rewrite its registration.
- **Report as counts**: skills swept, scaffolding blocks removed by marker class, blocks extracted
  against blocks censused, quarantined items. **Never a bare "clean"** — a sweep that cannot state its
  coverage is not evidence that anything was swept.
