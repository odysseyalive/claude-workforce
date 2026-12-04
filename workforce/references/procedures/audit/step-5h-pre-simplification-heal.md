# audit — Step 5h: heal an org built under the pre-simplification shape

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** each handbook's ORG-RECORD `workforce-version:` as Step 1's survey saw it, before Step
  5d item 3 restamped it; the project's settings files and `.settings-owned.json`; the manifest;
  `.claude/agents/`; and `.claude/workforce/work/*`.
- **Writes:** hook registrations and the output-style selection (through `wf-settings-apply`),
  `.settings-owned.json`, fixture registrations removed, handbooks' dangling citations, and
  `workforce-version:`. A run directory to reap is staged at Step 6-S and unlinked at Step 6c, never
  here.
- **Waits for:** Step 5g, and every outstanding unit that writes a file this step writes, until it hands back (`procedures/audit.md` § Who runs what).
- **Runs beside it:** Step 1's early dispatches.
- **Asks the user:** nothing at this step. Run-directory retention is Step 6p's
  (`step-6p-prune.md`). A settings write the classifier refuses
  goes out as one `!` command in Step 0.05's form, counted as a hand-back.
- **Owes the release gate:** each handbook it edits joins Step 5's change set, which closes when
  this step has run (`staging.md` § Phase B). It is probed in Step 5's probe wave, which goes out
  next (`step-5d-doctrine-refresh.md` item 3).

---

## Step 5h — Heal an org built under the pre-simplification shape

**Fires on every `audit` against a project whose ORG-RECORD `workforce-version:` predates the
simplification release.** Absent is not exempt — it is the pre-stamp state and is heal-due by
definition, exactly as Step 5d rules it. The version read is the one the survey saw, before Step
5d item 3 restamps it, because after that restamp every governed handbook reads the installed
release. It runs after Step 5g and before Step 6. Step 5-STAMP covers its handbook edits, and each
handbook it edits is re-probed (the Off-the-Street Release Gate (`SKILL.md`) rule 6), in waves
(`staging.md` § Phase B).

The simplification removed roughly forty shipped files: the speech guards and their reference, four
always-on hooks, the pin guard, handoff, the two budget producers, eight rarely-run commands, the two
personnel hooks, and the five canary fixtures. **A project that installed before that release does not
look broken.** Its handbooks parse, its org chart resolves, its checks pass. What it holds is a
settings file registering hooks whose scripts are gone, an output style pointing at a deleted file, and
agent registrations for fixtures that no longer ship. Nothing already in this procedure would ever
report it, which is the exact condition the user's 2026-09-07 directive names: *"a machine that
installed BEFORE the mechanism existed must be healed by the next use of workforce, even if it needs
ran through an audit again."*

**The installer's prune is not this step and does not cover it.** `install` now removes what the
manifest no longer lists (`install` § prune_scope), but its rule 2 is deliberately narrow: outside the
skill directory it removes only what a previous run of that same installer recorded writing. A
registration inside a settings file is not a file it wrote, and a project that is updated by any other
path — a copied tree, a checkout, a sync — never runs it at all. **Three paths or it does not
propagate** (`references/enforcement.md`): the installer prunes, THIS step heals, and `verify` reports
what neither reached.

1. **Unwire the registrations whose scripts no longer ship.** Read every hook command in the project's
   settings, resolve each to a path, and where the target does not exist on disk, remove that
   registration through `wf-settings-apply` and record it in `.settings-owned.json` as the sidecar
   requires. **Resolve, never match by name** — a dead registration is identified by its target being
   absent, which is a fact about the disk, not by a list of names this file would have to keep in step
   with every future release.
2. **Dedupe registrations that differ only by config-directory spelling.** MEASURED 2026-09-09 on this
   repository: `.claude/settings.local.json` held **15 registrations for 9 scripts**, six of them
   written twice — once against `~/.claude/skills/workforce/bin/` and once against
   `~/.claude-brooke/skills/workforce/bin/`. The harness dedupes on the literal command string, so two
   spellings of one script are two hooks and **both execute**; `wf-standing-request` was observably
   injecting its block twice into every prompt. `_norm_command` (`wf-settings-apply`) already
   normalizes these spellings on the CHECK path, which is why no duplicate was ever WRITTEN — and
   nothing ever pruned a superseded spelling already on disk, so detection sat beside the defect it
   detected. Collapse each normalized-equal group to the spelling whose target exists; where both
   exist, keep the one under the config directory this run is installed to.
