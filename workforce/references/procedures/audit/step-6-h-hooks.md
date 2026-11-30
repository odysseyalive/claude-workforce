# audit — Step 6-H: wire the shipped hooks

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** the project's settings files, `wf-settings-apply`'s `DEFAULT_HOOKS`, and the installs
  present.
- **Writes:** hook registrations, the update-command `Bash(...)` rule in
  `.claude/settings.local.json`, the retired rows its `heal` removes, and `.settings-owned.json`.
- **Waits for:** Step 6-E. It runs before Step 6-F.
- **Runs beside it:** Step 1's early dispatches still out.
- **Asks the user:** one `!` command per target whose write the classifier refuses, each counted as a hand-back
  (`audit-setup.md` § The question budget).
- **Owes the release gate:** nothing.
- **Settled here:** "surface the single `!` command at Step 0.05" means Step 0.05's form, used here
  at Step 6-H time: emit the one `! wf-settings-apply …` command, ask the human to run it inline in
  their own shell, re-read to confirm the block cleared, and go on (`audit-setup.md` § Step 0.05,
  item 2). It is never moved to the closing report. The requirement it cites is Step 7's ban on
  multi-step homework (`step-7-close.md`, the second bullet under "TWO SHAPES OF HAND-BACK").
  - **The command** is the refused write itself: `! wf-settings-apply --root <absolute path>
    --wire-defaults --execute`, one per target. A target is one tree's settings file, so each command carries
    that tree's one `--root`. This step emits it unless this exact command was already emitted
    this run, in which case it cites that one. Step 0.05's `--automode` or `--grants` remedy is a
    different write and never stands in for it (`audit-setup.md` § Step 0.05, item 2). How the
    command is handed over, and what a headless run does instead, is `audit-setup.md` § Step 0.05,
    item 2. Only a classifier refusal gets a command. A user's `deny` or `ask` rule skips that tree and is
    reported, as the same section's item 1 states. It is never `--wire-hook
    <name>`, which wires one opt-in hook this step never wires.
  - **If the re-read shows the block still in place,** the step neither retries nor asks again. The
    unwired hook is a `verify` finding (`procedures/verify.md` § Hook wiring), so it becomes a Step
    6b row, HELD and citing the `--wire-defaults` command that would clear it, whichever step
    emitted it. Step 6b never emits it again. How that row is
    held and closed is `step-6b-discharge.md`, Settled here.
  - **The output style.** This step selects none. Under `--review` it prints the hooks it would wire
    and any style an older release selected that its heal would clear.

---

## Step 6-H — Wire the shipped hooks (the heal path)

**This step is what makes a shipped mechanism reach a machine that installed before it existed.** The
installer wires the default set on a fresh install; nothing reached an install that already existed, so
every improvement to the hook set was a fresh-install-only improvement and every org already in the
world stayed exactly where it was. `enforcement.md` § Three paths, or it does not propagate is the rule;
this step is the second row of its table.

*Added 2026-09-07. Step 6-G has read "this sits alongside the settings-hook wiring of the same
run" since it was written, and **no step performed that wiring** — the phrase pointed at a sibling that
did not exist. Step 6 of `audit.md`, as it then stood, named `! wf-settings-apply --wire-hook <name>` only as the ONE
classifier-refused write a run may surface, which is a remedy for a blocked write, not a path a
mechanism arrives by.*

Per target:

```bash
wf-settings-apply --root <tree> --wire-defaults --execute
```

**One call, one producer.** It registers every hook in `DEFAULT_HOOKS`, and it is the same call both
installers make — so the wired set cannot drift between install-time and audit-time, which two separate
lists would guarantee within one release. **It selects no output style.** This sentence said it selected
`Plain Speak` until 2026-09-11, and that style was retired in the simplification release and is pruned
by the installer — so the step named a write the producer had stopped performing. `--unwire-defaults`
still CLEARS a style selected by an older release, which is the half that had to survive.

**The same call allows the update command** for a project that holds its own install: one exact
`Bash(...)` rule for update.md step 4's `--project` cell in `.claude/settings.local.json`, recorded
and reversible like the rest (`update.md` § What the installer does besides fetching). A project
with no `.claude/skills/workforce` gets none.

**The same call removes what a retired release left behind, first.** Before it wires anything it runs
`heal` over the project's settings files: a workforce row whose script the distribution retired, whose
file is missing and whose install is present and whole, is removed and recorded in
`.settings-owned.json` § `hooks_removed`. A live row and a user's own row are never touched. Every
session start runs the same function (`hooks.md` § Healing), so on most trees this finds nothing.

**Project scope never receives a path under a personal config root.** The project file is shared by
every account and machine that opens the tree, so it gets the project install's
`${CLAUDE_PROJECT_DIR}` path, or, when the only install is personal and user scope does not already carry
the hook, the per-session form `${CLAUDE_CONFIG_DIR:-$HOME/.claude}/…`, which each session's shell
resolves to its own install.

**Every write is idempotent and reversible.** A hook already registered is a reported NOOP. Each write records itself in `.claude/workforce/.settings-owned.json`,
so `disband` and `/workforce hooks --remove` reverse exactly these and nothing else.

**`OPT_IN_HOOKS` is never wired here.** It has been empty since the simplification release removed
`wf-loop-guard`; a hook named in it reaches a settings file only when a human types `--wire-hook <name>`. A heal step that quietly widened the set
would be a decision the user never made, arriving through a command they ran for a different reason.

**The classifier may refuse this write, and that is the one legitimate hand-back.** When it does, surface
the single `!` command in Step 0.05's form (`audit-setup.md` § Step 0.05, item 2) exactly as Step 7 requires
(`step-7-close.md`, the second bullet under TWO SHAPES OF HAND-BACK), and never as a closing to-do list.
`INV-BUDGET` counts it as a hand-back (`audit-setup.md` § The question budget).

**Under `--review`: print what would be wired and any older release's output style the heal would
clear, and write nothing.**
