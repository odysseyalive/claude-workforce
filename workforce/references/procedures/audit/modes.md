# audit — `--quick` and `--review`

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** what the steps it runs read.
- **Writes:** `--quick` fixes mechanical findings only. `--review` writes nothing anywhere.
- **Waits for:** Steps 0 through 0.9, as every run does.
- **Runs beside it:** what the steps it runs dispatch.
- **Asks the user:** `--quick` renders no question (`audit-setup.md` § The question budget).
  `--review` asks what a full run asks at Steps 0 through 0.9, and closes by naming the one command
  that applies what it showed, which is not a question.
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
plainly what would change. `/doctor` reports and then offers "press `f` to have Claude fix reported
issues" — diagnosis and remedy in one surface, with the gesture separate from the diagnosis so consent
stays explicit.

This is the middle setting the command surface was missing. `audit` auto-executes; `--review` writes
nothing at all. Between them belongs *show me, then do it* — and it costs no question, because the
offer comes after the work is displayed rather than before it is done.
