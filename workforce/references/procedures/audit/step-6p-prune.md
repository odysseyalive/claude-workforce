# audit — Step 6p: curate, then prune the run scratch

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session. Curation readers are plain subagents it dispatches, one per
  slice of at most 25 findings of one pattern (§ P3), each writing
  `<run-dir>/prune-<pattern>-<k>/OUTPUT.md` from the brief in `step-6p-curate-brief.md`.
- **Reads:** `wf-prune --root <root> --json`, which reads `.claude/workforce/{work,jobs,issues,evals}`,
  stamp and queue folders under `.claude/`, root-level `HANDOFF*.md`, the git index, and the
  project's text files; `wf-context` per spawn.
- **Writes:** on the user's yes only: one backup outside the project, outcome lines in
  `.claude/workforce/outcomes.md`, the deletions under `.claude/workforce/{work,jobs}`, each
  curated text in its home, an open handoff's still-open items in its top JOB.md and its kept
  files lifted to depth 1, and, on a separate yes, `.claude/workforce/work/.gitignore` with the
  index untracked. Once the user has answered, yes or no: `<run-dir>/prune/context.json`, the
  sizes `wf-due` reads that answer from.
- **Waits for:** Step 6c, the sweep. By then Step 5f and Step 6b have written every eval set this
  run seeds, so every eval-cited capture is already cited.
- **Runs beside it:** nothing. Its curation readers are P3, and P5 waits for every one of them.
- **Asks the user:** one call with up to three objects (`audit-setup.md` § The question budget):
  delete, untrack, rewrite history, asked only once P3's gate has passed. Headless, `--review` and
  `--quick` dispatch no reader, ask nothing and write nothing: the step runs display-only and
  prints the plan. A run the user does not answer is display-only too.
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
citation that resolves to nothing keeps its whole run), an open job's top level (its JOB.md and
its depth-1 `from-*` folders), the runs and jobs a JOB.md of that top level names
(`open-job-ref`), the files inside its nested `from-*` trees that its top JOB.md cites or the B7
reader keeps (`open-job-lift`, moved to depth 1 before the tree goes), anything held by a live
session (the handoff skill's held test: for an open handoff, its session's transcript alone,
because this step itself writes its JOB.md), this run, runs an unfinished queue entry names,
`*.spawn` edges and `probe-verdicts.*`, `staging/` undo trees, reports of an employee that owns
records and has no eval set yet (Step 5f counts them), each closed run's final report until a later
prune finds its outcome line (the `report.md` at the run's top that Step 7 writes, else its newest
`OUTPUT*`/`HANDOFF*`), and the folders P3 could not curate (`uncurated`).
**DROP:** everything else in a closed run or closed job, loose files at `work/`'s top level, and
an open job's `from-*` folders nested below depth 1, less its lifts. A nested tree is never kept
whole because a JOB.md names it: a folder named is not a file cited. **PROPOSE:** finished stamp
and queue files, and root-level handoffs. These lie outside
the delete root, so the tool or the user that owns them removes them. Each closed run's outcome
line is built from its report's verdict line or first heading, never from a transcript, in the
format `- YYYY-MM-DD <job-id>: <what changed>, <where> (<decision pointer>)`.

### P3 — Curate before anything is deleted: a gate P5 waits on

**Nothing of value is lost, and nothing is filed twice.** The script enumerates and tags. Deciding
what is still worth keeping is judgement, and readers make it. **Curation finishes in this run,
before P5 renders.** Never offer, recommend or plan deferring the curation or the delete to a later
audit: the cleanup finishes in the run that found it.

1. **Slice `findings.json`.** Group its findings by pattern. B1, B6 and B7 findings are folders,
   and a folder listed under more than one of them is read once, in the first of B1, B6, B7 that
   lists it, with every pattern's signal. Within a pattern put the `recent: true` findings first,
   then the rest by path. Cut each pattern into slices of at most **25** findings. Each slice is
   one reader: input `<run-dir>/prune/<pattern>-<k>.json`, output
   `<run-dir>/prune-<pattern>-<k>/OUTPUT.md`. *Why 25:* a folder reader checks every item by hash
   and by name. One project measured 1,461 copy-only items in 228 B1 folders (2026-12-05), about
   6.4 a folder, so 25 folders is about 160 items, a list one reader finishes in one context.
   Those 228 folders are 10 readers, and that run's 1,034 distinct findings are 47. When the
   session's remaining spawns (`references/platform.md` fact 8, the session total less the spawns
   this session has made) cannot hold every reader twice, raise the slice size until they can. A
   reader is never dropped to fit.
2. **Fill the brief.** Build the live hash index once, every file outside `work/`, `jobs/` and
   `.git/`:

   ```bash
   cd "$ROOT" && find . \( -path ./.git -o -path ./.claude/workforce/work -o -path ./.claude/workforce/jobs \) -prune -o -type f -print0 | xargs -0 sha256sum > <run-dir>/prune/live-sha256.txt
   ```

   Then build the destination list (`step-6p-curate-brief.md` § Destinations). A B7 reader's
   list starts with two more, above the brief's: **the open handoff, lifted to depth 1**, for a
   file its remaining work needs, and **the top JOB.md's `## Open items`**, for an item still
   open there and not yet in it. Each reader's order is that brief with its per-run fields
   filled: root, run id, the REQUEST, its input and output paths, the index and the
   destinations. A B7 finding whose action is `held` goes to no reader: its job's session is
   live, so its tree stays whole this run and P5's table names it with that session.
