# audit — Step 6p: curate, then prune the run scratch

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session. Curation readers are plain subagents it dispatches, one per
  source kind (§ P3), each writing `<run-dir>/prune-<kind>/OUTPUT.md`.
- **Reads:** `wf-prune --root <root> --json`, which reads `.claude/workforce/{work,jobs,issues,evals}`,
  stamp and queue folders under `.claude/`, root-level `HANDOFF*.md`, the git index, and the
  project's text files; `wf-context` per spawn.
- **Writes:** on the user's yes only: one backup outside the project, outcome lines in
  `.claude/workforce/outcomes.md`, the deletions under `.claude/workforce/{work,jobs}`, each
  curated text in its home, and, on a separate yes, `.claude/workforce/work/.gitignore` with the
  index untracked.
- **Waits for:** Step 6c, the sweep. By then Step 5f and Step 6b have written every eval set this
  run seeds, so every eval-cited capture is already cited.
- **Runs beside it:** its curation readers.
- **Asks the user:** one call with up to three objects (`audit-setup.md` § The question budget):
  delete, untrack, rewrite history. Headless, `--review` and `--quick` ask nothing and write
  nothing: the step runs display-only and prints the plan. A run the user does not answer is
  display-only too.
- **Owes the release gate:** a curated rule written into a handbook is an amendment through
  `procedures/amend.md`, probed like any other. A principles rewrite is restamped with `wf-stamp
  --directives --execute --restamp --file .claude/skills/operating-principles/SKILL.md --authority
  <run-dir>` (`procedures/principles.md` § Entry shape).

---

## Step 6p — Curate, then prune

