# audit — survey the project and build its company

**The main entry point.** Surveys the project, decides what becomes an employee, builds the org, and
executes its own recommendations.

```
/workforce audit            full run — running the command IS the consent
/workforce audit --review   full scan and plan, ZERO writes
/workforce audit --quick    frontmatter, chart drift, and budget only
/workforce audit --fresh    full run, starting over rather than continuing a stopped one
```

**This file is the index.** Each step is its own file under `procedures/audit/`, and each file opens
with its contract: who runs it, what it reads and writes, what it waits for and what may run beside
it, which asks of the user it can make, and what it owes the release gate. Read the step you are
running; the rest of the run is in the other files.

**Autonomy model:** the three Core companions are materialized from shipped doctrine on absence, and the
evaluators are reached from the user install rather than written into the project
(`references/audit-setup.md` § Step 0.3); the org is designed from evidence and built.
**The only questions are consent, the backup, the model budget, and the effort budget** — whether to
proceed, whether to archive first, and which model and effort each lane runs at
(`references/audit-setup.md` § The question budget). The only questions after those are the
charter question on a bare project and Step 6b's one prompt for the rows no evidence can settle,
and the budget counts both, with the `!` hand-backs (the same section). The lanes the budgets manage separately are
**analytical, creative-text, creative-visual, code**, plus the advisor; the advisor is an object on the
backup call, not a lane and not a call of its own, and so is the user's time zone
(`audit-setup.md` § Step 0.2, applied there by `wf-timezone`). Everything else is resolved by agent panels. Failures
land as ✗ in the Execution Summary with the step they failed at, never as "run this command yourself."

## The fast path

**Run `"$WF/bin/wf-due" --root <root>` before anything else.** `NO AUDIT NEEDED`: report that
line and stop, with nothing written. `FAST PATH`: every finding is a template passage a handbook
holds an older version of or lacks, or a `BLOAT` line, and the run is only these five steps.
`PRUNE PATH`: every finding is a `BLOAT` line, and the run is steps 1, 4a and 5, never the full
run. A `BLOAT` line names run scratch, a nested handoff, tracked scratch, or a size every spawn
pays over its `wf-context` ceiling; a size the user answered for at Step 6p is not one again until
it grows.

1. Steps 0.01, 0.2 and 0.9 (`audit-setup.md`): the run id (`wf-audit start --path fast`, or
   `--path prune` on the prune path), the backup, the spawn measurement. Nothing is hired, so no
   budget question is asked.
2. For each finding, in each handbook it names, run `"$WF/bin/wf-passages" --root <root> --agent
   <name> --show <id>` and change only the lines it marks `+` and `-`. Keep the handbook's own
   wording where it has one, and fill placeholders from what the handbook already says. Rewrite
   `org-chain` from `procedures/org.md` § Mode: `embed`. Change nothing else in any handbook.
   A `+` line the handbook already meets in its own words is left as it is, and that passage
   counts as met for steps 3 and 4.
3. Probe each handbook step 2 changed or found already meeting its `+` lines, one probe each
   (`staging.md` § Phase B, edges as § Who runs what states). Any other handbook is not probed.
4. For each handbook whose probe returned PASS, run `"$WF/bin/wf-passages" --root <root> --record
   --agent <name> --passage <id> [--passage <id> ...] --authority .claude/workforce/work/<run-id>
   --execute`, one `--passage` for each passage step 2 changed or found met. A passage the current
   template only added to is recorded current when it is named this way, even though its text
   holds the older version verbatim; `--all` never does that. Such a passage, and one whose text
   matches no version, is credited on the probe alone, so the run must not predate the release
   that shipped its current version: an older run holds the handbook. It refuses a handbook
   `wf-stamp`'s release gate holds. If any probe does not PASS, the fast path ends there and the
   run goes on as the full audit, from Step 0.
   4a. When `wf-due` printed a `BLOAT` line, run Step 6p (`audit/step-6p-prune.md`). Its curation
   readers are the spawns step 1's 0.9 measured, and Step 0.2's backup excludes `work/`, so 6p's
   own backup is the only copy of what it deletes. Its record of the sizes after the user's
   answer is what quiets a size line at step 5. The full run reaches 6p in its own order.
