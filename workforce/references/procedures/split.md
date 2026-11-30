# split — apply a split proposal the user ratified

High-risk; display by default. `/workforce split <ORG record> [--execute]`

Release-gate rule 5 (`SKILL.md` Off-the-Street Release Gate) stops amending a handbook after two
FAILs on one section, and the main session files an `ORG` record with `**Trigger:** split-proposal`.
While that record is `proposed` or `ratified`, `wf-stamp` classes the handbook `stopped`. This
command writes the proposal's shape into the record, puts it to the user, and applies it once
ratified. It authors nothing itself: a new employee goes through `hire.md`, a changed handbook
through `amend.md`, and a handbook left with no job through `retire.md`, each with its own gates.

Without `--execute` it runs Steps 1 and 2, prints the shape and the order of Steps 4 and 5, and
writes nothing.

---

## Step 1. Read the record and its evidence

Resolve the record under `.claude/workforce/personnel/`. Refuse, naming the reason, when its
`**Trigger:**` is not `split-proposal`, when its `**Affects:**` line names no registered handbook,
or when its `**Status:**` is `declined`, `applied` or `reverted`.

Then read, for the handbook it names:

- the handbook, whole;
- the verdicts that stopped it: the closed probe edges `*-to-probe-<name>[_<n>].spawn` of the run,
  the section each `FAIL: <section heading>: <why>` names (`staging.md` § Phase B), and the probe
  reports;
- each `DEF` against it, the `escalated` one citing this record first, its question or failure
  verbatim;
- its amendment history: the `EMP` file's log and every `AMD` it cites, before and after text
  included. Two amendments that each rewrote the failing section and each failed are the evidence
  that the section holds more than one job.

## Step 2. Write the shape

Write one row per section that changes into the record's `## The Decision`:

| Section | Goes to | Why |
|---|---|---|
| `<heading>`, or the named steps of it | new employee `<name>` · existing employee `<name>` · cut to `<skill or principles>` | the evidence from Step 1 |

Each destination is decided the way `hire.md` Step 1 decides hire or extend:

- **A new employee** when the section is a different job, with its own output, its own notion of
  done and its own way of being wrong (`org-design.md` § What actually signals a department). Its
  check must be nameable, or it is not hired (`hire.md` § Initial roster, item 4). Its name follows
  `personas.md` § Name rules.
- **An existing employee** when that employee's scope already covers the work.
- **Cut** when the section is mechanism, which becomes a skill (`org-design.md` § Not every job
  needs an employee), or rare work, which goes to the General Operating Principles. The row names
  where it lands.

A section moves verbatim. Content is moved, never rewritten (`amend.md` Step 5), and an
`<!-- origin: user | immutable: true -->` span moves whole, markers included, or stays. A
failing section never stays as it is, because that is no split. When every job leaves the
handbook, the table ends with a row retiring it. Set `**Blast radius:**` to the widest the rows
reach.

**When the evidence shows one job written unclearly rather than two jobs**, write that in place
of the table, with the restructure the section needs, and recommend declining: a decline resumes
amending, and the restructure is that amendment.

A record already `ratified` with no table was ratified with no shape. Write the table and set
`**Status:**` back to `proposed`, so the user ratifies what will be applied.

## Step 3. Ratify or decline

The user decides once, in a chooser whose options carry the table's rows. Outside an audit this
command asks it. Inside one, Step 6b's one `DECIDED` prompt asks it, and a headless run asks
nothing and holds the row (`audit/step-6b-discharge.md`).

- **Ratify.** Set `**Status:** ratified` and sign KEY 2 in the record's Ratification table as
  `human:<user>` with the date. The ratification is the human key for every amendment and
  retirement Steps 4 and 5 make, because the table it ratified names each one. Their `AMD` records
  cite this record for it, and no second prompt goes out. It signs no key for a new employee: each
  hire is signed under `hire.md`'s own keys.
- **Decline.** Set `**Status:** declined`. Each `DEF` citing this record goes from `escalated`
  back to `open`, and amending resumes, because `wf-stamp` no longer classes the handbook
  `stopped`. Stop here.

## Step 4. Apply: the receivers first

The backup state must be known before the first write (`hire.md` § Preconditions, item 1).
Inside an audit, the run's Step 0.2 backup is that state. The receivers go first so that each job
is reachable by one path or by two, never by none (`hire.md` § Transaction Order):

