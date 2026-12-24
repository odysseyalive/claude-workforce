# update — pull the latest release

Low risk; executes immediately.

```
/workforce update              the ACTIVE copy (default)
/workforce update --user       the personal install at ~/.claude/skills/workforce
/workforce update --project    this project's vendored copy at .claude/skills/workforce
/workforce update --all        every copy present on this machine, reported separately
```

Detects which copies are installed, then re-runs the **published installer** for the chosen scope,
replacing that skill directory. It is not a second implementation of the install — it is the install.

**What it installs is the latest published release, not `main`.** The step 4 command fetches the
installer from `main`, and that installer looks up the newest GitHub release, downloads every file
of that one `vX.Y.Z` tag before writing anything, and runs the tag's own installer. With no release
published yet it installs `main` and says so in one line. A failed lookup (no network, GitHub's hourly
limit) or a failed download stops with the install untouched; re-run later.

## Why the scope must be choosable

**The default is the active copy — but "active" is not always the one you want to update.**

Skills resolve enterprise > personal > project, so a personal install **shadows** a vendored one. With
both present, the active copy is always the personal one. Without an explicit flag there would be no
way to update a vendored copy at all: the command would keep refreshing the copy that was already
winning and silently leave the repo's copy stale, version after version.

`--all` exists for the common case of a personal install plus one or more vendored repos. It reports
each path and version separately — never a single aggregate "updated", which would hide a copy that
failed.

**Resolution rules:**

| Invocation | Target | If absent |
|---|---|---|
| (none) | whichever copy is active, by path | nothing installed → report and stop |
| `--user` | `~/.claude/skills/workforce` | not installed personally → offer the install command, do not silently create it |
| `--project` | `${CLAUDE_PROJECT_DIR}/.claude/skills/workforce` | no project install here → point at `install --project`, do not silently create it |
| `--all` | every copy found | none found → report and stop |

**`update` never creates an install that was not already there.** Creating one is `install` or
`vendor`; conflating them would let a typo'd flag quietly add a second copy and change which one wins.

## `update --project` vs `vendor`

Different operations, easily confused:

| | `vendor` | `update --project` |
|---|---|---|
| Source | the **active** skill on this machine | the **latest release**, fetched |
| Network | none | yes |
| Use when | you want this repo to carry what you are running now | you want this repo to carry the newest release |

`vendor` pins a snapshot; `update --project` advances it.

---

## Why this is safe to run often

**Update is a clean full replacement, not a merge.** Nothing a user edits lives inside the skill
directory — config, org chart, personnel records, evals, journal, and any local platform measurement
are all project state under `.claude/workforce/` (`references/scopes.md`).

So there is no clobber risk to weigh against staying current. That is the point: **an update path
people hesitate to run does not mitigate anything**, and a fast-moving harness is exactly the
situation where hesitation costs.

At personal scope, one update reaches every project on the machine.

## Procedure

**Step 1 is a census, not a guess.** Nothing is chosen — and nothing is written — until both
locations have been looked at.

1. **Census both install locations before deciding anything.** Two `test -d` checks, in this order:

   | | Path | Scope |
   |---|---|---|
   | project install | `${CLAUDE_PROJECT_DIR}/.claude/skills/workforce` | `--project` |
   | personal install | `~/.claude/skills/workforce` | `--user` |

   Read each one's version from **`<copy>/references/version.md`**, the line `WORKFORCE-VERSION: x.y.z`
   (`grep -m1 '^WORKFORCE-VERSION:' <copy>/references/version.md`). No file named `WORKFORCE-VERSION`
   exists at an install root, so a copy with no readable line there is reported `version: unknown`,
   never guessed; the `version:` in its `SKILL.md` frontmatter is a mirror of that line, not a second
   source. This is the file both installers read for their downgrade guard and their
   `Installed workforce <version>` line. **Report every copy found, and which is active**, before
   writing anything. Skills resolve enterprise > personal > project, so with both present the personal
   one wins; an update to the shadowed copy changes nothing observable until the shadowing copy is
   removed — say so rather than letting the user conclude the update failed.