5. Run `wf-due` again and quote it. Step 7's report (`audit/step-7-close.md`) lists each passage
   rewritten, in which handbook, with its probe verdict, and names every other step as skipped
   by the fast path. `workforce-version:` stamps are not moved: the `passages:` line is the
   evidence, and the stamp is a summary.

Under `--review`, the fast path prints step 2's edit lists and writes nothing. Any other `wf-due`
answer is the full run below.

**A step added to audit gets its trigger in `wf-due` in the same change.** `NO AUDIT NEEDED` stops
the run before any step is reached, so a step `wf-due` cannot see never runs on a project whose
handbooks are current.

## The run record

**The run record is `<run-dir>/audit-record.jsonl`, kept by `wf-audit` and written only by the main
session.** Each step, and each unit of a fan-out step, opens with `wf-audit begin --step <id> [--unit
<label>]` and closes with `done` once its writes are made: a probe adds `--verdict`, a step that does
not apply adds `--skipped <reason>`. A script printing `INV-` lines runs as `wf-audit run --step <id>
-- <script> <args>`; a composed line goes in with `wf-audit inv`, marked typed. `wf-audit steps` lists
the ids. A stopped run is continued, never restarted: Step 0.01's `start` picks it up, and `wf-audit
next` says what holds and what is redone, and why. A stopped full run stays a full run, whatever
path `wf-due` now names.

## Who runs what

**The main session runs this procedure, Steps 0 through 7, and never hands the run to an agent.** It
asks the setup questions, which reach the user only from the main session. It spawns the panels and
the probe and research waves at depth 1, where Step 0.9 measured that spawning works, and Step 5c's
research passes are among those plain subagents. It writes `report.md` at Step 7, which the harness
refuses from a subagent (`platform.md` fact 25).

**It hands a Lead one kind of unit: an amendment to an IC that reports to that Lead, made through
`procedures/amend.md`.** Four things owe such an amendment: Step 5c's diff of a handbook against its
dossier, the DEF a Phase B probe verdict opens, a Step 6-K memory rule whose home is an IC's
handbook, and a Step 6b repair. The Lead runs the re-probe and the doctrine audit that procedure
owes, and the order is written as § Handing a unit to a Lead states. An IC with no Lead on the chart
is amended by the main session. The main session performs every other write itself, including Step
5d's shipped deltas, Steps 5e and 5h, and Step 6a's restamp, and dispatches only the plain
subagents a step names. **Under DEGRADED** (Step 0.9 measured spawning `UNAVAILABLE`), work a step
says is dispatched, a handbook's authoring or a Lead unit, is never done inline instead: it becomes
a `deferred.md` row in survivor 2, a measured host limit, citing Step 0.9's `INV-SPAWN` line
(`procedures/discharge.md` § Classification). A probe is not such work: under DEGRADED it is
recorded by the DEGRADED mark on the handbook (`SKILL.md` Off-the-Street Release Gate rule 3b), never
as a survivor-2 row. Survivor 2 covers dispatched work other than probes. *Measured 2026-11-29 on odyssey-alive: a run that followed an earlier
audit's precedent and handed Steps 1–7 to a Lead ran them in three fresh Lead contexts. Those
re-read 576 KB of procedure and chart between them and peaked at 708K tokens, while the main session
waited on one agent at a time for 165 of 236 minutes.*

**The main session never writes a file an outstanding unit writes.** An outstanding unit is one
dispatched and not yet handed back. It blocks only writes to the files it writes, and the main
session makes the slot's other writes meanwhile. A unit writes only the handbook it amends, that
IC's `AMD` and `EMP` records (`procedures/amend.md` Steps 5 to 7), appends to the stamp ledger, and
files under its own unit directory, so no unit needs a declared write set. **Personnel records
other than those, a `DEF`, an `ORG`, `personnel/index.md` and `unenforced-by-choice.md` are written
only by the main session**, after the unit that owes one has returned. The last is one file every
unit's doctrine auditor feeds, so two units writing it at once would lose rows. **What the order governs is the main session's own
slots.** It never starts a slot before the previous slot is finished. **A slot is finished when all
of its own work is done:** its writes, its T5 registrations, the return of every unit it
dispatched, and every write an outstanding unit blocked, made after that unit returned. So a
registration still waiting on its probe verdict holds the next slot, and Step 6-K and each Step 6b
pass hold until their units return. **The only work that runs
beside a later slot is Step 1's early dispatch** (`audit/step-1-survey.md` § Work that needs nothing
a later step produces). Everything else a slot dispatches runs beside that slot's own work.
The stamp ledger, `.claude/workforce/stamp-ledger.jsonl`, is an append-only log, so two units
that append to it do not write the same file. **An edit to a handbook's text also waits for that
handbook's outstanding probe verdict**, meaning a probe dispatched and not yet returned, so no verdict
is taken on text that changed under it. A probe that is owed and not yet dispatched blocks nothing:
the edit joins the change set that probe will cover. A record line (`staging.md` § Phase B lists
them; Step 6-M's `model:` and `effort:` lines are among them) lifts the probe wait and nothing else.
It still waits for an outstanding unit that writes its file. **No probe of a handbook is
dispatched while a unit that edits it is out**, so no verdict races the unit's own re-probe: the
main session's `review` of that IC waits for the unit to return, and Step 6b orders the review
after it.

**The caller writes each spawn's `.spawn` edge, immediately before the spawn.** A probe's edge is
named as `staging.md` § Phase B states, and every other edge `<caller>-to-<callee>.spawn`.
**Every main-session edge has the caller `audit`.** A plain subagent with no employee name takes a
per-item callee label, so no two edges of one run share a name: `research-<role-slug>`,
`discharge-<row-id>`, `repair-<row-id>`, and `probe-<name>[_<n>]` (`procedures/org.md` rung 1a). A
Lead writes the edge for each spawn it makes inside its unit, its re-probe and doctrine auditor included (`procedures/org.md` rung 1a).
**Every re-dispatch takes `+a`, then `+b`**, on its edge and its output path, a plain subagent's as
well as a Lead unit's: `audit-to-discharge-<row-id>+a.spawn` writes `<run-dir>/discharge-<row-id>+a/OUTPUT.md`.
A probe is the exception: probing a handbook again is a new probe with the next counter
(`staging.md` § Phase B).

**Every unit handed to a Lead carries a unit label**, because one run hands one Lead many units and
`procedures/org.md` clause 6a's collision would otherwise overwrite the first with the second:

| The unit | Its label |
|---|---|
| Step 5c's first part (`amend.md` Steps 1–5) for an IC | `5c1-<ic>` |
| Step 5c's second part (Steps 6–7) for that IC | `5c2-<ic>` |
| a DEF unit | `def-<ic>`, then `def-<ic>_2` for a second DEF on that IC in the run |
| a Step 6-K memory rule | `6k-<row-id>` |
| a Step 6b repair | `repair-<row-id>` |
| a ratified split's receiver amendment or hire (`procedures/split.md` Step 4) | `splitr-<receiver-ic>` |
| a ratified split's narrowing of the stopped handbook (`procedures/split.md` Step 5) | `splitn-<stopped-ic>` |
| a Step 5c amendment re-dispatched in Step 6b after a question no step settled, as one unit (`amend.md` Steps 1–7) | `5c-<ic>+a` |
| a re-dispatch of any of these | the same label with the next suffix, never a stacked one: `+a`, then `+b`, so `5c-<ic>+a` is re-dispatched as `5c-<ic>+b` |

The unit's edge is `<caller>-to-<lead>.<unit-label>.spawn`, and the Lead writes its work to
`<run-dir>/<lead>/<unit-label>/OUTPUT.md`. Each spawn the Lead makes inside the unit carries the
same label, `<lead>-to-<callee>.<unit-label>.spawn`, its doctrine auditor's included, whose callee
is `wf-doctrine-auditor` (`procedures/amend.md` § The second reader); a probe takes
`_<n>` instead (`staging.md` § Phase B). A counter is always `_<n>`, because no employee name holds
`_` (`personas.md` § Name rules). **Each spawn the Lead makes inside the unit also writes under
that unit**, at `<run-dir>/<lead>/<unit-label>/<callee>/OUTPUT.md`, the doctrine auditor's
included, so two Leads' auditors never share a path. A probe keeps its run-level
`probe-<name>[_<n>]/` directory, because `wf-stamp` reads it there. When the main session amends an
IC with no Lead, the spawns it makes for that amendment carry the same labels and write under
`<run-dir>/<unit-label>/<callee>/OUTPUT.md`. A 6-K row's `<row-id>` is the first 8 hex
characters of the sha1 of `wf-memory`'s own key for the row: the memory file's absolute path, the
ledger's `source`, as `wf-memory --scan` lists it, or the rule's text for a row from recalled
memory with no file. No character mapping is applied to it. A label holds only letters, digits,
`-`, `_` and `+`; any other character of another row id becomes `-`, so a row id can never name a path
outside the run directory. Anything that reads an edge's name accepts both forms, `-to-<callee>.spawn` and
`-to-<callee>.<unit-label>.spawn`, and takes the caller and callee from the edge's own `caller:`
and `callee:` fields (`procedures/org.md` rung 1a).

**An `AMD` written inside a unit is named `AMD-YYYY-MM-DD-<slug>-<unit-label>`**, so two units'
records never share a name (`personnel-templates.md` § AMD). A unit that returns a question writes
no `AMD`, and its re-dispatch writes a fresh one.

A probe
writes only its own `probe-<name>[_<n>]/` directory (`staging.md` § Phase B says how `<n>` is picked). A probe's edge closes as `staging.md` § Phase B
states, and every other edge as `procedures/org.md` clause 6g states.

## The step order

```
Steps 0–0.9 → 1 → 1a → 1b → 1c → 2 → 3 → 3a → 3b → 4 → 4b → 5 → 5c → 5d → 5-IFACE → 5e → 5f → 5g → 5h
  → Step 5's probe wave → 5-STAMP → Step 6 (its own order is below) → 6p → 6d → 7
