# audit — Step 6-M: reconcile every model pin to its lane

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session. Each lane judgment is its own.
- **Reads:** every file that pins a model, `org-config.md`, `.claude/workforce/model-lanes.json`,
  and Step 2's rules.
- **Writes:** the `model:` and `effort:` lines that differ, `model-lanes.json`, and, for a lane left
  `UNRESOLVED`, its `DECIDED` row in `deferred.md` (item 3).
- **Waits for:** Step 6-K's slot to finish, as `step-6-k-memory.md` states, and no probe verdict: `model:` and `effort:` are record lines
  (`staging.md` § Phase B). No unit that writes a pinned file is outstanding when this step runs,
  because Step 6-K's slot finishes only when every unit it dispatched has returned
  (`procedures/audit.md` § Who runs what).
- **Runs beside it:** Step 1's early dispatches still out.
- **Asks the user:** nothing here. A lane left `UNRESOLVED` becomes a `DECIDED` row in Step 6b's
  one prompt (item 3).
- **Owes the release gate:** nothing. It opens no change set.
- **Settled here:** a `model:` rewrite is not an amendment (`procedures/model-map.md` § Model
  Rewrite: "A model change is not an amendment and does not go through dual key"). A probe honors no
  frontmatter, `model:` included (`SKILL.md` Off-the-Street Release Gate rule 7), so a probe could
  not observe the change. Whether a pin applies is Phase D's measurement (`staging.md` § Phase D).

---

## Step 6-M — Reconcile every model pin to its lane (every audit)

**Runs on every audit, not only when a budget cell changed.** A `model:` line used to move only with
a changed cell, and a re-audit offers the recorded value as `(current)`, so a pin no answer reached
survived every run. MEASURED 2026-10-14: this distribution's own code employee ran ~57M tokens in two
weeks on the code pick its lane had left three weeks earlier, and four more projects carried the same
stale pin, one inside a skill-bundled agent no step read.

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-model-lanes" --root "${CLAUDE_PROJECT_DIR:-$PWD}"            # plan: every pin, its lane, its target
"$WF/bin/wf-model-lanes" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute \
  --judge <path> <lane> "<why>"                                           # one --judge per JUDGE row
```

1. **The plan lists every file that pins a model** — `.claude/agents/**`, `.claude/skills/*/agents/*/AGENT.md`,
   and each `.claude/skills/*/SKILL.md` carrying `model:` — and resolves each lane from this project's
   `org-config.md` in the order `org-config.template.md` § Resolution states. An Employee-override row
   is the user's own choice and wins.
2. **Judge each `JUDGE` row from the description it prints**, by Step 2's rules: generative text →
   `creative-text`; graphics or frontend design → `creative-visual`; writing or testing software →
   `code`; coordinating → `analytical-lead`; anything else → `analytical-ic`. A row is `JUDGE` when it
   has no recorded lane or its description changed since the last judgment
   (`.claude/workforce/model-lanes.json` holds each lane beside the description's hash). The judgment
   is the main session's; the script never guesses a lane.
3. **`--execute` records the judgments and rewrites only the `model:` and `effort:` lines that differ**,
   through a symlink and never over it, re-reading each file. Every change prints as
   `path: old → new (lane, why; source)`. A pin outside the pool is corrected like any other. It exits
   1 while a file is unjudged or its lane selects no model: judge the rest and re-run. An `UNRESOLVED`
   lane is never written as "inherit". **A lane still `UNRESOLVED` once every file is judged becomes a
   `DECIDED` row** asking the user which model that lane selects, answered in Step 6b's one prompt
   (`step-6b-discharge.md`). The main session writes that row to `deferred.md` here, at Step 6-M,
   as it does for a Lead's returned question, and Step 6b carries it. The main session applies
   the answer by writing the chosen model into that lane's cell in `org-config.md`, then running
   `wf-model-lanes --execute` (`procedures/model-map.md` § Resolution). Step 6-M then finishes: its exit 1 for that lane is excused by name, and
   no other cause of exit 1 is.
4. **A shipped file is reported `SHIPPED` and never written.** `update` overwrites it, so its pin is held
   to the template's lane pick at release instead, by `wf-model-lanes --shipped-pins`.
5. **A superseded model was already moved before this step** (`audit-setup.md` § Step 0.4, and every
   session start): a lane that recorded one now selects its successor, so the plan resolves pins to
   the successor. A `SUPERSEDED-KEPT` line is a model the user chose again by hand after that move;
   it is the lane's selection like any other and is reconciled to, never away from.

Its `WROTE` lines extend the Lane assignment block of the Execution Summary (`step-6-execute.md`)
to every pinned file. Print its `INV-LANES` and
`INV-SYMLINK` lines in the closing report. Under `--review`: the plan only.