2. **Resolve the target from the census**, not from an assumption — by § Why the scope must be
   choosable § Resolution rules above, which is the one place those rules are stated. In short: a flag
   picks its scope, no flag picks the active copy, and **a scope the census found empty is never
   created** — that is `install` or `vendor`, and the two must not be conflated.

   With **neither** copy present there is nothing to update: stop, say so, and print the install
   commands from step 4 rather than silently running one.

   **Report the path being replaced, every time.** A copy updated at a path the user did not expect is
   indistinguishable from no update at all.

3. **The installer refuses a version downgrade** unless `--force` — and that guard now lives in the
   shared installer itself (`install` / `install.ps1`), not in this procedure. Relocating it there is
   what makes it real for a **bare full install** too, not only for `/workforce update`: the installer
   compares the incoming release against the copy already at each location it is about to overwrite and
   refuses to replace a newer one with an older one, naming both versions. **You do not perform this
   check by hand** — running the installer in step 4 performs it. Pass `--force` (bash) / `-Force` or
   `$env:WORKFORCE_FORCE` (PowerShell) only to deliberately install an older release over a newer one.
   A first-time install at a location has nothing to compare, so the guard is a no-op there.

4. **Run the published installer with the scope FORCED — verbatim.** Do not fetch the manifest and
   loop over it by hand; see § One fetch implementation below. Pick the cell:

   | | Linux / macOS | Windows PowerShell |
   |---|---|---|
   | **personal** | `bash -c "$(curl -fsSL https://raw.githubusercontent.com/odysseyalive/claude-workforce/main/install)" -- --user` | `$env:WORKFORCE_SCOPE='user'; irm https://raw.githubusercontent.com/odysseyalive/claude-workforce/main/install.ps1 \| iex` |
   | **project** | `bash -c "$(curl -fsSL https://raw.githubusercontent.com/odysseyalive/claude-workforce/main/install)" -- --project` | `$env:WORKFORCE_SCOPE='project'; irm https://raw.githubusercontent.com/odysseyalive/claude-workforce/main/install.ps1 \| iex` |

   **The scope is forced here even though the bare command would detect it.** The bare command — what
   the README publishes — censuses both locations and updates *everything* it finds, which is the
   right behavior for a person typing one line and the wrong behavior here: steps 1 and 2 already
   resolved ONE target, and step 2's promise is to report the path being replaced. An invocation that
   may also update a second copy makes that report false. Forcing the flag makes the command do
   exactly what the census decided, no more.

   A `--project` run resolves `.claude/skills` **relative to the working directory**, so it must run
   from the project root. Run it from anywhere else and it installs a third copy somewhere new, which
   is the failure step 1 exists to prevent.

   **Run the cell as one Bash call, byte for byte, with nothing before or after it.** The installer
   pre-allows each Linux / macOS cell as an exact `Bash(...)` rule for its own scope
   (`wf-settings-apply` `INSTALLER_RULES`, § What the installer does besides fetching), so the call
   runs without a prompt. An exact rule stops matching at the first differing byte: a `cd <root> &&`
   prefix, a `2>&1`, a pipe or a reworded URL turns it back into a denied call. If the shell is not
   at the project root, `cd` there in a call of its own first. **Hand the command back for the user
   to run with `!` only when this call was actually denied**, which is expected once on a machine
   whose install predates the rule (that update is the one that writes it) and on Windows, where
   the PowerShell cell has no rule; say which.

5. **Confirm no project state was touched.** `.claude/workforce/**` must be byte-identical before and
   after. If it is not, that is a bug in the manifest or the installer, not an acceptable outcome.

6. **Report what changed** — the version before and after, the path, the file count — and stop. The
   installer itself now echoes `Installed workforce <version> at <path> (<scope>)` per scope it
   touched, so the "after" version is the number it printed on its way out; the "before" is the
   version the step-1 census read from that path's `references/version.md`.