```

Steps 3 and 3a run in BROWNFIELD only; a CHARTER-FIRST or GREENFIELD run skips them
(`audit/step-1-survey.md`, Step 1a). Step 5's probe wave is the one probe per handbook that Step 5d item 3 lists
(`audit/step-5d-doctrine-refresh.md`), each Lead's Step 5c second part among them
(`audit/step-5c-recruit-remediate.md`). It goes out once Step 5h has run, and Step 5-STAMP runs
after it (`audit/step-5-stamp.md`).

**Before Step 6, these are the arrows that are dependencies:**

- **Steps 0 through 0.9 come before every step that writes.**
- **Step 1c comes before every design panel, probe and handbook author**, because each reads the
  Strategic Objective (`staging.md` § Phase B, PRECONDITION).
- **Step 4b comes before any registration**, because it produces the `canary:` value each one requires.
- **Step 5c comes before Step 5d**, which reads what 5c stamped (Step 5d item 2c).
- **Step 5h reads the `workforce-version:` Step 1 saw**, not the one Step 5d item 3 wrote.
- **Step 5h → Step 5's probe wave → Step 5-STAMP.** The change set closes at 5h. Each handbook then
  gets its one probe and, on PASS, its `wf-stamp --released`. Then the stamps record released text.
- **Step 5-STAMP comes before Step 6.**

**Step 6's order:**

Order: **conversions (each reduced at T7b) → **staging the removal set (Step 6-S)** → handbooks → the canary re-attempt (Step 6a) → data skills → charter and
principles → **memory rules (Step 6-K)** → model rewrite (Step 6-M) → **seed evaluator additions + refresh house rules (Step 6-E)** → **wire the shipped hooks (Step 6-H)** → **retire the project's evaluator copies (Step 6-F)** → `org index` → `org embed` →
`wf-claude-md` → `checksums` → **remove the stranded pin guard (Step 6-G)** → `verify` → **discharge (Step 6b)** → the sweep.** *(Step 6-G was the git pin-guard install. The install is RETIRED — its script was removed on the user's marks — and the step now REMOVES a stranded guard instead of installing one, through the `--heal` this audit already runs. Measured 2026-10-10: four repositories on one workstation were still running the retired copy on every commit.)*

**The main session performs its own steps in exactly this order, whether or not an arrow below
joins two of them.** An arrow is a dependency only where the later step reads or rewrites what the
earlier one wrote, and the arrows decide when a dispatched unit may start, and the one main-session
wait they state: `org index`'s. These are the arrows that are dependencies, with the reason for each:

- **Every step that writes a handbook comes before `org index`.** Those steps are conversions, Step
  6-S and `handbooks` (all three through the conversion journal), Step 6a's `Tier ceiling:` restamp,
  Step 6-K's amendments, Step 6-M's `model:` pins, and Step 6-F's removal of registrations that
  pointed into a retired copy. An amendment made by a unit a slot dispatched is that slot's own
  work (§ Who runs what). `org index` reads every handbook's
  frontmatter, `ORG-RECORD` and contract stamp, and the journal (`procedures/org.md` § Mode:
  `index`, steps 1 and 1a). The chart is written last, from committed rows (`SKILL.md` §
  Atomic-or-Absent Conversion Gate, rule 8). So `org index` also waits for every probe verdict the
  run is owed, and for every unit handed to a Lead to come back, with its re-probe verdict recorded
  (`procedures/amend.md` Step 6) or with a question no step settles (`audit/step-6-execute.md`,
  Settled here).
- **Charter and principles, `handbooks` and data skills come before Step 6-K**, because a memory
  rule's home may be any of them (`audit/step-6-k-memory.md`).
- **`org index` → `org embed` → `wf-claude-md` → `checksums` → `verify`.** Embed generates each
  `ORG-CHAIN` block from the chart. `wf-claude-md` compares against handbooks in their final
  position, and `checksums` hashes the immutable blocks in theirs (`audit/step-6-execute.md` § Why
  the slots sit where they do).
- **Step 6-E comes before `checksums` and `verify`.** It writes regions into catalog files that hold
  immutable spans, and `verify` checks its result (`audit/step-6-e-evaluator-seed.md`).
- **Step 6-H comes before Step 6-F.** Step 6-H's call removes what a retired release left
  registered (`audit/step-6-h-hooks.md`), so Step 6-F reads the hook registrations as they will
  stay. A row that runs a file of a retiring evaluator copy is Step 6-F's own to unregister,
  through `wf-settings-apply --unwire-copy` (`audit/step-6-f-evaluator-retire.md`).
- **Step 6-F comes before `checksums`**, because it lifts immutable spans into `CATALOG-ANCHOR.md`
  (`audit/step-6-f-evaluator-retire.md`).
- **`verify` → discharge → the sweep**, for the reason given under **Discharge sits between `verify`
  and the sweep** (`audit/step-6-execute.md`).
- **The sweep → Step 6p.** The prune reads the eval sets Step 5f and Step 6b seed, so a capture
  cited this run is already protected, and handbooks are final when `wf-context` measures them
  (`audit/step-6p-prune.md`).

**The work the main session dispatches runs beside the dispatching slot's own work, and goes out
the moment its arrows allow.** The main session is one context, so the steps it performs itself run
one after another. Time is saved in what it hands to agents: a unit handed to a Lead (§ Handing a
unit to a Lead), and a Step 6b row's re-measurement or repair. Dispatch each one as soon as every
arrow into it is satisfied.
Each unit handed to a Lead carries its unit label (§ Who runs what), so units to one Lead never
share an edge or an `OUTPUT.md`, whether they run together or one after another. Dispatch units
that write different files together, in waves under the concurrent cap (`platform.md` fact 8).
**Audit Lead units run on the main checkout, never in worktrees, and `procedures/org.md` rung 12g's
worktree rule is waived for them.** Rung 12g guards orders whose writes nobody bounded. An audit
unit's writes are bounded by § Who runs what: its IC's handbook, that IC's `AMD` and `EMP` records,
its stamp-ledger lines and its own unit directory. Two units on different ICs therefore share no
file. Two units on the same IC never run at once: the later one waits for the earlier to return.
Keep working on the slot's other writes while they run. The slot is finished when they have
returned (§ Who runs what). **Step 1's early dispatch is the one dispatch no slot holds for.** Its
edge closes and its `OUTPUT.md` is read at its return (`procedures/org.md` clauses 6d and 6g), and
Step 6b consumes the result. A return with no artifact is re-dispatched at once as `+a`, and that
re-dispatch is still Step 1's early dispatch.

## The step files

| Step | File (under `procedures/audit/`) |
|---|---|
| Steps 0 through 0.9, the setup gates | `step-0-setup-gates.md`, which points into `references/audit-setup.md` |
| Step 1 survey · Step 1a mode fork | `step-1-survey.md` |
| Step 1b registry census | `step-1b-census.md` |
| Step 1c Strategic Objective | `step-1c-objective.md` |
| Step 2 design the org | `step-2-design.md` |
| Step 3 dispositions · 3a Conversion Department · 3b datasets and connections | `step-3-dispositions.md` |
| Step 4 chain of command and Records Owners | `step-4-chain-of-command.md` |
| Step 4b tier canary | `step-4b-canary.md` |
| Step 5 ratify, then author | `step-5-author.md` |
| Step 5c recruit-remediate | `step-5c-recruit-remediate.md` |
| Step 5d doctrine-refresh | `step-5d-doctrine-refresh.md` |
| Step 5-STAMP | `step-5-stamp.md` |
| Step 5-IFACE | `step-5-iface.md` |
| Step 5e Sources and seam heal | `step-5e-sources-seam.md` |
| Step 5f calibrate the judgment roles | `step-5f-calibrate.md` |
| Step 5g chain-of-command edges | `step-5g-edges.md` |
| Step 5h pre-simplification heal | `step-5h-pre-simplification-heal.md` |
| Step 6 execute: `handbooks`, data skills, charter and principles, `org index` through `verify`, and the rules every Step 6 slot shares | `step-6-execute.md` |
| Step 6 conversions reduce · Step 6-S stage the removal set | `step-6-s-reduce-and-stage.md` |
| Step 6-K memory rules | `step-6-k-memory.md` |
| Step 6-M model pins | `step-6-m-model-pins.md` |
| Step 6-E evaluator additions and house rules | `step-6-e-evaluator-seed.md` |
| Step 6-F retire the evaluator copies | `step-6-f-evaluator-retire.md` |
| Step 6-H wire the shipped hooks | `step-6-h-hooks.md` |
| Step 6-G the retired pin guard | `step-6-g-pin-guard-retired.md` |
| Step 6a canary re-attempt | `step-6a-canary-reattempt.md` |
| Step 6b discharge | `step-6b-discharge.md` |
| Step 6c the sweep | `step-6c-sweep.md` |
| Step 6p curate, then prune the run scratch | `step-6p-prune.md` |
| Step 6d reap this run's teammates | `step-6d-reap.md` |
| Step 7 close | `step-7-close.md` |
| `--quick` and `--review` | `modes.md` |

## Handing a unit to a Lead — the order carries the step's file

**A Lead handed a unit of this audit (§ Who runs what says which) reads the file of the step that owes
the unit, `procedures/amend.md`, this section and `staging.md` § Phase B, and nothing else of this
procedure or of `audit-setup.md`.** The order
names that file by its absolute path. It never pastes the file or a summary of it, because a copy
drifts the moment the file changes. The order carries these lines on top of the REQUEST block and the
fields the Lead's handbook requires:

> Run audit <the unit>, unit label `<unit-label>`, under <step name>, for run `<run-id>`, root `<root>`. Read `<absolute path to
> the step file>`, `<absolute path to procedures/amend.md>`, `<absolute path to procedures/audit.md>`
> § Handing a unit to a Lead and `<absolute path to references/staging.md>` § Phase B, and no other
> file of the audit procedure. The setup gates already ran; their outcome lines are quoted below, so do not read
> `audit-setup.md`. Where your files cite a section of another file by name, read only that section,
> from its heading to the next heading at its level or above. Read the files as markdown: a line
> inside a code fence is text, so a `## ` line there is no heading and does not end a section.
> No other probe of this handbook runs while your unit is out. The run directory is
> `<absolute path to the audit's run directory>`: write under it and never mint a run id of your own.
> Write your work to `<run-dir>/<your name>/<unit-label>/OUTPUT.md`, and give each spawn you make
> `<your name>-to-<callee>.<unit-label>.spawn` and the output path `<run-dir>/<your name>/<unit-label>/<callee>/OUTPUT.md`
> (a probe takes `_<n>` and its run-level `probe-<name>[_<n>]/` instead); never `report.md`, which the orchestrating session writes at
> Step 7. A question these files settle is not one for the user: apply the answer they give. If
> your re-probe returns `FAIL:` or `AMBIGUOUS:`, do not amend again: hand back with the verdict.
> Report a doctrine auditor's `UNENFORCED:` and `ADVISORY-BY-CHOICE:` lists in your `OUTPUT.md`, and
> write no `DEF`, no `ORG`, no `personnel/index.md` and no `unenforced-by-choice.md`. Name an `AMD` you write `AMD-YYYY-MM-DD-<slug>-<unit-label>`, its slug holding the IC's name
> (`personnel-templates.md` § AMD). If this unit writes the handbook, run `amend.md` Step 6 yourself
> and dispatch your own re-probe with the doctrine auditor beside it. At `amend.md` Step 7, list in
> your `OUTPUT.md` the `review` to queue and the record to close; the main session writes both.
> KEYS: KEY 1 `<holder>`, <signed below in this order | yours to sign | the human's | signed by
> the human's DECIDED answer, quoted below>; KEY 2 `<holder>`, <the same choices>.