3. **Dispatch in waves.** Plain subagents, as many at once as the concurrent cap allows
   (`references/platform.md` fact 8). The cap sizes a wave and never defers a reader: the next
   reader goes out as one returns, until every slice has gone.
4. **The gate.** A reader has reported when its OUTPUT.md is on disk and its summary line reads
   `read <m> of <m>`, its whole input. The main session reads every OUTPUT.md. A reader that
   returns without one, or with fewer read than its input, is dispatched once more with the same
   order. If it fails again, every folder of its slice is written, one path a line, to
   `<run-dir>/prune/uncurated.txt` and stays this run as KEEP `uncurated`, with the reader and how
   it failed named in P5's table. An uncurated folder is never deleted, and never offered for
   deletion at a later audit as a choice. A failed reader of a non-folder pattern (B2-B5, B8)
   leaves its findings unproposed this run, named the same way; nothing of theirs is deleted.
5. **Re-plan.** Once every reader has reported or been named uncurated, write each B7 KEEP-HOME
   file whose destination is the open handoff to `<run-dir>/prune/lift.txt`, one
   project-relative path a line, then:

   ```bash
   touch <run-dir>/prune/uncurated.txt <run-dir>/prune/lift.txt
   "$WF/bin/wf-prune" --root "$ROOT" --current-run <run-id> --uncurated <run-dir>/prune/uncurated.txt --lift <run-dir>/prune/lift.txt --plan-out <run-dir>/prune/plan.json
   ```

   This is the plan P5 shows and executes. Its LIFT block lists each lift beside its depth-1
   target and each `--lift` line that names nothing (`NOT FOUND`, a reader's path to correct
   before P5). A tree with a file that cannot be lifted is KEEP `lift-refused`, with the file and
   why.

A proposal reaches its destination only on the user's yes in P5.

| Pattern | Detect signal (`wf-prune`) | Curate: extract | Destination | Dropped |
|---|---|---|---|---|
| B1 copy multiplication | same bytes or the same prose quote in a copy folder and elsewhere: counted per copy folder (a run, a job, a `.claude/workforce/staging/` tree, a backup, before or scratch folder); a finding only for a `drop` or `propose` folder holding items no live file holds (`copy_only`), and every other folder a count: `b1_kept` per keep reason, `b1_live_copied` for drop and propose folders whose every item is live; a fixture copy and managed regions are never counted | the items only copies hold, before their folder goes | the home the reader names for each; every other item already has its live copy | the copies, once their job is closed |
| B2 self-history in records | bracketed `[edited …]`, `[rehomed …]`, `… was …` markers; a field repeating its own sentence | the current value | the same field, rewritten in place | the old values; git holds them |
| B3 rule buried in its backstory | a section with 3+ dated quotes or 2+ superseded-history words; for principles, an entry over 600 characters, with no `Source:`, carrying narrative or superseded text, or quoting what another file quotes (`procedures/principles.md` § Entry shape); prose quotes (6+ words, no path, code or file name) that 2+ live files hold, one finding per home file, rule files first, and only where that home is prose; managed regions (`ORG-RECORD`, `WF-* START`..`END`, the shipped principles) and the issue ledger's `index.json` are never read | the live rule, as one instruction with a one-line why and a pointer | its principle or handbook section, rewritten in place (`references/principles.md` #trim-by-form) | dated back-and-forth, superseded versions, case names inside a general rule |
| B4 conversation logged as record | 20+ timestamped or speaker turns with few decision words; 32 KB+ of stored prompts in a JSON ledger | per closed item, one outcome line; any lasting rule or item data | `outcomes.md`; the rule's or item's home (B3, B5) | the transcript |
| B5 entity data scattered | an item's name found in 5+ files outside its home record (a heuristic: candidates only) | any fact the home record lacks | the item's home record (#one-home-per-entity) | the outside copies, replaced by the item's id |
| B6 closed jobs never closed | closed run or job folders with DROP bytes; files under `work/` tracked by git | the outcome line; a reusable procedure; an asset a library lacks | `outcomes.md`; its skill or script; its library | the rest of the folder |
| B7 handoff nesting | `from-*` inside `from-*` in an open job, with the files its top JOB.md cites; a handoff kept as a root-level file | the still-open items; the files the remaining work needs | the items into the top JOB.md's `## Open items` where missing; the files lifted to `$H/from-<name>/` (the handoff skill's step 3 rule), and a later home for one is an open item | the nested trees and the root file |
| B8 preload growth | `wf-context` over a ceiling (handbook 40 KB, preloaded principles 15 KB, any other preloaded skill 16 KB, one spawn's standing total 64 KB, the project's `CLAUDE.md` 16 KB; each overridable in `org-config.md`); quotes 25%+ of a handbook. A preloaded skill workforce ships is no finding: the project cannot trim it, and `wf-due` names it a workforce-side size defect | the working procedure, kept whole | the handbook, the principles skill, the project's own preloaded skill or its `CLAUDE.md`, each trimmed in place by B3, managed regions kept as they are; a spawn's total by trimming those or by moving a preload to a file read on demand; reference and case history to a file read on demand | narrative and case history in the preload |

