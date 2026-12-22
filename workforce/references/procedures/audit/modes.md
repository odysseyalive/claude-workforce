# audit — `--quick` and `--review`

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** what the steps it runs read.
- **Writes:** `--quick` fixes mechanical findings only. `--review` writes nothing in the project:
  its run directory is in the session scratchpad (§ `--review`).
- **Waits for:** Steps 0 through 0.9, as every run does.
- **Runs beside it:** what the steps it runs dispatch.
- **Asks the user:** `--quick` renders no question (`audit-setup.md` § The question budget).
  `--review` asks what a full run asks at Steps 0 through 0.9, except Step 0.05's remedy: it prints
  that as `would hand you:` and asks nothing for it (`audit-setup.md` § Step 0.05, Under
  `--review`). It closes by naming the one command that applies what it showed, which is not a
  question.
- **Owes the release gate:** nothing. Neither mode registers or amends a handbook.

---

## `--quick`

Frontmatter validity, chart-vs-disk drift, budget arithmetic, restated-constant scan. No questions,
no conversions, no panels. Mechanical findings are fixed; anything requiring judgment is reported.

Where these overlap `verify`, **`verify.md` is the definition** — `--quick` runs a subset of it and does
not maintain its own copy of the rules.

## `--review` — report, then offer to apply

`--review` writes nothing. That is the point, and it is also where it ends short: a plan the user agrees
with still leaves them to re-run the whole audit to get it.

**Close a `--review` run by naming the one command that applies exactly what was just shown**, and state
plainly what would change. That command is the same audit invocation without `--review`:
`/workforce audit --review` closes by naming `/workforce audit`, and `/workforce dev audit --review`
closes by naming `/workforce dev audit`. `/doctor` reports and then offers "press `f` to have Claude fix reported
issues" — diagnosis and remedy in one surface, with the gesture separate from the diagnosis so consent
stays explicit.

**Where a `--review` run's records go.** Its run directory is a directory in the session
scratchpad, never `.claude/workforce/work/`, and `.claude/workforce/.current-run` is not written.
`RUN-ORDER.md`, the run record (`wf-audit start --review --run-dir <it>`) and every `.spawn` edge go there. A `--review` run spawns only
Step 0.05's `wf-settings-scout`, Step 0.9's throwaway spawn and Step 2's design panel: Step 1
dispatches nothing, and no author, probe, re-measurement or Lead unit goes out. Step 7 prints the
report and writes no `report.md`, its `EDGES` line names the scratchpad directory, and
`wf-upstream` does not run.

This is the middle setting the command surface was missing. `audit` auto-executes; `--review` writes
nothing at all. Between them belongs *show me, then do it* — and it costs no question, because the
offer comes after the work is displayed rather than before it is done.