7. **Say what those two numbers MEAN**, by running the shipped query against them:

   ```
   wf-changes --from <before> --to <after> --rows
   ```

   **Two numbers are not a report.** `1.28.0 -> 1.30.3` tells a reader that something moved and
   nothing about what, so the only honest next move available to them was to run `verify` and find
   out — a second command to answer a question this one already had the data for. The query prints
   one row per release in the range with its date, the components it touched, and whether an
   existing org must be healed for it. It reads a 4.7 KB index, not the whole 160 KB record.

   `--rows` is deliberate: the per-release bodies exist for a reader who wants them, and printing
   five of them unasked is the wholesale read this record was structured to avoid. Name the command
   that shows one — `wf-changes --from <before>` without `--rows` — rather than pasting the text.
   An install carries the bodies of `Org: yes` releases only (and the few a shipped file cites); for
   any other release that command prints where the full text lives in the repository.

   **Then close with this project's own answer, by running:**

   ```
   wf-due --root <project root>
   ```

   and putting its first line in the report as written. **The release rows say what changed; they do
   not say whether this project needs an audit.** A `yes` row is the same for every project, so it
   cannot tell an org that already carries the change from one that does not, or a region the next
   session start refreshes by itself from a handbook that waits for audit, or a Lead template change
   from an org with no Lead. `wf-due` measures that here — each template passage each handbook
   carries, from its `passages:` line or its text, the release records for what lies outside the
   handbooks, and each Core skill's state — and prints one of three verdicts. Each is the closing line; do not soften or second-guess it:

   | `wf-due` prints | Say |
   |---|---|
   | `NO AUDIT NEEDED` (exit 0) | the update is complete for this project. Nothing else to run |
   | `AUDIT NEEDED` (exit 2) | the update reached the install, and this project also needs `/workforce audit` — name each reason it listed, in its words. With a `FAST PATH` line, add that the audit rewrites only those passages (`audit.md` § The fast path) |
   | `COULD NOT TELL` (exit 1) | what it could not read, from its own lines |

   It already answers the workforce repository itself (never audited) and a project with no org
   (nothing to heal), so neither needs a rule here.

   *Changed 1.79.1. This step used to decide from the `yes` rows and `.claude/agents/` alone. The
   user, 2026-10-16: "when the workforce update is done, it requests the user to audit their project
   again. I thought on the last several updates you mentioned that there was no need for an audit."
   Both were true, because the answer was never measured per project — and four `yes` rows,
   1.78.0 among them, flagged on nothing but a maintainer comment no org copies (`bin/gen-changes`
   § `comment_only_change`).*

   **An absent index is reported, never worked around.** An install predating the change record has
   no `changes/index.md`; say that the range could not be shown and why, rather than printing two
   bare numbers as though that were the intended output.

### What the installer does besides fetching

Running the real installer means its **settings pass runs too**: it writes
`CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH` and adds the org's tools to `permissions.allow`, at
`~/.claude/settings.json` for a personal install and `.claude/settings.local.json` for a project one.

