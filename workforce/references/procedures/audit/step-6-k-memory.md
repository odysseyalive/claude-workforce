# audit — Step 6-K: apply the rules kept in Claude memory

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session, through the `reconcile-memory` skill. A rule whose home is the
  handbook of an IC that reports to a Lead goes to that Lead as a unit (`procedures/audit.md` § Handing a unit to a Lead), and the Lead runs
  `amend.md` in full. The main session applies every other row itself.
- **Reads:** the survey's `wf-memory --scan`, this session's recalled memory, `operating-principles`,
  the handbooks, the skills and the scripts.
- **Writes:** each rule's home and its `AMD` record where it is an amendment, the `wf-memory
  --backup` copies, each `wf-memory --record` entry, and the `DEF` and `ORG` records the main
  session files for this step's units: a `DEF` for a failed re-probe or a returned question, an
  `ORG` for a rule-5 stop. The slot holds until they are filed. A handed-out row is recorded after
  its unit comes back. Memory entries are never edited.
- **Waits for:** charter and principles, `handbooks`, and data skills, because a rule's home may be
  any of them; and every outstanding unit that writes a file this step writes, until it hands back (`procedures/audit.md` § Who runs what).
- **Runs beside it:** the Lead units it hands out.
- **Asks the user:** nothing. Step 0's consent stands for the skill's step-4 yes.
- **Settled here:** the main session takes the skill's `wf-memory --backup` of every file a row
  will change, before it dispatches any unit. Keys follow `procedures/audit.md` § Handing a unit to
  a Lead. A row is recorded with `wf-memory --record` only when its amendment is released, and the
  main session runs it after the releasing unit returns, a Step 6b re-dispatch included. When the unit comes back with its
  re-probe failed, the main session writes the DEF and dispatches the DEF unit to the same Lead
  (`procedures/audit.md` § Handing a unit to a Lead), in a headless run too. A rule-5 stop leaves
  the row unrecorded (the same section, "A failed re-probe").
  - **A unit's trigger is `audit`**, quoting the memory row's label and its file path, or, for a
    row from recalled memory with no file, the rule's text. `amend.md` Step 1 accepts that quote as
    the cited record.
  - **A returned question.** One a step settles is re-dispatched at once and holds this slot like
    any unit. One no step settles becomes a `DECIDED` row, and its answer is applied in Step 6b.
    That row's cell carries the unit label, `6k-<row-id>`. That row is the only kind this slot does
    not wait for. In a headless run the OPEN `DECIDED` row in `deferred.md` is the one carrier of
    the question: the next audit's Step 6-K skips a row whose `6k-<row-id>` label a `DECIDED` row's
    cell carries, and reports it by name with that row.
  - **The slot is finished** only when every unit it dispatched has come back and every row is
    recorded, stopped under rule 5, or waiting on a `DECIDED` row. That is this slot's own work, so
    Step 6-M, `checksums` and `verify` wait for it (`procedures/audit.md` § Who runs what).
  - **A rule-5 stop carries into later audits.** For every row, whether it is handed out or amended
    in this session, this step first looks for an
    ORG record with `**Trigger:** split-proposal`, `**Status:**` `proposed` or `ratified`, and the
    row's handbook on its `**Affects:**` line (`personnel-templates.md` § ORG — structural decision). A row whose handbook has one is not applied: the step reports it by name with that
    record, and leaves it unrecorded until the record is closed: `applied`, `declined` or
    `reverted`. The step neither dispatches nor
    amends such a row.
- **Owes the release gate:** each handbook amendment is its own change set and owes its own probe
  through `amend.md` Step 6. The Lead runs it inside its unit; the main session runs it for an IC with
  no Lead and for a Lead's or CEO's own handbook.

---

## Step 6-K — Apply the rules kept in Claude memory (every audit)

**The audit runs the `reconcile-memory` skill and carries no logic of its own.** User, 2026-11-26:
a rule *"stashed where they can't be accessed by any account"* must be caught *"and applied
correctly within the project scope"*, and *"the audit should use that skill"*. It sits after the
charter and principles because a rule's home may be a principle, a handbook amendment or a skill
the run has just written, and before `checksums` and `verify` so both see what it changed.

Follow `reconcile-memory` from its step 1, with the survey's `wf-memory --scan` as its input. Its
steps 2 and 3 run unasked. Step 0's consent stands for the user's yes at its step 4: the writes
land inside the tree Step 0.2 backed up, and the skill's own `--backup` runs as well. A
`/workforce amend` it calls for an IC that reports to a Lead is dispatched as that Lead's unit
(`procedures/audit.md` § Handing a unit to a Lead), and the main session runs every other one. Each
is the run's own amendment and is reported with the others. Memory
entries are never edited.

Print one line: `MEMORY RULES <n> found · <n> already in the project · <n> applied · <n> left ·
<n> from recalled memory only`, then the skill's table. Under `--review`: the skill's steps 1 to
3 and the table, and nothing written.