3. **Clear an output style whose file is gone.** A selected `outputStyle` naming a file that no longer
   exists is inert, not neutral — it reads as configured behaviour to anyone inspecting the settings,
   and it is what a user who asked for a style to be removed will check first. This step clears the
   PROJECT's selection. The USER-SCOPE one is cleared by the installer's `wf-settings-apply
   --wire-defaults` pass (`hooks.md` § Healing), only when it names a style workforce retired and no
   file for it remains, and recorded in `.settings-owned.json` § `output_style_cleared`.
4. **Unregister shipped fixtures that no longer ship.** The five canaries are registered in
   `.claude/agents/`, so their names and descriptions enter the agent menu of **every session in the
   project** whether or not a measurement is running. Remove a registration whose definition is no
   longer in the manifest. Preserve any agent the census attributes to the user
   (`references/org-chart-format.md`) — an unregistration here is scoped to fixtures this distribution
   shipped and recorded, never to an adopted agent that merely resembles one.
5. **Amend handbooks citing a removed reference.** A `## Sources` entry or a procedure line naming
   `plain-output.md`, `handoff.md`, `delegation-budget.md`, or a deleted procedure is a dangling
   citation, and Step 5d's rule governs the edit: contract sections only, role-specific judgment is
   never rewritten. Where the cited rule survived into another file, repoint. Where it did not, remove
   the citation rather than leaving a reader chasing a path that resolves to nothing.
6. **Stamp.** Set `workforce-version:` to the installed version so the heal does not re-run, and report
   every removal by name in the Execution Summary. **Silent healing is the failure mode this step
   exists to fix** — a user who asked for something removed and is told nothing has no way to
   distinguish a heal that ran from one that did not.

**This step deletes and rewires without asking**, on the same authority as every other write in
`audit`: the user's 2026-08-05 directive, and the verified backup the Atomic-or-Absent gate makes a
precondition of the run. What it may never touch is the org's **records** under
`.claude/workforce/` — the chart, `org-config.md`, `personnel/`, `directives/`, the journal, the
`staging/<name>/SKILL.md.orig` undo — which `update.md` step 5 promises is byte-identical across an
update and which no heal has any reason to enter.

***This sentence used to read `.claude/workforce/**`, whole, and that is why nothing has ever reaped a
run directory.*** Records and scratch live in the same tree and the prohibition swept both in.
`work/<run-id>/` is written by this procedure, per run, and is scratch by construction. MEASURED
2026-09-10 on `apps-odyssey-alive`: **236 run directories, 298 MB, 846 markdown files, the oldest from
August**, with nothing in any procedure authorized to look at them — and they were the source of that
org's only hard `verify` failure, because the sacred-block scan read a finished run's report as live
doctrine. **Report the count and the total size in the Execution Summary, always** — a number nobody
prints is how 236 of these accumulated unnoticed.

**Reaping run directories is Step 6p's** (`step-6p-prune.md`): it curates first, backs up once
outside the project, and deletes on the user's yes through `wf-prune`'s guard. This step only
reports the count and size. The rest of this paragraph is the older route, through the sweep,
for a run directory a record stages by name. Never `rm` here. A run
directory can hold quoted sacred spans — the measured case had them in a report — so a target is staged
through Step 6-S with its **T2 extraction blocking**, exactly as any other removal target, and Step 6c
unlinks it. **Retain the report.** What is stageable is a run directory whose `report.md` has been
copied to the org's own records and which no surviving record still points at; anything a record cites
stays, and a run this audit did not itself finish is never a target. Where that leaves a project with
hundreds of directories and no policy to thin them, say so with the numbers and let the user set the
retention — that is a genuine either/or about their own history, so it is a `DECIDED` row in Step
6b's one prompt (`audit-setup.md` § The question budget), resolved this run by applying the answer,
never parked as an optional refinement.