**It also allows the next update's command.** Its `--wire-defaults` call adds one exact rule to
`permissions.allow`, the step 4 cell for the scope it installed and no other: `Bash(<the personal
cell>)` in `~/.claude/settings.json` (under `$CLAUDE_CONFIG_DIR` when set), `Bash(<the project
cell>)` in the project's `.claude/settings.local.json`, never its shared `settings.json`. Default
permission mode denies the command without it (`platform.md` fact 29). No prefix or wildcard rule
is written, so nothing but this exact command from this exact URL is allowed. The rule is recorded
in that scope's `.settings-owned.json` § `permissions_allow_added`, and `wf-settings-apply
--unwire-defaults` removes it. A rule already present, or one the user put in `permissions.deny` or
`permissions.ask`, is left alone. `--no-wire` skips it; on Windows it is skipped and says so.

**It turns off idle compaction, once per personal settings file.** Both installers run
`wf-settings-apply --execute --idle-compaction`, which adds the top-level `"idleCompaction": false`
to `settings.json` under the config root they installed for (`$CLAUDE_CONFIG_DIR` when set), so
Claude Code stops compacting a conversation while the session sits idle. Auto-compact
(`autoCompactEnabled`, `autoCompactWindow`) and `precomputeCompactionEnabled` are not touched. It runs
on a `--project` install too and writes the same personal file, as the auto-mode grant does; no
project settings file is written. A value already there, `true` or `false`, is kept. Either way the
file is recorded in the config root's `.settings-owned.json` § `idle_compaction` and never touched
again, so a key removed afterwards stays removed through every later update. A file that is not a
JSON object, is a symlink, has a second hard link, or whose record cannot be written is left
untouched with one line saying why, and the install still succeeds. The run that writes it prints:

```
Idle compaction: turned off in <config root>/settings.json ("idleCompaction": false), so a conversation is no longer compacted while the session sits idle. To turn it back on, set "idleCompaction": true there or use /config.
```

`--no-idle-compaction` (or `WORKFORCE_NO_IDLE_COMPACTION`, the only form on Windows) skips it.
`disband` leaves it, as it leaves the auto-mode grant (`disband.md` § What disband never does).

**This is a feature of updating this way, not a side effect to suppress.** The delegation contract is
part of the release; a release that changes it would otherwise land as a skill that expects a setting
nobody wrote. The pass is idempotent and additive — it reports `already set` rather than rewriting.

**A `--project` update has no `CLAUDE.md` precondition.** The installer never tests for that file: the
2026-08-05 directive evacuates and deletes it, and `wf-claude-md` treats its absence as the goal
state, so a precondition on it would lock every evacuated project out of updating its own copy. When
neither `.claude/settings.local.json` nor `.claude/settings.json` exists the installer creates
`.claude/settings.local.json` holding `{}` and says so; an existing one is never overwritten. What
makes the working directory the project is step 4's rule — run it from the root that holds the
`.claude/skills/workforce` the census found — and nothing a workforce run deletes.
*Corrected 2026-09-16: this paragraph said the install refuses without a root `CLAUDE.md` and stops
with a bootstrap prompt. Both installers dropped that check with the evacuation directive; the prose
outlived it by six weeks.*

### The generic agents come with it

**Six `workforce-*` agents are registered in the scope's `agents/` directory:** one per lane, plus the
read-only advisor (`org-config.template.md` § Shipped agents). An agent of the same name that this
installer did not write is kept as it is. One you deleted stays deleted: `update` prints
`Leaving out workforce-<name>` and how to take it back.

### The four evaluators come with it, and so do `blueprint`, `shared-artifact`, `records-code-map`, `timezone`, `notebooklm-prep`, `working-files`, `handoff`, `reconcile-memory`, `build-as-you-go`, `app-demo` and `decompile`

**`update` installs sixteen skills, not one.** `text-eval`, `code-evaluator`, `security-evaluator`
and `ui-design` ship as SIBLINGS of `skills/workforce/` — each complete, carrying the
corpus it grades against and the agents it runs — and the same rows register those agents where the
host reads them. That is the whole of the 2026-09-10 directive: *"All I have to do is update
workforce."* Nothing about an evaluator reaches a project through an audit any more, so **a catalog
change propagates by `update` alone**.

**`blueprint` rides the same rows and is not an evaluator.** It authors an implementation plan as a
file rather than grading one against a catalog, so it ships no corpus, carries no drift anchor, and is
registered in neither `wf-catalog` nor `wf-conform` (`manifest.txt` § blueprint). It is listed here
because the install count is what a reader checks against, and a skill missing from that count reads
as a failed install.

**`shared-artifact` rides them too, and is the one sibling with a hook.** It carries the house style
for any artifact published as a shareable link, and `wf-artifact-style` (`PreToolUse` on `Artifact`
and on the Claude Docs `batch` tool that creates a doc) is what applies it without anyone typing a command. The skill ships a `references/` directory and is
still not a catalog: `house-style.md` is a recipe, not a graded corpus, so it is registered in neither
`wf-catalog` nor `wf-conform` (`manifest.txt` § shared-artifact). The hook arrives by the same
`--wire-defaults` producer every other shipped hook uses, so an install made before 2026-10-02 picks
it up on the next `update` or `audit` with nothing to run by hand. An install wired before 2026-10-15
holds it on `Artifact` alone; the same pass moves that row to the shipped matcher in whichever
settings file holds it, user scope included (`hooks.md` § Healing, `PRIOR_MATCHERS`).

**`records-code-map` and `timezone` ride them too.** `records-code-map` fronts the generated code map
(`manifest.txt` § records-code-map). `timezone` is `/timezone`: it sets `env.TZ` in the user's own
settings so Claude Code shows its times in the user's zone, and it ships the first `exec-sibling`
script, `wf-timezone`, which `audit` Step 0.2 calls for its time zone question
(`manifest.txt` § timezone). Neither is an evaluator or a catalog.

**`notebooklm-prep` rides them too.** It formats material for NotebookLM as three copy boxes in a
fixed order: source text, checked reference links, and the Audio Overview prompt. Its `description`
is its trigger; no hook loads it. Its `references/copy-boxes.html` is a fragment pasted into a
`shared-artifact` page, not a page of its own (`manifest.txt` § notebooklm-prep). It is not an
evaluator or a catalog.

**`working-files` rides them too.** It decides where a working file goes: a throwaway one to the
session scratchpad, one a restart must not lose to `.claude/workforce/jobs/<job-id>/` with a JOB.md
to resume from, and the job folder is deleted when the job is done. Its `description` is its
trigger. The noticing half is `wf-heal` at `SessionStart`, which lists the folders other sessions
left for the model to offer the user resume or delete, and deletes nothing (`manifest.txt`
§ working-files). It is not an evaluator or a catalog.

**`handoff` rides them too.** Asked for a handoff in any wording, a session writes one JOB.md in a
fixed shape: the goal, the commits, what is uncommitted and whether on purpose, what is running and
whether it is safe to lose, the open items, the decisions waiting on the user and the exact next step.
Asked to pick up, a later session checks each claim against the tree, says what changed, marks it
consumed and continues. A handoff is a `working-files` job folder, `jobs/handoff-<stamp>/`, so it
needs no second mechanism; `wf-heal` names the newest unconsumed one at `SessionStart` on one line
(`manifest.txt` § handoff). It is not an evaluator or a catalog.

**`reconcile-memory` rides them too.** It finds every rule kept in Claude Code memory for a project,
in every account on the machine, and applies each one in the project's own files so every account
follows it: display first, writes on the user's yes, with a backup. `/workforce audit` Step 6-K, the
`MEMORY RULES` session-start note and the user all call it (`manifest.txt` § reconcile-memory). It is
not an evaluator or a catalog.

**`build-as-you-go` rides them too.** It is a playbook for one shareable page built in a live
dialogue: one change per turn on the same link, the order the page grows in, a read-only research
brief, the privacy rules and the checks before each publish. The page's style stays
`shared-artifact`'s. It ships no script; its browser check is a snippet in the skill
(`manifest.txt` § build-as-you-go). It is not an evaluator or a catalog.

**`app-demo` rides them too.** It is the style for a clickable demo of a program: an app shell
with a home screen, navigation, sample data and working states, on `shared-artifact`'s tokens and
held to the same floor. `wf-artifact-style` names it on a quickstart for a demo and on the publish
of a page carrying its `wf-playbook` marker (`manifest.txt` § app-demo). It is not an evaluator or
a catalog.

**`decompile` rides them too.** It reverse engineers a program from its executable in phases
that each end on a check: identify, map, index, skip the runtime library, read in parallel work
packages, and port only after the reference is complete. Its identify script, `wf-decompile-id`,
reads the stock `fingerprints.md` and a machine ledger at
`${XDG_DATA_HOME:-$HOME/.local/share}/claude-workforce/decompile/ledger.md` that each finished
project appends to. The ledger lives outside every install root, so an update never writes,
prunes or records it (`manifest.txt` § decompile). It is not an evaluator or a catalog.

**A skill this installer did not write is never overwritten.** Ownership is decided once per skill,
on its `SKILL.md`, against `.installed-external` as that record stood BEFORE the run — a project's
own hand-authored `text-eval` carries the user's words and resolves to the identical path at project
scope. When a skill is kept, the run says so by name and the prune leaves its recorded files alone.

*Measured 2026-09-10, and it is why the snapshot matters: with the guard reading the live record while
the tree moved under it, each evaluator installed its `SKILL.md`, then read that just-written file as
proof the skill was the project's own and skipped every remaining row. One file per evaluator, no
corpus, no agents — under `Verified: 195/195 files present`.*

**Retiring the old project copies is `audit`'s half, not this one** (`procedures/audit/step-6-f-evaluator-retire.md` § Step 6-F). `update`
syncs and stops; it never walks a project.

### One fetch implementation

**`update` does not carry its own copy of the download loop.** Earlier this step read "re-fetch every
manifest file for that scope," which is an instruction to *reimplement the installer* — a second
implementation of a thing that already exists, drifting from the first the moment either changes. The
manifest exists so that both installers share one fetch loop (`manifest.txt` § header); adding a third
in prose would defeat the reason it exists.

So the four commands above are the same four the README publishes, and updating is **exactly** one of
them — the one the census picked. Anything the installer learns to do, `update` gets for free.

**These commands are a sanctioned restatement of the README's install block, and `bin/check` compared
the two until it was retired on 2026-10-14; nothing asserts it now.** A restated constant that nothing compares is the drift this project fails a run over.

## Update syncs; it does not audit

**`update` never inspects the project's org.** It replaces the skill directory and reports the
replacement. It does not read a handbook, walk the chart, reconcile a checksum, or evaluate
conformance. Those belong to `verify` (detection) and `audit` (treatment), and the division is stated
once in `verify.md` § Detection vs treatment. **`wf-due` in step 7 is not an exception**: it reads each
handbook once to compare its template passages, one record line per `Org: yes` release, and the
three Core skills. MEASURED 2026-12-01: 0.2 s for a business-site project's 22 handbooks and 0.3 s for
a film-studio project's 32 (2.3 MB). It answers only whether an audit is due — never whether a handbook conforms.

The reason is cost, and the cost is not incidental. A conformance sweep scales with the size of the
**org**, not the size of the release, so bolting one onto `update` makes staying current expensive in
proportion to how much you have staffed — punishing exactly the projects that most need the newest
spec. An earlier version of this procedure ran `verify` as step 6 and paid that on every update.

It also contradicted the section above: **an update path people hesitate to run does not mitigate
anything.** A command that is cheap to run gets run.

So close with `wf-due`'s answer rather than performing the audit:

> Updated `<old>` → `<new>` at `<path>`. `<N>` release(s) in between (`wf-changes --from <old>`).
> `<wf-due's verdict line, and its reasons when it says AUDIT NEEDED>`