**The keys line names each key's holder and whether this order signs it.** A key this order signs
carries its signature line below the KEYS line. A key the human signed through Step 6b's `DECIDED`
answer reads `signed by the human's DECIDED answer, quoted below`, with the answer quoted, and the
Lead proceeds on it without asking again. The re-probe sentence is in every order whose unit
writes the handbook: a DEF unit, a Step 6b repair, a Step 6-K unit and a `5c-<ic>+a` re-dispatch.
Only a `5c1-<ic>` order leaves it out, because that unit's Step 6 is the `5c2-<ic>` unit in Step 5's
probe wave.

A DEF unit's order adds: *This is one unit: run `amend.md` Steps 1 to 7.* A unit re-dispatched inside Step 6b names
the original unit's step file and adds *re-dispatched in Step 6b*.

| The unit | The step file the order names |
|---|---|
| Step 5c's diff of a handbook against its dossier, first part (`amend.md` Steps 1–5) or second part (Steps 6–7) | `audit/step-5c-recruit-remediate.md` |
| the DEF a Phase B probe verdict opens | the file of the slot in which the failing probe ran: `audit/step-5-author.md` for a new handbook, `audit/step-5d-doctrine-refresh.md` for a probe in Step 5's wave that the main session dispatched, `audit/step-5c-recruit-remediate.md` for a Lead's second-part re-probe, `audit/step-6-k-memory.md` for a Step 6-K unit's re-probe, and `audit/step-6b-discharge.md` for a Step 6b repair's re-probe or for the re-probe of any unit re-dispatched in Step 6b, a Step 6-K unit's included. It is one unit, `amend.md` Steps 1–7, and its order says so (above) |
| a Step 6-K memory rule whose home is an IC's handbook | `audit/step-6-k-memory.md` |
| a Step 6b repair, a ratified split's `splitr-` or `splitn-` unit, or the DEF a declined split reopens | `audit/step-6b-discharge.md` |

