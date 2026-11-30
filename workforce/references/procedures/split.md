# split — apply a split proposal the user ratified

High-risk; display by default.

```
/workforce split <ORG record> [--execute]            apply a proposed or ratified split
/workforce split <ORG record> --revert [--execute]   undo an applied split (§ Reverting)
```

Release-gate rule 5 (`SKILL.md` Off-the-Street Release Gate) stops amending a handbook after two
amendments fail on one section, and the main session files an `ORG` record with `**Trigger:**
split-proposal`. While that record is `proposed` or `ratified`, `wf-stamp` classes the handbook
`stopped` under an audit's authority (`--authority <run-dir>`). A report-mode `wf-stamp` run with no
authority shows it only as `UNRELEASED`, so outside an audit the record's own `**Status:**` line is
what says the handbook is stopped. This command writes the proposal's shape into the record, puts
it to the user, and applies it once ratified. It authors nothing itself: a new employee goes
through `hire.md`, a changed handbook through `amend.md`, and a handbook left with no job through
`retire.md`, each with its own gates.

Without `--execute` it runs Steps 1 and 2, prints the shape and the order of Steps 4 and 5, and
writes nothing. With `--revert` and no `--execute`, it prints what § Reverting would undo, each
amendment back to its before text and each hire it would retire, and writes nothing.

**Run outside an audit**, it mints its own run id, `split-<UTC>` (`procedures/org.md` rung 6b), and
writes its edges and probe directories under `.claude/workforce/work/split-<UTC>/` with the caller
`split`. It takes the backup a standalone hire or amendment takes before its first write
(`hire.md` § Preconditions, item 1; `procedures/backup.md`). Inside an audit it uses the audit's run
id, its caller `audit`, and the run's Step 0.2 backup.

Every write that sets the record's `**Status:**` to `declined`, `applied` or `reverted` also writes
`**Closed:** <UTC>`, read by `date -u +%Y-%m-%dT%H:%M:%SZ` (`personnel-templates.md` § ORG).
`wf-stamp` restarts rule 5's count at that time, and a closed record with no such line does not
restart it.

---

## Step 1. Read the record and its evidence

Resolve the record under `.claude/workforce/personnel/`. Refuse, naming the reason, when its
`**Trigger:**` is not `split-proposal`, or when its `**Affects:**` line names no registered
handbook. Without `--revert`, refuse when its `**Status:**` is `declined`, `applied` or `reverted`.
With `--revert`, refuse unless its `**Status:**` is `applied`: a `proposed` or `ratified` record
has nothing applied to undo, and a `declined` or `reverted` one is closed. A `--revert` reads
Step 1's evidence and the record's `## Application` table, then goes to § Reverting. The handbook that line must name
is the stopped one; a new employee the split hires is added to the line only at Step 6.

Then read, for the handbook it names:

- the handbook, whole;
- the verdicts that stopped it: the closed probe edges `*-to-probe-<name>[_<n>].spawn`, the
  section each `FAIL: ## <Heading>: <why>` names (`staging.md` § Phase B), and the probe reports;
- each `DEF` against it, the `escalated` one citing this record first, its question or failure
  verbatim;
- its amendment history: the `EMP` file's log and every `AMD` it cites, before and after text
  included. Two amendments that each rewrote the failing section and each failed are the evidence
  that the section holds more than one job.

## Step 2. Write the shape

Write one row per section that changes into the record's `## The Decision`, which for a
split-proposal holds this table and nothing else (`personnel-templates.md` § ORG):

| Section | Goes to | Why |
|---|---|---|
| `<heading>`, or the named steps of it | new employee `<name>` · existing employee `<name>` · cut to `<skill or principles>` · retire `<name>` | the evidence from Step 1 |

Each destination is decided the way `hire.md` Step 1 decides hire or extend:

- **A new employee** when the section is a different job, with its own output, its own notion of
  done and its own way of being wrong (`org-design.md` § What actually signals a department). Its
  check must be nameable, or it is not hired (`hire.md` § Initial roster, item 4). Its name follows
  `personas.md` § Name rules.
- **An existing employee** when that employee's scope already covers the work.
- **Cut** when the section is mechanism, which becomes a skill (`org-design.md` § Not every job
  needs an employee), or rare work, which goes to the General Operating Principles. The row names
  where it lands.