**Do not run `verify` for them, and do not run a "quick subset" of it.** A subset is a second copy of
the rules, which is the drift `verify.md` § Detection vs treatment exists to prevent.

## The new copy may not be loaded yet

**A freshly installed skill is not *immediately* discoverable** (`platform.md` fact 3). It registers
later in the same session — no restart strictly required — but the interval and trigger are undetermined.

So the bytes on disk are the new release, but the copy answering commands in this session may still be
the old one. Report that as unknown rather than claiming either outcome:

> Updated to `<version>` at `<path>`. Whether this session has loaded it is unconfirmed — a freshly
> installed skill registers on a delay. Restart Claude Code to be certain you are running it.

This is also why a `verify` run bolted onto the end of `update` was worth less than it cost: it would
have been performed by whichever copy was loaded, which is the one thing the update cannot establish.
A `verify` the user runs later — especially after a restart — is unambiguous about which spec it applied.

Claiming the update validated the new release would be the "reads as success" failure. Claiming a
restart is *required* would be equally wrong — an earlier draft of this section said exactly that,
before the behavior was measured properly.

## What the follow-up `verify` is looking for

Three things a release can change under a project. **`update` reports none of them** — this section
says what you get by running `verify` afterward, so that "run `/workforce verify`" is a recommendation
with a reason attached rather than a reflex.

**Platform freshness.** A release may carry re-measured facts. `verify` compares `platform.md` § Header (`MEASURED-ON`) against the running harness and reports which measurement level is in force — the
shipped baseline, or a project-local `platform-local.md` that survives updates by design.

**Gate changes.** A release that changes an enforcement gate may make a previously-conforming handbook
non-conforming. `verify` reports it; `audit` fixes it. **The update itself never edits a handbook** —
it replaces the spec, not the artifacts.

**Model statics.** Shipped model IDs go stale between releases and there is no discovery ladder. If
the statics no longer name the model you want, `model-map` accepts any ID typed by hand.

## Versions

`WORKFORCE-VERSION` (`references/version.md`) tracks the product. `MEASURED-ON` (`platform.md`) tracks
the harness the facts were measured against. **They move independently** — a release can ship without
re-measuring, and a user can re-measure without a release. `verify` reports both separately rather
than folding them together.
