# Deferred Work — the queue six writers already assumed existed

<!-- Enforcement: HIGH — every "queue a <command>" in this distribution resolves here. -->

Six shipped files instruct a run to **"queue a `review`"**, and one to queue a per-handbook rewrite.
**No queue existed.** There was no location, no record shape, no drain, and nothing that would notice
a queued item never happening — seven writers and zero readers, which is a larger instance of the
defect this project keeps recording than any single one before it. Found 2026-08-01.

This file is the queue. It is the answer to *"what happens to the things a run decides not to do
now?"*, and the answer has to be mechanical, because the alternative is somebody remembering across
sessions in a system whose entire premise is that nobody does.

---

## Location and shape

`${CLAUDE_PROJECT_DIR}/.claude/workforce/deferred.md` — **project state, never inside the skill**
(`scopes.md`), so one installed skill serves many projects without their backlogs merging.

```markdown
| id | opened | opened by | what | discharged by | age | state |
|---|---|---|---|---|---|---|
| DEF-Q-001 | 2026-08-01 | amend | eng-test contract-stamp changed; eval baseline stale | `review eng-test` | 0 | OPEN |
| DEF-Q-002 | 2026-08-01 | audit | tier canary UNAVAILABLE; ceiling unverified | `verify` | 2 | OPEN |
```

**`discharged by` is a literal runnable command, never a category.** "Re-check this later" names
nothing a reader can execute; `review eng-test` does. A row whose `discharged by` cell cannot be run
verbatim is malformed, and a malformed row is a finding rather than a silent no-op.
**A survivor-3 row** (a write the user's own `deny` or `ask` rule refuses, `procedures/discharge.md`
§ Classification) **carries this form of the precondition cell:** `audit, once the user lifts <rule>
in <settings file>`, naming the rule verbatim and the file that holds it.

**BLOCKING — AND IT MUST REACH THE TREE. A cell may never name a gesture the row's own `Measured`
evidence already refuses.** Runnable-verbatim is a test of *syntax*; this is the test of *reachability*,
and a cell can pass the first perfectly while failing the second. IF the row records that some write,
spawn, or call was refused, and the named command's only act is that same one → the cell is malformed.
**The remedy is the artifact that performs the act by hand — the emitted block, the exact bytes — never
the command that will re-attempt it.**

*Added 2026-08-07, from this repository's own queue. `Q-2` — three shipped hooks wired in no settings
scope — recorded a classifier refusal of a `.claude/settings.local.json` write, and its cell read
`/workforce hooks --execute, run by a human`. That command is literal, runnable, correctly named, owned
by the right procedure — **and its only act is the write the row records as refused.** A user running it
gets the identical refusal, having spent a gesture to rediscover a measured fact. `Q-3` named "the same
human settings write", which no file had ever written down. **Three rows, one refused act, and only one
of the three cells reached anything.** The rule above was satisfied by all three: it tests whether a
reader can type the cell, never whether typing it changes the tree.*

**Where several rows record the SAME refused act, they get ONE artifact and every cell points at it.**
Splitting one write into three gestures is the queue re-creating, at the remedy, the hand-back it exists
to prevent — and the user has to notice they are the same write before the first one fails.

### DISCHARGED INTO A DETECTOR — the third closure path, and its guard

**A row may be closed by moving its condition to a STANDING DETECTOR, and this is strictly better than
holding the row.** A queue row is a *remembered* fact, read only by whoever opens this file, and it can
outlive the thing it describes — which is why § The row nobody discharges has to exist at all. A
`verify` row is a *computed* fact, printed to whoever runs the command, every time, with its remedy, and
it cannot go stale because it is recomputed rather than recalled. This project prefers the counted line
to the written one everywhere else (`invariants.md` § The rule); the queue is not an exception.

**THE GUARD, and without it this is an escape hatch rather than a closure path:**

1. **The detector must EXIST and must be named in the closing note, by file and row.** Not "verify
   probably covers this."
2. **It must report the condition on EVERY run, including when clean** — a zero is a measurement,
   silence is not.
3. **It must name the remedy.** A detector that reports a state nobody can act on has moved the row, not
   discharged it.
4. **IF the detector does not exist, BUILD IT — and building it IS the discharge.** With its
   enforcement, in the same change.
5. **Say plainly that the underlying condition may still be true.** Closing the row changes where the
   fact lives, never whether it holds. A closing note that reads as "fixed" is a false report.

