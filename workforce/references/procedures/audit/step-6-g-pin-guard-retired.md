# audit — Step 6-G: remove the retired git pin guard

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** the repository's `core.hooksPath` and the guard directory.
- **Writes:** the hooks copied into the repository's real hooks directory, the restored
  `core.hooksPath`, and the removed guard copy, left unstaged. It never commits.
- **Waits for:** `checksums`. It runs before `verify`.
- **Runs beside it:** Step 1's early dispatches still out.
- **Asks the user:** nothing. Running the audit is the consent.
- **Owes the release gate:** nothing.

---

## Step 6-G — RETIRED, and the retirement is now PERFORMED (the git pre-commit pin guard)

**This step no longer installs anything, and it is no longer a no-op.** It wired a commit-time
pin-and-dependabot guard by registering `core.hooksPath`, and it did that by running `wf-pin-check
--install-hook`. That script was removed on the user's explicit marks in the simplification release
(`changes/1.30.2.md`), and `hooks.md` no longer carries the § The git pre-commit pin guard section this
step and `invariants.md` row 21 (`INV-PINS`) both pointed at. Row 21 is held RETIRED, owed by this step.

**Removing the script stopped new installs and removed the guard from no project that already had
one.** MEASURED 2026-10-10 across one workstation's projects: four repositories still had
`core.hooksPath = .claude/workforce/git-hooks` and a frozen 48 KB copy of the retired script running on
every commit — in one of them rewriting manifests inside gitignored directories and re-adding an npm
entry to `.github/dependabot.yml` each time the user removed it. A retirement nothing performs is a
record of an intention.

**What runs here now is the removal, through the heal this audit already runs** —
`wf-settings-apply --root <project> --heal`, as its own call. It shows the plan first, then runs
`--execute` under the run's own consent: running `/workforce audit` is the consent, and nothing is
asked. It is not a confirmation of Step 6-H. Step 6-H's `--wire-defaults` removes retired hook rows
from the settings file it wires, and only `--heal` runs the git half (`heal_git_hooks`):

```bash
wf-settings-apply --root <project> --heal            # DISPLAY: names what it would unwire
wf-settings-apply --root <project> --heal --execute   # the consent
```

`--heal`'s git half (`heal_git_hooks`) acts only when `core.hooksPath` is EXACTLY
`.claude/workforce/git-hooks`, which is the only value `--install-hook` ever set. A project pointing it
anywhere else — including a `.claude/workforce/maintainers/git-hooks` the project itself owns — is
never touched. Every hook that lived only in the guard directory is copied into the repository's real
hooks directory BEFORE the config is restored, so nothing stops running; the guard copy goes only when
it carries the header the removed `wf-pin-check` wrote, and any other copy goes only when it is
byte-identical to the one already in place. **It never commits.** Report the unstaged deletion to the user: until it is committed,
only this clone is healed.

**Nothing here needs typing in the ordinary case.** The same function runs at SessionStart from
`wf-heal`, so a project heals the first time anybody opens it after the scripts land (the
2026-09-07 directive, "the next use of workforce will heal the situation"). This step is where an audit
confirms it happened and reports what is still unstaged.

**The step is kept at its number rather than renumbered** so that Step 6-H and Step 6a keep the
positions every other file cites, and so a reader who finds the guard described in an older org's
records can see here what happened to it.

*Found 2026-09-09 by `wf-live`, which reads the tree and reports where a live procedure names something
that is not there. The simplification release reported healing 171 dangling references across 31 files
and missed four, of which this was one: an audit step that would have told every host to run a command
that does not exist.*