**The keys.** The `EMP` file's `Handbook author (KEY 1)` line decides (`personnel-templates.md`).
**Every key not held by the Lead or the human is signed by the main session in the order, before
dispatch**, and the order's KEYS line says so:

- a workforce author, any `workforce:<command>` value with `workforce:hire` among them: the main
  session signs KEY 1 and the Lead holds KEY 2 (`procedures/amend.md` Step 4);
- the IC's own Lead as author: the Lead signs KEY 1, and the main session signs KEY 2 in the order
  for the Lead's manager, which is the main session itself when the Lead reports to the CEO;
- any other named agent author: the main session signs KEY 1 on that author's behalf, citing its
  `EMP` file, and the Lead holds KEY 2;
- a `human:` author makes it a human-key case.

Where `amend.md` Step 4 requires the human, the Lead does not write the amendment; it returns the
case as a question.

**A unit that returns a question no step settles has returned.** The main session reads each
returned unit's `OUTPUT.md`. A question there opens a `DEF` holding it verbatim
(`SKILL.md` Failure-Attribution Gate rule 6), which the main session files, and at that return the
main session writes the question to `deferred.md` as a `DECIDED` row citing that `DEF`. Until its
answer is applied, the row is HELD. The unit wrote no `AMD`, so the handbook is unchanged: it is
charted as `wf-stamp` reports it, and Step 7 reports the row HELD, never `UNRELEASED`. The answer is applied by a new order and a new spawn of the
Lead (`procedures/org.md` clause 6g: re-dispatch is a new order), inside Step 6b's fixpoint. The human's answer signs the
one key `amend.md` Step 4 assigns the human: KEY 1 for a `human:` author, KEY 2 otherwise. The other
key is signed as § The keys states: in a human-key case with a workforce author, the main session
signs KEY 1 in the re-dispatch's order; for a `human:` author, the Lead signs KEY 2 in the unit. A headless run renders no prompt, so it
re-dispatches nothing that waits on an answer (`audit/step-6b-discharge.md`, Settled here).