*Added 2026-08-07. Three rows on this repository recorded one settings write refused above the
permissions layer. **Attempting to close them is what revealed that two of the three had no detector at
all** — `audit-setup.md` Step 0.8 computes the required grant set and writes it, and nothing ever
checked that the write landed, so a refusal was invisible between audits for three consecutive runs.
Only the hooks row was already covered, by `verify`'s `ORPHANED`. **The rule is written from the
direction that found the gap: reach for this path and it will tell you what you have not built.***

**BLOCKING — a row may never be discharged by re-running the command that wrote it, unaided.** If the
cell names the same command with no changed precondition, the row is not deferred work — **it is a run
that stopped**, and the work belonged in that run (`conversion-taxonomy.md` § What succession does not
do). Every legitimate row names a precondition the run genuinely could not satisfy itself:

| Legitimate (two of the survivors, `procedures/discharge.md` § Classification) | Example |
|---|---|
| a fix **in another repository** | *"`wf-conform` false positive — `.censusignore` unread. Discharged by:* `/workforce dev verify, run in /home/you/lab/claude-workforce`*"* |
| a **measured host limit** the run hit and recorded, with its attempt count | *"canary UNAVAILABLE after two attempts"* |

**BLOCKING — a row about THIS project's own work may not survive to a next run.** The queue a run
closes with ends EMPTY but for the survivors `procedures/discharge.md` § Classification lists, and
each survivor names its precondition in its cell.
`carried N` and `decided-keep N` for the project's own work are the exact outcomes this forbids: a
run does not hand its own unfinished refinements to the next invocation of itself, and it does not
park a preference as a standing *"kept"* state. Anything the run can perform is performed this run;
anything it must decide is put to the user once and applied this run. A row in none of those
categories is not deferrable. It is work the run stopped short of, and it is drained to fixpoint
before the run closes.

**BLOCKING — an other-repository row names the repository's PATH and the command that closes it
THERE.** Not "upstream", not "the workforce distribution", not a prose sentence a reader has to
resolve: the absolute path of the repository that owns the defect, and the literal gesture run inside
it. The cell reads `/workforce dev <command>, run in <abs path>` — the same runnable-verbatim and
reach-the-tree tests every other cell passes, applied to the one category that leaves the tree.

*Added 2026-08-10, from the row in the table above. That example is not hypothetical — it is the
literal wording a real audit filed, and the rest of its report had to carry the repository path, the
reproduction, and the fix in PROSE for a human to read and act on. **The carve-out legitimises the
row and consumes nothing.** A citation nobody can execute is a description of where the work lives,
and the closing mechanism was a person noticing the paragraph and opening a session by hand — which
is a rule with a reader and no producer, in the one clause this queue keeps for the rows it cannot
drain itself. The remedy is the smallest thing that makes the citation act like every other cell:
somewhere to go, and something to type when you get there.*

**This is a shape rule, not a routing promise, and the distinction is the honest part.** Nothing in
this distribution reaches into another repository, and nothing here claims to: the upstream fix is
made by a human running that command in that tree. What the rule buys is that the row says *where*
and *what* rather than *roughly which project*, so the gesture is one paste instead of a
reconstruction. **The row is closed by the downstream run that RE-RUNS its own reproduction and
watches it pass** — never by an upstream report asserting the fix shipped, and never by a run
re-reading last run's wording. A row whose `Measured` evidence cannot be re-executed is malformed for
the same reason a bare flag is.

