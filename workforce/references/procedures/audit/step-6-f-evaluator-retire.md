# audit — Step 6-F: retire the project's evaluator copies

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** the project's evaluator copies, the installed evaluators, the hook registrations at
  project and user scope, and each live reader of a project-only file.
- **Writes:** the lifted spans in `CATALOG-ANCHOR.md`, the byte copy under
  `.claude/workforce/retired/<skill>-<stamp>/`, the removal of each copy's corpus files, and the
  removal of each dangling `.claude/agents/<name>.md` registration once the install registers that
  name, and, through `wf-settings-apply --unwire-copy`, each project hook row that runs a file of
  a retiring copy the install also ships.
- **Waits for:** Step 6-H, because it refuses to retire a file a hook registration still names. It
  runs before `checksums`.
- **Runs beside it:** Step 1's early dispatches still out.
- **Asks the user:** one `!` command when the classifier refuses the `--unwire-copy` write,
  counted as a hand-back (`audit-setup.md` § Step 0.05, item 2).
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
wf-catalog --root ${CLAUDE_PROJECT_DIR} --migrate
wf-catalog --root ${CLAUDE_PROJECT_DIR} --migrate --execute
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
wf-catalog --root ${CLAUDE_PROJECT_DIR} --migrate --execute
```

`--unwire-copy` removes only a project row that runs a file of the copy which the user install
also ships, the file `wf-catalog` would remove, and records each in `.settings-owned.json`. A row
running a file the install does not ship stays with that file. If the classifier refuses the
write, emit that command as a `!` hand-back in Step 0.05's form. **Duplicated registrations are their own finding** —
`odyssey-alive` carried `chain-image-eval.sh` twice on `PostToolUse` before this step existed, which is
the double activation this migration exists to end rather than to create.

**Report `INV-CATMIG`, then re-run `wf-catalog` and report `INV-CATALOG`** (`references/invariants.md`
rows 43 and 44). The run is not finished
until every kind reads `install`. A kind still reading `project` after this step is a defect in the
step, not a state to report, except one held behind a refused `--unwire-copy` write: that is a
HELD row citing the command, and Step 6b holds it (`procedures/discharge.md` § Classification,
survivor 4).