**A failed re-probe.** A Lead whose re-probe FAILS hands back with the verdict and never amends
again inside the unit. The main session writes the DEF record and dispatches the DEF unit to the
same Lead: one unit, `amend.md` Steps 1–7. An `AMBIGUOUS:` verdict is a FAIL here, both for the DEF
and for rule 5's count. Its section is the `## ` heading it names in the form `staging.md` § Phase
B states, and a verdict that names none matches a FAIL on any section, before or after it. A DEF unit needs no user, so a headless run dispatches it too. **Rule 5 counts amendments:**
each `AMD` counts once, by its own latest re-probe verdict, over the handbook's amendments since its
latest closed split-proposal `ORG` record (`applied`, `declined` or `reverted`, with its
`**Closed:**` time). A `review` probe never counts. **The amendment's own failed re-probe is the
first FAIL, and the DEF unit's `AMD` failing its re-probe on the same section is the second.**
After that second FAIL the Off-the-Street Release Gate (`SKILL.md`) rule 5 applies: amending stops,
no further DEF unit opens, and the handbook is charted `UNRELEASED`. The Lead hands back with the
verdict, and the main session files the ORG record, with `**Trigger:** split-proposal`, proposing a
split or scope reduction once the unit has returned. The Lead never files it. A DEF unit whose re-probe fails on a different section
is a first FAIL on that section, and opens one DEF unit for it.
When it files the record, the main session runs `procedures/split.md` Steps 1 and 2, which write
the split's shape into it.
**A rule-5-stopped handbook gets no further DEF unit.** Its Step 6b row is HELD, survivor 4,
awaiting the user's decision on the split proposal (`procedures/discharge.md` § Classification).
Ratified, it is applied by `procedures/split.md` in that Step 6b fixpoint. Declined, its DEF goes
from `escalated` back to `open`, and the main session dispatches it as a DEF unit in the same Step
6b fixpoint, `audit/step-6b-discharge.md` as its step file, so amending resumes in this run. While
the record is `proposed` or `ratified`, the DEF has the status `escalated` and cites the ORG record
(`personnel-templates.md` § DEF).

**A question a Lead hands back is answered from this procedure before it reaches the user.** Before the
main session asks the user anything a Lead's report raises, it finds the step that settles it. A
default this procedure states, such as Step 5c's research on a seed, stale or absent dossier, is
applied and the unit re-dispatched at once, as a new order and a new spawn, never asked. That unit has
not returned: it holds its slot like any unit, and `org index` waits for it. The question budget is a ceiling (`audit-setup.md`
§ The question budget). Only a question no step settles reaches the user. It goes as the
`DECIDED` row written at the unit's return, citing the `DEF` that holds the question, in Step 6b's
one consolidated prompt (`procedures/discharge.md` § Classification).