`procedures/org.md` § Retention states the rule: a closed run keeps its one outcome line and the
small records other scripts re-read, and its megabytes go. What a record keeps is
`references/principles.md` § What a Record Keeps: what does the next job
(#keep-what-does-the-next-job), in one home per entity (#one-home-per-entity), trimmed by form
(#trim-by-form). *Measured 2026-12-04 on one project: 878 run folders, 14,504 files, 2.0 GB under
`work/`, 11,176 of them tracked by git, and reads of those folders returned 321 MB of the 940 MB of
tool results in its sessions.*

### P1 — Inventory, the whole set

```bash
"$WF/bin/wf-prune" --root "$ROOT" --current-run <run-id> --plan-out <run-dir>/prune/plan.json
"$WF/bin/wf-prune" --root "$ROOT" --current-run <run-id> --json > <run-dir>/prune/findings.json
"$WF/bin/wf-context" --root "$ROOT"
```

The first prints the inventory, the plan table and the findings by pattern. It never deletes. It
walks every file of every class, never a sample. Print its INVENTORY and PLAN blocks in the
Execution Summary as they are.

### P2 — Classify

`wf-prune` decides it and its docstring names every reason. **KEEP:** eval-cited captures (a
citation that resolves to nothing keeps its whole run), open jobs and the runs their JOB.md names,
anything held by a live session (the handoff skill's held test), this run, runs an unfinished
queue entry names, `*.spawn` edges and `probe-verdicts.*`, `staging/` undo trees, reports of an
employee that owns records and has no eval set yet (Step 5f counts them), and the newest final
report of each closed run until a later prune finds its outcome line. **DROP:** everything else in
a closed run or closed job, loose files at `work/`'s top level, and `from-*` folders nested below
depth 1. **PROPOSE:** finished stamp and queue files, and root-level handoffs. These lie outside
the delete root, so the tool or the user that owns them removes them. Each closed run's outcome
line is built from its report's verdict line or first heading, never from a transcript, in the
format `- YYYY-MM-DD <job-id>: <what changed>, <where> (<decision pointer>)`.

### P3 — Curate before anything is deleted

**Nothing of value is lost, and nothing is filed twice.** The script enumerates and tags. Deciding
what is still worth keeping is judgement, and readers make it. Dispatch one plain subagent per
source kind present in `findings.json`. Each reads only its findings' paths and writes
`<run-dir>/prune-<kind>/OUTPUT.md`. For each item it lists the text to keep, its destination, a
check that the destination does not already hold that text, and the path that will be dropped.
The main session reads every proposal. A proposal reaches its destination only on the user's yes
in P5.

| Pattern | Detect signal (`wf-prune`) | Curate: extract | Destination | Dropped |
|---|---|---|---|---|
| B1 copy multiplication | same bytes or the same prose quote in a copy folder and elsewhere: counted per copy folder (a run, a job, a `.claude/workforce/staging/` tree, a backup, before or scratch folder); a finding only for a `drop` or `propose` folder holding items no live file holds (`copy_only`), and every other folder a count: `b1_kept` per keep reason, `b1_live_copied` for drop and propose folders whose every item is live; a fixture copy and managed regions are never counted | the items only copies hold, before their folder goes | the home the reader names for each; every other item already has its live copy | the copies, once their job is closed |
| B2 self-history in records | bracketed `[edited …]`, `[rehomed …]`, `… was …` markers; a field repeating its own sentence | the current value | the same field, rewritten in place | the old values; git holds them |
| B3 rule buried in its backstory | a section with 3+ dated quotes or 2+ superseded-history words; for principles, an entry over 600 characters, with no `Source:`, carrying narrative or superseded text, or quoting what another file quotes (`procedures/principles.md` § Entry shape); prose quotes (6+ words, no path, code or file name) that 2+ live files hold, one finding per home file, rule files first, and only where that home is prose; managed regions (`ORG-RECORD`, `WF-* START`..`END`, the shipped principles) and the issue ledger's `index.json` are never read | the live rule, as one instruction with a one-line why and a pointer | its principle or handbook section, rewritten in place (`references/principles.md` #trim-by-form) | dated back-and-forth, superseded versions, case names inside a general rule |
| B4 conversation logged as record | 20+ timestamped or speaker turns with few decision words; 32 KB+ of stored prompts in a JSON ledger | per closed item, one outcome line; any lasting rule or item data | `outcomes.md`; the rule's or item's home (B3, B5) | the transcript |
| B5 entity data scattered | an item's name found in 5+ files outside its home record (a heuristic: candidates only) | any fact the home record lacks | the item's home record (#one-home-per-entity) | the outside copies, replaced by the item's id |
| B6 closed jobs never closed | closed run or job folders with DROP bytes; files under `work/` tracked by git | the outcome line; a reusable procedure; an asset a library lacks | `outcomes.md`; its skill or script; its library | the rest of the folder |
| B7 handoff nesting | `from-*` inside `from-*`; a handoff kept as a root-level file | the still-open items | the newest handoff's `## Open items` | the nested trees and the root file |
| B8 preload growth | `wf-context` over a ceiling (handbook 40 KB, preloaded principles 15 KB, overridable in `org-config.md`); quotes 25%+ of a handbook | the working procedure, kept whole | the handbook, trimmed by B3; reference and case history to a file read on demand | narrative and case history in the preload |

### P4 — Budget

`wf-context` prints `OVER BUDGET` per spawn against the named ceilings, and `wf-prune` carries each
breach as a B8 finding. **What to trim is decided by form, never by how often a rule fires.** Remove narrative, dated
back-and-forth, superseded versions still described, and case names and quotes that other files
already hold. Never remove working procedure, and never remove a true rule because it rarely fires.
**Over budget is a finding with a trimmed draft, never an automatic cut.** The B8 reader writes the
draft, names the sections it moves out, and says where each one goes.

### P5 — Show, back up once, delete on the yes

Show the producer one table: the bytes and files reclaimable, what survives and why (the PLAN block),
and each curated text **beside the path it comes from**. Then ask, in one `AskUserQuestion` call
whose question text carries the numbers:

1. **Delete** — "Back up and delete <units> entries, <files> files, <MB> under work/ and jobs/;
   <keep> files stay. Curated texts are filed first." Options: delete with backup · don't delete.
2. **Untrack** — only where git tracks files under `work/`: "Stop tracking <n> files under
   .claude/workforce/work/ (<k> eval-cited captures stay tracked)." Options: untrack · keep
   tracked.
3. **History rewrite** — only with object 2: "Also remove them from git history? This rewrites
   every commit hash; the command is printed, never run." Options: no (default) · print the command.

On **delete**: file each curated text in its home (a handbook through `procedures/amend.md`), then:

```bash
"$WF/bin/wf-prune" --root "$ROOT" --current-run <run-id> --execute --plan <run-dir>/prune/plan.json
```

It classifies again and deletes only units that are in the plan the user saw and are still DROP. It
writes one verified backup outside the project first (`~/.claude-backups/prune/`, the
`procedures/backup.md` temp-verify-rename mechanism) and deletes nothing if the backup fails. It
appends the outcome lines, then deletes behind its guard: only under `.claude/workforce/{work,jobs}`,
never a link, never a path with a link on it, never an odd name. It prints the before-and-after
table and names every leftover with its reason.

### P6 — Untrack, and print the rewrite

On **untrack**: `"$WF/bin/wf-prune" --root "$ROOT" --untrack-work --execute`. It writes
`work/.gitignore` (everything ignored except the eval-cited captures) and runs `git rm -r --cached`
on the rest. It commits nothing: the user commits it. On **print the command**: `"$WF/bin/wf-prune"
--root "$ROOT" --history-command`, quoted to the user as it is. A new project gets the same
`work/.gitignore` from `wf-heal` at session start, and only while git tracks nothing under `work/`.

### Re-measure and report

Quote `--execute`'s before-and-after table (work/ bytes, files, run folders, jobs/ bytes, deepest
`from-*`, tracked files, per-spawn bytes) in the Execution Summary, with `wf-context` run again.
Name every leftover with its reason. A step the user declined reports the plan and what it would have
reclaimed. It is never reported as clean.
