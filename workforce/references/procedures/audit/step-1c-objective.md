# audit — Step 1c: draft the Strategic Objective

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** `.claude/skills/operating-principles/SKILL.md` § Strategic Objective, and the survey's
  evidence: the README and docs first, then the manifests, the repository shape and the history.
  On a CHARTER-FIRST run it reads the charter.
- **Writes:** the draft into `operating-principles` (`wf-companion --draft-objective --execute`),
  only when the state reads `PLACEHOLDER`. Under `--review`, nothing.
- **Waits for:** Step 1, and Step 0.3 when the companion is `ABSENT`.
- **Runs beside it:** Step 1's early dispatches. No design panel, probe or handbook author starts
  before this step has run, because each of them reads the objective.
- **Asks the user:** nothing. Step 7 prints the draft with the line that overturns it.
- **Owes the release gate:** no probe of its own. It is the precondition of every probe
  (`staging.md` § Phase B). Step 5-STAMP retires the sidecar row its write leaves `MISSING`.

---

## Step 1c — Draft the Strategic Objective while it is still the template's placeholder

**Fires on every audit whose `operating-principles` § Strategic Objective is still the placeholder** —
after the survey has the evidence and before any design panel, probe, or handbook reads it. Every
Lead's handbook conforms upward to that section (`handbook-templates.md`), so a probe run against the
placeholder fails for a reason that is not the handbook's.

```bash
"$WF/bin/wf-companion" --root <absolute path to project> --objective     # PLACEHOLDER exits 1
```

- `FILLED` or `DRAFTED` → **never overwritten.** Print the state and move on.
- `PLACEHOLDER` → **draft it and write it; never ask.** One page, present tense, concrete: what this
  project is, what it does, what success depends on, and what it will not do (`templates.md`
  § `operating-principles`). The evidence is the survey — the README and docs first (`org-design.md`,
  evidence item 5), then the manifests, the repository shape and the history; on a charter-first run it is the
  charter. Then write it:

  ```bash
  "$WF/bin/wf-companion" --root <absolute path to project> --draft-objective - \
    --by 'audit <run-id>, from <the files it read>' --execute <<'OBJECTIVE'
  <the draft>
  OBJECTIVE
  ```

  and paste its `read back DRAFTED` line into the Execution Summary.
- `ABSENT` → Step 0.3 owed the companion; it runs first, then this step.

**Declared and reported, never asked** — the same shape as a succession declaration. Step 7 prints the
draft whole under `Strategic Objective — drafted this run`, with the one line that overturns it: *edit
the text in `.claude/skills/operating-principles/SKILL.md`; to make it yours and frozen, change its
opening marker to `origin: user | immutable: true`.* The run never holds on the question.

**Why the draft is NOT written inside the `origin: user | immutable: true` span the template puts
around the placeholder.** That marker asserts the user wrote the words. SKILL.md's T2 extraction lifts
such a span verbatim as a user directive, and `wf-protect-directives` and `checksums` guard it as one —
so a model's draft inside it would later be quoted back to the user as their own directive, and could
never be corrected without registering as a directive violation. The script therefore replaces the
placeholder span (shipped template text, not the user's) with an `origin: workforce | modifiable: true`
span carrying `drafted-by:`. **Its sidecar consequence is deliberate and bounded:** the placeholder's own
`.directives.sha` row reads `MISSING`, because its text left the file, and the scaffold's later sacred
block (the project-principles span) keeps every byte — the script verifies it — and so keeps its row
wherever it now sits (`checksums.md` § The row grammar: rows are keyed by content). Step 5-STAMP's
`--directives --execute --restamp`, which re-stamps what this run moved, runs after this step and
retires the placeholder's row. `principles.md` step 2's rule — ratified
text is captured verbatim in a user span — is what the user does with the draft, not what the run does.

**This is also the heal.** It keys on the state, never on a version stamp, so an org materialized before
2026-09-15 with the placeholder still in place is drafted on its next audit, exactly as Step 5d heals
handbooks on theirs.

**Under `--review`: the same two commands without `--execute`** — it prints the draft and the span it
would replace, and writes nothing.

*Added 2026-09-15. `wf-companion` materialized the placeholder at Step 0.3 and its own docstring called
it "the audit's own instruction to fill it"; the phrase "Strategic Objective" did not occur anywhere in
this file. On a customer host (1.59.1) a Lead's first probe FAILED against the placeholder and the
failure-attribution gate charged it to the handbook; the customer drafted the objective by hand and the
re-probe passed.*