A section moves verbatim. Content is moved, never rewritten (`amend.md` Step 5). **An
`<!-- origin: user | immutable: true -->` span never moves** (`amend.md` Step 2): a section that
holds one stays in the stopped handbook, and the shape is drawn around it. A failing section never
stays as it is, because that is no split, so a failing section that holds such a span is a case
for the restructure below, not for a table.

**Nothing is left** when the rows move every job out of the handbook. For a tier-3 handbook that
is when no `## Procedure` item stays, because a tier-3 handbook with no `## Procedure` cannot pass
`wf-conform` or read `OK` in `wf-stamp`, so it is never narrowed to that. The table then ends with a
row retiring it. Set `**Blast radius:**` to the widest the rows reach.

**When the evidence shows one job written unclearly rather than two jobs**, write that in place
of the table, with the restructure the section needs, and recommend declining: a decline resumes
amending, and the restructure is that amendment.

A record already `ratified` with no table was ratified with no shape. Write the table and set
`**Status:**` back to `proposed`, so the user ratifies what will be applied.

## Step 3. Ratify or decline

The user decides once, in a chooser whose options carry the table's rows and name each retirement
the table makes. Outside an audit this command asks it. Inside one, Step 6b's one `DECIDED` prompt
asks it, and a headless run asks nothing and holds the row (`audit/step-6b-discharge.md`).

- **Ratify.** Set `**Status:** ratified` and sign KEY 2 in the record's Ratification table as
  `human:<user>` with the date. The ratification is the human key for every amendment and
  retirement Steps 4 and 5 make, because the table it ratified names each one, so it is `retire.md`'s
  explicit confirmation for each retirement it names, and the human key for an unmarked section the
  narrowing removes (`amend.md` Step 2). Their `AMD` records cite this record for it, and no second
  prompt goes out. It signs no key for a new employee: each hire is signed under `hire.md`'s own
  keys.
- **Decline.** Set `**Status:** declined` and `**Closed:**`. Each `DEF` citing this record goes
  from `escalated` back to `open`, and amending resumes at once, because `wf-stamp` no longer
  classes the handbook `stopped`. Inside an audit the main session dispatches the reopened `DEF` as
  a DEF unit in the same Step 6b fixpoint (`procedures/audit.md` § Handing a unit to a Lead), and
  outside one this command runs `amend.md` with that `DEF` as the trigger. Stop here.

## Step 4. Apply: the receivers first

The backup state must be known before the first write (above). The receivers go first so that
each job is reachable by one path or by two, never by none (`hire.md` § Transaction Order):

1. **Each new employee** through `hire.md` Steps 2 to 5: staged, stamped at T1, probed under Phase
   B, and registered only after a PASS. Its `## Procedure` is the moved section verbatim, so
   `hire.md`'s recruiting is skipped for it (`hire.md` Step 3). Hire's Step 5 `ORG` record for the
   change is this record, and no second one is filed. **A split hire whose probe FAILs is fixed in
   this run through `hire.md`'s own fix path** (`hire.md` § Initial roster, item 5), before
   registration, and never through `amend.md`, which cannot amend an unregistered handbook. If its
   probe fails twice on one section, the shape was wrong, and the split is reverted (§ Reverting), and
   no `ORG` record is filed for the unregistered handbook.
2. **Each existing receiver** through `amend.md` Steps 1 to 7. The trigger is the `escalated` `DEF`
   together with this record, and the `AMD` adds the moved section. The receiver is re-probed,
   released, and restamped under its `AMD`.

Inside an audit, a receiver that has a Lead is amended by that Lead as the unit `splitr-<receiver>`,
and a new hire is the main session's own act under the same label (`procedures/audit.md` § Who
runs what).

As each receiver releases, add a row to the record's `## Application` table: the target, the
procedure, its record, and the verdict that released it.

A receiver that is HELD or `UNAVAILABLE` at the end of this run stops the application at this
step: the stopped handbook is not narrowed, the record stays `ratified`, and the row names what
holds the receiver. An existing receiver itself stopped under rule 5 reverts the split instead
(§ Reverting). The receivers already released stay: the moved job then has two paths, which is
safe. The next run resumes from the `## Application` table.

## Step 5. Apply: narrow or retire the stopped handbook

This step starts only when every receiver has released.

- **Something is left:** `amend.md` Steps 1 to 7, inside an audit as the unit `splitn-<stopped>`.
  The trigger is the `escalated` `DEF` together with this record. The `AMD` removes exactly the
  rows' sections, and nothing else. An unmarked section may be removed only because the ratified
  table names it; that ratification is the human key (`amend.md` Step 2). Then the handbook is
  re-probed under Phase B, released on a PASS, and restamped under its `AMD`.
