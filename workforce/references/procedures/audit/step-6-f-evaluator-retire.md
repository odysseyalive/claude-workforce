# audit — Step 6-F: retire the project's evaluator copies

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** the project's evaluator copies, the installed evaluators, the hook registrations at
  project and user scope, and each live reader of a project-only file.
- **Writes:** the lifted spans in `CATALOG-ANCHOR.md`, the byte copy under
  `.claude/workforce/retired/<skill>-<stamp>/`, the removal of each copy's corpus files, and the
  removal of each dangling `.claude/agents/<name>.md` registration once the install registers that
  name, and, through `wf-settings-apply --unwire-copy`, each hook row, at project or user scope,
  that wf-catalog's refusal names, with each removal recorded in `.settings-owned.json` (the
  project's, or the personal one for a user-scope row).
- **Waits for:** Step 6-H, because it refuses to retire a file a hook registration still names. It
  runs before `checksums`.
- **Runs beside it:** Step 1's early dispatches still out.
- **Asks the user:** one `!` command per distinct refused write when the auto-mode classifier
  refuses an `--unwire-copy` write or `wf-catalog --migrate --execute` itself, counted as a
  hand-back (`audit-setup.md` § Step 0.05, item 2).
- **Owes the release gate:** nothing. It edits no handbook's text.

---

## Step 6-F — Retire the project's evaluator copies

**The four evaluators ship in the install, and the project's old copies go.** (Five until 2026-11-10;
`image-eval` was removed then, so a project's own `image-eval` is not a copy of anything shipped and
this step never touches it.) The user directive of
2026-09-10 (SKILL.md § Directives) states both halves: *"the five evaluations and workforce should be
self-contained in the user during install so that I don't have to run an audit every time there are
changes"*, and *"the audit of a project removes the old ones of the project so that the one in the user
space is the one that's being used ... No exceptions."* This step is the second half.

**It is not optional and it is not offered.** Run it, in this order, and print both lines:

```
wf-catalog --root <absolute path> --migrate
wf-catalog --root <absolute path> --migrate --execute
```

Display first so the run can read what it lists, then execute. There is no threshold to clear: a
project copy of a kind the install carries is the old one, whatever it contains.

**What the retirement does before it removes anything, in this order.** Every `origin: user |
immutable: true` span in the copy is lifted verbatim into its `CATALOG-ANCHOR.md` and **read back**;
the whole removed set is copied byte-for-byte into `.claude/workforce/retired/<skill>-<stamp>/`. Either
failing is BLOCKING for that kind and nothing is removed. Directive one is retention, and retention
means the words reach the component governed by them — the house-rules file outranks the catalog, so a
lifted span is promoted, not moved.

**What survives, and each is make-before-break rather than an exception.** `CATALOG-ANCHOR.md`, the
house rules and supersession register. A bundled `agents/<name>/` the shipped evaluator does not also
ship — a project's own voice-carrying agent has no replacement, and leaving a named capability
reachable by zero paths is the one thing a retirement may never do. A `scripts/` or `hooks/` file the
shipped skill does not ship, for the same reason. Report each as `stays: <reason>` — **a `STAYS` file
is NOT a deferred row and never becomes one** (SKILL.md § Directives, 2026-08-10).

**Registrations are cleaned only when the replacement is on disk.** A `.claude/agents/<name>.md`
symlink into the retired copy is dangling; it is removed when the install registers an agent of that
name, and left with a named remedy when it does not. A dangling registration is worse than an absent
one — the host lists the agent type and the spawn fails at use.

**The hook registrations are a REFUSAL, not a warning.** `wf-catalog` reads project AND user scope and
refuses a retirement that would remove a file a registration names, exiting 1 so the run can tell a
refusal from a clean migration. A registration whose file stays refuses nothing. A project-only file a
live reader cites stays in place, printed with its readers, and a code-eval commit gate is listed as
stamped by the shipped `wf-code-eval --stamp`, or refuses `code` as an ORPHANED GATE when no shipped
stamper is reachable (`evaluators.md` § Migration). That is an ORDERING requirement, not an exception.
Step 6-H wires and heals workforce rows only, and nothing it runs touches a row into a copy. So on a
refusal this step unregisters the rows itself and runs the retirement again:

```
wf-settings-apply --root <absolute path> --unwire-copy <kind> --execute
wf-settings-apply --root <absolute path> --unwire-copy <kind> --scope user --execute   # when the refusal names user-scope rows
wf-catalog --root <absolute path> --migrate --execute
```

`<kind>` is the catalog kind the refusal prints: `code`, `text`, `security` or `ui`.
`--unwire-copy` reads wf-catalog's own kind table and classifier, so it removes exactly the rows
the refusal names and no other: a row running any file the retirement removes, a `references/`
file the install does not ship included, and for `ui` a copy under either `ui-design` or
`design-eval`. A row running a file that stays is not refused and is not touched, and neither is a
row that runs the install's own file. Each removal is recorded in `.settings-owned.json`.

**What makes a kind a HELD row instead of a retirement**, each citing the line the script printed
(`procedures/discharge.md` § Classification, survivor 4):
- a row the classifier fails closed on, one naming the skill directory itself, a `$` or a `..`:
  `--unwire-copy` prints it `HELD` verbatim, leaves it and exits 1, and `wf-catalog` prints it
  `HELD` apart from its remedy line, with or without a trailing slash on the directory;
- any other `--unwire-copy` failure, `NOT UNWIRED` (a settings file that does not parse, or a
  write or re-read that failed) or `REFUSED` (a symlinked or hard-linked file, a personal config
  root): it exits 1, and the row quotes that line;
- a `wf-catalog` refusal other than a hook row: `ORPHANED GATE`, `no-install`, `keep-symlink`, or
  a settings file it cannot parse. `wf-catalog` fails closed on that file, because a row inside it
  may run a file the retirement removes, and `--unwire-copy` reports the same file `NOT UNWIRED`.

A refusal no tool may clear, a fail-closed row or a settings file that does not parse, is survivor
4 HELD. Step 7 prints it with the file's path and the exact row or parse error, the one residue
that is not a command (`step-7-close.md`, Settled here). Every Step 6b pass reruns `wf-catalog
--root <absolute path> --migrate --execute` for each kind held this way, so the row clears once the
user fixes the file (`step-6b-discharge.md`, Settled here).

**If the auto-mode classifier refuses a write**, the `--unwire-copy` write or `wf-catalog --migrate
--execute` itself, emit that command as a `!` hand-back in Step 0.05's form (`audit-setup.md`
§ Step 0.05, item 2). On the user's reply, re-read and re-run `wf-catalog --migrate --execute`. **Duplicated registrations are their own finding** —
`odyssey-alive` carried `chain-image-eval.sh` twice on `PostToolUse` before this step existed, which is
the double activation this migration exists to end rather than to create.

**Report `INV-CATMIG`, then re-run `wf-catalog` and report `INV-CATALOG`** (`references/invariants.md`
rows 43 and 44). The run is not finished
until every kind reads `install`. A kind still reading `project` after this step is a defect in the
step, not a state to report, except a kind held as listed above: that is a HELD row citing its
line or its `!` command, and Step 6b holds it (`procedures/discharge.md` § Classification,
survivor 4).