1. **Each new employee** through `hire.md` Steps 2 to 5: staged, stamped at T1, probed under Phase
   B, and registered only after a PASS. Its handbook carries the moved section verbatim. Hire's
   Step 5 `ORG` record for the change is this record, and no second one is filed.
2. **Each existing receiver** through `amend.md` Steps 1 to 7. The trigger is the `escalated` `DEF`
   together with this record, and the `AMD` adds the moved section. The receiver is re-probed,
   released, and restamped under its `AMD`.

As each receiver releases, add a row to the record's `## Application` table: the target, the
procedure, its record, and the verdict that released it.

A receiver that is HELD or `UNAVAILABLE` at the end of this run stops the application at this
step. One stopped under rule 5 reverts it instead (§ Reverting). The stopped handbook is not narrowed,
the record stays `ratified`, and the row names what holds the receiver. The receivers already
released stay: the moved job then has two paths, which is safe. The next run resumes from the
`## Application` table.

## Step 5. Apply: narrow or retire the stopped handbook

This step starts only when every receiver has released.

- **Something is left:** `amend.md` Steps 1 to 7. The trigger is the `escalated` `DEF` together
  with this record. The `AMD` removes exactly the rows' sections, and nothing else, then the
  handbook is re-probed under Phase B, released on a PASS, and restamped under its `AMD`.
- **Nothing is left:** `retire.md`, with its blast radius, its backup and its disconnect-then-delete
  order. The ratification is the confirmation `retire.md` asks for.

A FAIL on the narrowed handbook's re-probe opens a `DEF` and an amendment through `amend.md`, as
any FAIL does. A second FAIL on the same section shows the shape was wrong, and the split is
reverted (§ Reverting).

## Step 6. Close

Write these into the record in one write:

- `**Status:** applied`;
- the new employees appended to `**Affects:**`. They go in now, because while the record is
  `ratified` `wf-stamp` classes every name on that line `stopped`;
- KEY 1 signed `workforce:split`;
- the Chart & Index boxes checked after `org index` and `org embed` have run.

Each `DEF` citing this record goes from `escalated` to `amended`, citing the narrowing `AMD` (or
the retirement) and this record. Then check that the handbook is no longer stopped or held:

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}"
"$WF/bin/wf-org-chart" --root "${CLAUDE_PROJECT_DIR:-$PWD}"
```

The narrowed handbook and every receiver must read `OK` in `wf-stamp`, with no `UNRELEASED`, and
read `PASS` on their chart `Release:` lines.

## Reverting

The split is reverted when a receiver's own procedure ends it for good, which shows the shape was
wrong: `hire.md` marks a new employee ✗, a receiver is itself stopped under rule 5, or the
narrowed handbook fails twice on one section (Step 5). It is also
reverted when the user asks to undo an applied split. Undo what landed, through the procedure that
landed it:

- each changed handbook, the narrowed one included, is amended back to its `AMD`'s verbatim before
  text through `amend.md`, with this record as the trigger;
- each new employee is retired through `retire.md`.

Then set `**Status:** reverted`, and move each `DEF` citing this record back to `open`. Amending the
original handbook resumes, since `wf-stamp` releases a reverted record, and the next two FAILs on
one section file a new proposal.

## Inside an audit

- **Steps 1 and 2** run when the main session files the record (`procedures/audit.md` § Handing a
  unit to a Lead, "A failed re-probe"), so Step 6b's prompt carries the shape.
- **Step 3** is that prompt.
- **Steps 4 to 6** are a Step 6b repair, finished inside the same fixpoint once the user ratifies,
  never left to a later command. Step 6b runs this procedure as it runs any procedure another
  command owns (`audit/step-6b-discharge.md`, Settled here). An amendment of an IC that has a Lead
  goes to that Lead as a unit, `audit/step-6b-discharge.md` as its step file. The main session
  makes the hire and writes the `ORG` and `DEF` records.
- **A ratified record carried in from an earlier run** has nothing to ask, so its Steps 4 to 6 run
  in any audit, headless included.
- **The pass's writes owe the rerun** of `org index`, `org embed`, `wf-claude-md` and `checksums`,
  because they reach handbooks, personnel records and the chart.