- **Nothing is left:** `retire.md`, with its blast radius, its backup and its disconnect-then-delete
  order. The ratification that named the retirement is the confirmation `retire.md` asks for.

A FAIL on the narrowed handbook's re-probe opens a `DEF` and an amendment through `amend.md`, as
any FAIL does. A second amendment failing on the same section shows the shape was wrong, and the
split is reverted (§ Reverting).

## Step 6. Close

Write these into the record in one write:

- `**Status:** applied` and `**Closed:** <UTC>`;
- the new employees appended to `**Affects:**`. They go in now, because while the record is
  `ratified` `wf-stamp` classes every name on that line `stopped`;
- KEY 1 signed `workforce:split`;
- the Chart & Index boxes checked after `org index` and `org embed` have run.

Each `DEF` citing this record goes from `escalated` to `amended`, citing the narrowing `AMD` (or
the retirement) and this record. Inside an audit these `ORG` and `DEF` writes land after the
pass's `org index`, so they owe the `org index` → `org embed` → `wf-claude-md` → `checksums`
rerun once more before the closing `verify`, and the pass holds for it
(`audit/step-6b-discharge.md`, Settled here).

Then check that the handbook is no longer stopped or held. Inside an audit, read the run's own
classes, a report that writes nothing:

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-stamp" --root <absolute path> --restamp --authority .claude/workforce/work/<run-id>
"$WF/bin/wf-org-chart" --root <absolute path>
```

Its `LEFT UNSTAMPED` line must name neither the narrowed handbook nor any receiver under `stopped`
or a `held:*` class. Outside an audit, `wf-stamp` has no run to read, so check the record itself:
its `**Status:**` reads `applied`, and `wf-stamp --root <absolute path>` shows no `UNRELEASED` for
them. Either way, the narrowed handbook and every receiver must read `OK` in `wf-stamp` and `PASS`
on their chart `Release:` lines.

## Reverting

The split is reverted when a receiver's own procedure ends it for good, which shows the shape was
wrong: a new employee's probe fails twice on one section (Step 4), an existing receiver is itself
stopped under rule 5, or the narrowed handbook's second amendment fails on one section (Step 5).
It is also reverted when the user asks to undo an applied split: that is `/workforce split <ORG
record> --revert`, on a record whose `**Status:**` is `applied` (Step 1). Undo what landed, in the
reverse of the `## Application` table's order, through the procedure that landed it:

- each changed handbook, the narrowed one included, is amended back to its `AMD`'s verbatim before
  text through `amend.md`, with this record as the trigger (`amend.md` Step 1);
- each new employee that was registered is retired through `retire.md`, and only with the user's
  own explicit confirmation for that retirement, because the ratification named retirements of
  the stopped handbook, never of a hire.

Then set `**Status:** reverted` and `**Closed:** <UTC>`, and reopen the existing `DEF` citing this
record, `escalated` back to `open`: the reverted handbook's re-probe verdicts count against that
`DEF`, and no new one is opened for them. Amending the original handbook resumes, since `wf-stamp`
releases a reverted record, and rule 5 counts only the amendments after the `**Closed:**` time, so
the next two amendments that fail on one section file a new proposal.

## Inside an audit

- **Steps 1 and 2** run when the main session files the record (`procedures/audit.md` § Handing a
  unit to a Lead, "A failed re-probe"), so Step 6b's prompt carries the shape.
- **Step 3** is that prompt. Either answer counts the row `decided`; what follows is that answer's
  application.
- **Steps 4 to 6** are a Step 6b repair, finished inside the same fixpoint once the user ratifies,
  never left to a later command. Step 6b runs this procedure as it runs any procedure another
  command owns (`audit/step-6b-discharge.md`, Settled here). An amendment of an IC that has a Lead
  goes to that Lead as a unit, labelled `splitr-<receiver>` or `splitn-<stopped>`,
  `audit/step-6b-discharge.md` as its step file. The main session makes the hire and writes the
  `ORG` and `DEF` records.
- **A ratified record carried in from an earlier run** has nothing to ask, so its Steps 4 to 6 run
  in any audit, headless included.
- **The pass's writes owe the rerun** of `org index`, `org embed`, `wf-claude-md` and `checksums`,
  because they reach handbooks, personnel records and the chart, and Step 6's late writes owe it
  once more (Step 6).