### P4 — Budget

`wf-context` prints `OVER BUDGET` per spawn and for the project's `CLAUDE.md` against the named
ceilings, and `wf-prune` carries each breach as a B8 finding. The project's `CLAUDE.md` is the
user's file, so its trim is a proposal on the user's yes like every other. **What to trim is decided by form, never by how often a rule fires.** Remove narrative, dated
back-and-forth, superseded versions still described, and case names and quotes that other files
already hold. Never remove working procedure, and never remove a true rule because it rarely fires.
**Over budget is a finding with a trimmed draft, never an automatic cut.** The B8 reader writes the
draft, names the sections it moves out, and says where each one goes.

### P5 — Show, back up once, delete on the yes

P5 renders only after P3's gate has passed: every reader's OUTPUT.md is on disk and read, or its
slice is named uncurated. Show the producer one table: the bytes and files reclaimable, what
survives and why (the PLAN block of P3's re-plan, `uncurated` rows with their reader and reason),
and each KEEP-HOME item **beside the path it comes from**, with its destination. Then ask, in one
`AskUserQuestion` call whose question text carries the numbers:

1. **Delete** — "Curation is done: <h> items will be filed in their homes first. Back up and
   delete <units> entries, <files> files, <MB> under work/ and jobs/; <keep> files stay." Exactly
   two options, in this order:
   - **Back up, file the curated items, and delete** (recommended: the user asked for the
     cleanup)
   - **Don't delete**

   The session adds no other option. In particular it never offers or recommends deferring the
   curation or the delete to a later audit: the cleanup finishes in this run.
2. **Untrack** — only where git tracks files under `work/`: "Stop tracking <n> files under
   .claude/workforce/work/ (<k> eval-cited captures stay tracked)." Options: untrack · keep
   tracked.
3. **History rewrite** — only with object 2: "Also remove them from git history? This rewrites
   every commit hash; the command is printed, never run." Options: no (default) · print the command.

On **delete**: file each KEEP-HOME item in its home (a handbook through `procedures/amend.md`),
write each B7 open item into its handoff's top JOB.md under `## Open items` where it is missing,
then:

```bash
"$WF/bin/wf-prune" --root "$ROOT" --current-run <run-id> --uncurated <run-dir>/prune/uncurated.txt --lift <run-dir>/prune/lift.txt --execute --plan <run-dir>/prune/plan.json
```

It classifies again and deletes only units that are in the plan the user saw and are still DROP. It
writes one verified backup outside the project first (`~/.claude-backups/prune/`, the
`procedures/backup.md` temp-verify-rename mechanism; when that folder is inside the project, as
for a project rooted at `$HOME`, or cannot be made, the first of a `.claude-backups/` beside the
root, `/var/tmp` and the system temp that lies outside it, named on the line after `EXECUTED`) and
deletes nothing if the backup fails. It
appends the outcome lines, lifts each nested tree's kept files to depth 1 (never overwriting,
never a link or through one, never outside the job), then deletes behind its guard: only under
`.claude/workforce/{work,jobs}`, never a link, never a path with a link on it, never an odd name.
A tree with a lift that failed is not deleted. It prints the before-and-after table, each lift, and
every leftover with its reason. After it, `jobs/ deepest from-*` reads 1 unless a held or
`lift-refused` tree is named. A nonzero exit is a step that did not finish: report its exit code and
its printed reason, never the delete as done.

### P6 — Untrack, and print the rewrite

On **untrack**: `"$WF/bin/wf-prune" --root "$ROOT" --untrack-work --execute`. It writes
`work/.gitignore` (everything ignored except the eval-cited captures) and runs `git rm -r --cached`
on the rest. It commits nothing: the user commits it. On **print the command**: `"$WF/bin/wf-prune"
--root "$ROOT" --history-command`, quoted to the user as it is. A new project gets the same
`work/.gitignore` from `wf-heal` at session start, and only while git tracks nothing under `work/`.

### Re-measure and report

Once the user has answered P5, yes or no, record the sizes that answer leaves:

```bash
"$WF/bin/wf-context" --root "$ROOT" --json <run-dir>/prune/context.json
```

`wf-due` reads it as the answer: a size it records over its ceiling is no reason to audit until it
grows past what it records. A display-only run writes no record, so its sizes stay a reason.

Quote `--execute`'s before-and-after table (work/ bytes, files, run folders, jobs/ bytes, deepest
`from-*`, tracked files, per-spawn bytes) in the Execution Summary, with that `wf-context` run.
Name every leftover with its reason. A step the user declined reports the plan and what it would have
reclaimed. It is never reported as clean.