**AND THE ROW NAMES THE REPOSITORY, NOT THE CATEGORY — a preamble declaring the carve-out does not say
WHICH repository.** `wf-upstream` files a row into the workforce maintainer's inbox only when the row is
still open in its own queue and NAMES this distribution as where the fix lies: its repository or install
path (`odysseyalive/claude-workforce`, `~/.claude/skills/workforce/...`), a script it ships, or a
reference file it ships. The category in words — `upstream`, `another repository` — is not enough on
its own; it counts only under a declaration that names workforce as the repository ("a fix that lies in
another repository, the `workforce` distribution"). A row the project has already closed — a cell
opening `DISCHARGED`, a table headed `Closed row` — is never filed: its close is not a defect.
*Measured 2026-10-02: ten of the rows one project filed were taken on a declaration alone and not one
was workforce's — a credential in the project's own legacy web sources, an accessibility defect in a
plugin that is its own git repository, a package absent from a container image, a container that was
not running, two stale backup archives. Measured 2026-10-22 on the live inbox: 47 of 68 open rows were
no defect of this distribution — proposals their project had already discharged, a fix-list table,
fragments of a handbook line-count table, other trees' secrets and plugin code — every one matched
`loose`.* `wf-upstream --recheck
--execute` marks such already-filed rows `withdrawn`, with the reason, rather than resolving or deleting
them. A row owned by some other repository is still a legal survivor here; it routes to that
repository, which is what naming it is for.

**A ROW THE MAINTAINER RESOLVED REOPENS ONLY ON A NEW MEASUREMENT.** `wf-upstream` reopens a
resolved inbox row when this queue re-files it measured on a release newer than the one that
claimed the fix, and only then. Being newer is not enough: the queue must also postdate the close,
and the re-filing must say it was measured. It says so in one of three ways: the row's own text
changed since the close, its table header names the release (`Measured on 1.96.3 — evidence`), or
its section heading does (`re-measured against installed 1.96.3`). A row carried forward unchanged,
under a table and heading that name no release after the claimed one, leaves the close as it is,
whatever shape the queue uses. So a run that re-measures a resolved row and finds it still failing
writes that measurement into the row or files the row under a heading naming the installed release.
A run that did not re-measure it changes nothing.
*Measured 2026-11-29 on a business-site project, run `audit-20261129T180554Z` on 1.96.3: 12 rows resolved in
1.81.0 and 1.83.3 sat unchanged under 2026-10-03 to 2026-10-16 headings, none re-measured that run,
and every one printed `would reopen`.*

**A WANT OF THIS PROJECT'S OWN IS NOT A FIX IN ANOTHER REPOSITORY, even when the row names
workforce.** A feature or workflow change that serves this project's own job is built in this
project's own org (its principles, hooks and handbooks) and is drained here like any other row about
this project's work. A row goes to workforce only for a defect in a file it ships, or a gap every
project would hit. A want specific to one project becomes a workforce candidate only when a second
project independently hits the same thing. The rule is the same for an ask sent straight to a
maintainer session, which never passes through this queue (user, 2026-11-26: *"the toolkit isn't for
one-off jobs for specific projects."*). *Measured 2026-11-26: a film-studio project asked a maintainer
session, by peer message, to build an automatic profile-update hook out of one case in its own
workflow. The maintainer designed distribution-wide machinery for it before the user stopped it, and
that project's user ruled the hook local: "this project is unique."*

**BLOCKING — a settings or frontmatter write the auto-mode self-modification classifier refused is NOT
a host limit, and it is never queued as one.** The classifier sits above the permissions layer, so no
grant lifts it — but the write is not *unavailable*, it is only unavailable *to the agent*. A human runs
it out of band in one gesture, and `wf-settings-apply` is the artifact that performs it:
`! wf-settings-apply --root <abs> --execute --grants -` (or `--wire-hook <name>`, or `--automode`). So
the row is **DISCHARGED**: the remedy is emitted, the human runs it via `!`, and the run re-reads and
proceeds. It is never queued as a measured-limit row it re-hands every session. Until the human runs it,
the row is HELD (`procedures/discharge.md` § Classification, survivor 4). The only rows that survive as
host limits are the ones no human command can clear this side of the tree, `canary UNAVAILABLE` being
the type case. *Added 2026-08-08: three consecutive audits on an apps project categorised a
classifier-refused `settings.local.json` write as a "measured host limit" and handed the user a
copy-paste JSON block — the exact laundering this rule exists to stop. A refused write that a shipped
producer performs is a discharge, not a limit; the producer is the whole difference, and until
`wf-settings-apply` shipped there was none, which is why the analogy to `canary UNAVAILABLE` ever looked
sound.*

**BLOCKING — a host-limit row's attempt count is ≥ 1, and the attempt is of THIS row's own act.** A row
reading `Attempts: 0 separately; blocked by the same refusal measured at <other row>` has inherited a
verdict, and an inherited verdict is a **reading, not a measurement** — the identical rule `INV-SPAWN`
(row 13) states about the spawn capability and `INV-CANARY` (row 16) about a DEGRADED tier ceiling.
Two writes to one file are not one act: they differ in shape, in key, and in what a classifier sees.
**Zero attempts → the row is malformed → attempt it.** The attempt is the cheap half; it either
discharges the row or converts a plausible refusal into a measured one, and both outcomes beat a
backlog resting on an analogy. **A hand-back row a headless run held is not a host limit and needs
no inherited count:** the next interactive run re-attempts its write in Step 6b, and that attempt is
its reproduction (`procedures/audit/step-6b-discharge.md`, Settled here).

*Added 2026-08-07, from this repository's own queue. `Q-2` — the three shipped hooks are wired in no
settings scope — was categorised **measured host limit** on `Attempts: 0`, borrowed from `Q-1`'s
permissions write. The consequence was live and not hypothetical: `wf-protect-directives`, the hook
defending the user's first directive, and `wf-standing-request`, the sole carrier of the cold-reader
request since the evacuation deleted `CLAUDE.md`, both sat unwired behind a refusal nobody had asked
for. Every other rule on this page held — the category was real, the cell named a runnable command, the
arithmetic balanced. **The row was well-formed in every respect except that its premise was untested.***

**Two, and there used to be three.** *"A **user decision** this project has no standing to make"* was
the third, and it is now the `DECIDED` outcome in `procedures/discharge.md` — put to the user as one
consolidated prompt at the end of the run and acted on, never parked. The standing to make the decision
was never the problem; **the queue was where decisions went to not be made.** a business-site project closed
with two of them — whether a lint backlog is accepted, and whether three added deny rules stay — and
both are answerable in a sentence by the person who was sitting right there.

**And a row is never discharged by this run's own ORG, either.** The rule above says "the command that
wrote it"; the same run's newly hired employees are the same evasion one level down. *"Dispatching
`automation-engineer`"* names work this run could do — the employee's handbook is on disk, and
`platform.md` fact 3 delays **dispatch by name**, not the work (`procedures/discharge.md` § How the
work is dispatched). Two of a business-site project's six rows read exactly that way.

**And the precondition goes IN the cell.** `audit (re-run after the block is resolved)` is malformed —
it names the command but not what must change first, so a reader cannot tell whether re-running is
sufficient or futile. `audit, once <catalog> has a machine-owned region` is a row someone can act on.

*Added 2026-08-04. a business-site project closed a run whose queue held 9 rows, of which **5** named
`/workforce audit`, `/workforce verify`, `/workforce amend`, or `/workforce sweep` — the run's own
commands, in a later session, with no precondition that had changed. The queue was working exactly as
specified; what it was queueing was the run declining to finish.*

**`age` counts `/workforce` invocations, not days.** A backlog measured in wall-clock punishes a
project nobody touched for a fortnight and forgives one that ran forty commands past an open row. What
matters is how many chances to discharge it went by.

---

## Who writes rows

| Source | Trigger | `discharged by` |
|---|---|---|
| `amend`, `handbook`, `org index`, `checksums`, `org-chart-format` | `contract-stamp` ≠ recomputation → `CONTRACT-DRIFT` | `review <employee>` |
| `model-map` | a changed budget cell, one row per affected handbook | `model-map --execute` |
| `audit` Step 7 | canary `UNAVAILABLE` **after Step 6a's second attempt** — never after the first | `verify`, once the cause `INV-CANARY` named has changed |
| `audit` Step 0.7 | `catalog-unappendable` — the append was skipped because `<catalog>` is immutable end to end | `audit`, once the user opens a legal insertion point in `<catalog>` (a position outside every immutable span) — **the precondition, not just the command.** A missing machine-owned region is not this row: the append creates one |
| `hire` | a transaction that failed with ✗ | `hire <role>` |
| `amend` | `latency: pending-human-key` — suspended awaiting a human | `amend <target> --execute` |
| `review` | a `NEUTRAL` line owed an eval case (the ablation classifier, removed) | `evals <employee>` |
| `audit` Step 6b | a row **no other command owns** — work the run left undone | `discharge --execute`, except a survivor-3 row, whose cell is the form § Location and shape gives it: `audit, once the user lifts <rule> in <settings file>` |

**Adding a source means adding a row to this table in the same change.** A `queue` instruction with no
row here points at a queue that will not know what to do with it — which is the state this file was
written to end.

---

## How a row is discharged, automatically

Two halves, and both are needed. Either alone reproduces the failure.

### 1. Every command surfaces the backlog — nothing is forgotten

The provenance header (`procedures/verify.md` § Provenance header) carries one line, printed by every
command that prints the header, **always, including zero**:

```
deferred    <n> open · <m> aged past the threshold · oldest: <id> (<age> invocations)
```

A zero is a measurement. A missing line is silence, and silence reads as an empty queue
(`references/invariants.md` § The rule). This is why the count rides the *header* rather than a report
section: a user who runs only `roster` for a month still sees the backlog every time.

### 2. Every command drains its own rows at entry — nobody has to remember which

**At entry, before doing anything else, a command reads the queue and discharges every OPEN row whose
`discharged by` names that command.** `review` discharges queued reviews; `verify` discharges the
deferred canary; `model-map --execute` discharges queued frontmatter rewrites.

The user never has to know which command clears which row. They run the command they were going to run
and the backlog for it empties as a precondition.

**`discharge` is the drain for rows nobody else owns** (`procedures/discharge.md`). The two halves above
route a row to *its* command; they say nothing about a row addressed to no command at all, and that is
where a run's undone work accumulates — it is not queued *to* anything, so no entry-drain ever sees it.
`audit` runs `discharge` at Step 6b for exactly this population.

**A command NEVER discharges a row belonging to another command**, and this is the boundary that keeps
the mechanism honest rather than surprising. A `roster` that quietly ran three reviews would be doing
unrequested work under a read-only command, and `SKILL.md` § Display vs. Execute exists to prevent
exactly that. Surfacing is universal; acting is the owning command's alone.

**Discharge respects the command's own gates.** A queued `review` still runs `review`'s procedure in
full; a queued `model-map` still requires `--execute`. The queue decides *that* work happens, never
*how*, and it can never be a route around a gate — a row that would need one is escalated, not run.

---

## The row nobody discharges

The two halves above cannot make someone run a command. **A row whose discharging command is never
invoked is exactly the failure this file exists to fix**, so it is not left to fade:

| Age | What happens |
|---|---|
| 0–4 invocations | ordinary backlog; visible in the header, nothing else |
| **5+** | **AGED.** Escalated into the closing report of every command that prints one, as a standing finding naming the row, its age, and the literal command that would clear it |
| any age, on `audit` | an AGED row is reported in the Execution Summary beside the run's own findings — an audit that adds work to a backlog already stalled says so |

**An AGED row is never closed by recording it.** The user directive at `SKILL.md` § Directives —
*"Resolve all issues with pizazz"* — reads operationally as *a flag is not a fix*, and this is a place
that would otherwise become one. The dispositions are exactly three, matching the Failure-Attribution
Gate's: **discharged**, or **declined with a written reason in the row**, or **still OPEN and still
reported**. There is no fourth, and "acknowledged" is not one of them.

### What this honestly cannot do

It cannot run a command the user never runs. **Say so rather than implying a guarantee the runtime
will not keep** (`enforcement.md`). What it does guarantee is narrower and real:

| | |
|---|---|
| **guaranteed** | a deferred item is written down, counted on every surface, discharged automatically by the command that owns it, and escalated when it ages |
| **not guaranteed** | that the owning command is ever invoked |

Detection where prevention is impossible, stated plainly — the same posture the chain of command
takes, for the same reason.

---

## The run invariant

`INV-DEFERRED` (`references/invariants.md` row 12) counts **rows carried in, rows discharged, rows
decided, rows added, rows AGED**, printed by `audit` Step 7 whether or not any is nonzero:

```
INV-DEFERRED    3 carried · 1 discharged · 1 decided · 2 added · 0 aged
```

**`discharged` and `decided` are `INV-CLOSE`'s buckets** (`procedures/discharge.md` § Output), one
set of definitions: `discharged` is a row closed by the work, and `decided` is a `DECIDED` row whose
answer was applied this run. A row answered at the prompt counts under `decided` and never under
`discharged`, a rule-5 split row ratified or declined included. What `procedures/split.md` or the
reopened `DEF` then does is that answer's application. Here both count only queue rows, carried in or added. **`added` counts the rows this
run wrote to `deferred.md`** that were not carried in, a Step 6b checkpoint's included
(`procedures/audit/step-6b-discharge.md`, Settled here); a row closed before it was ever written is
no queue row and is counted by `INV-CLOSE` alone.

Under `--review` nothing is written, so the line counts what would happen, in
`procedures/discharge.md` § Output's buckets: `INV-DEFERRED    3 carried · would discharge 1 ·
would decide 1 · would add 2 · 0 aged`.

The numbers must balance against the queue on disk: `carried − discharged − decided + added` equals
the open count the header printed. **A run whose arithmetic does not balance has lost a row**, which is
the one failure mode a queue has, and it is reported rather than reconciled silently.
