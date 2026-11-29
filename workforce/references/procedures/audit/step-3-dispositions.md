# audit — Steps 3, 3a and 3b: dispositions, the Conversion Department, datasets and connections

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session. It spawns the disposition panel and the Conversion Department's
  three roles (`content-classifier`, `provenance-analyst`, `conversion-auditor`) as plain subagents
  and writes each `.spawn` edge just before the spawn.
- **Reads:** every skill, `conversion-taxonomy.md`, `conversion-department.md`, Step 0.7's
  succession marker and preflight states, Step 1b's hook census and `census.json`, and the MCP
  servers the host has configured.
- **Writes:** `.claude/workforce/dispositions.md`, whole, one row per skill; the connections list
  in `org-config.md`; and each data skill's missing `## Seed` or `## Schema`, appended. Under
  `--review`, nothing.
- **Waits for:** Steps 1b and 2.
- **Runs beside it:** Step 1's early dispatches.
- **Asks the user:** nothing. Content whose ownership is unclear goes to the Conversion Department,
  which files a `DEC` for what it cannot settle. The active connection probe runs only when the
  user's own request opted in; it is never asked.
- **Owes the release gate:** no probe of its own. `INV-BATCH` counts the probes the conversion batch
  will owe at Step 6.
- **Settled here:** Steps 3 and 3a run in BROWNFIELD only. Step 3b runs in every mode: its text
  reports "for both modes", and Step 4 cannot assign an owner to a dataset nobody found.

---

## Step 3 — Dispositions (panel) — BROWNFIELD ONLY

Skipped entirely in greenfield: there is nothing to classify, and that is not a finding.

Assign every existing skill exactly one disposition per `references/conversion-taxonomy.md`. **Test for
ORCHESTRATOR before CHARTER** — a dispatcher looks like several actors from outside.

**Apply the removal test, and print the ORCHESTRATOR count with its fraction of the library.** *Delete
the spawn — is there still a skill?* Yes → CHARTER, and the agent it spawned is the IC. A skill is not
an orchestrator because its pipeline contains an agent.

> `ORCHESTRATOR  2 of 45 (4%)`

**A count above roughly a fifth of the library is the tell that the removal test was not applied**, and
the run says so rather than reporting it as a considered result. Measured on the first real target: the
prior wording — *"spawns subagents as a designed step"* — put **30-plus of 45** in this row, every one
of them correct against the rule as written. Because ORCHESTRATOR survives succession, that froze the
library *independently* of the succession marker, and it read as a deliberate decision with a reason
per skill.

**Branch on the succession marker Step 0.7 read** (`conversion-taxonomy.md` § SUCCESSION). Under
`none` this is the coexistence pass and rules 3 and 7 refuse as written. Under `declared` those two stand
down and most one-actor workflows become eligible — but **five refusals survive, not four**:
ORCHESTRATOR, rule 4, rule 1, rule 6, **and rule 2** (`conversion-taxonomy.md` § What still refuses).
So **succession is never "convert everything"** and a report implying it is wrong.

Rule 2 was missing from this list and from `org-config.template.md` while the taxonomy called the list
"the point" of its section — a run reading either restatement would have converted a skill whose
imperative content sits only inside an immutable span.

**Under `declared`, count the batch, print `INV-BATCH`, then execute all of it.** Dozens of conversions
each carrying a cold probe draw on the session spawn cap (`platform.md` fact 8) — so print the four
numbers that decide it (cap · spent · headroom · batch cost) and run the batch in this run.
**`INV-BATCH` is the whole gate; there is no session split** (`conversion-taxonomy.md` § What succession
does not do). Where headroom is genuinely short, narrow the concurrent wave — conversions are sequential
transactions, so the batch never touches the concurrency cap.

*Retracted 2026-08-04: this read "where it will not fit in one session, say so and split." It named no
threshold, so "will not fit" was never computable and the cautious reading — stop — won every time.*

**Report dispositions with reasons. A conversion count is not a success metric.** An audit that
converts two skills, correctly leaves fifteen alone, and hires three employees the skills never covered
is a better audit than one that converts seventeen.

**WRITE THEM DOWN. Reporting is not recording.** Every skill's disposition and its one-line reason go to
`${CLAUDE_PROJECT_DIR}/.claude/workforce/dispositions.md`, rewritten whole on each audit — **one row per
skill, every skill, including the ones nothing happened to.**

```markdown
# Dispositions — <project>, audit <run-id>, <date>

| Skill | Disposition | Why | Preflight state |
|---|---|---|---|
| `<generator>`   | ORCHESTRATOR | removal test: minus its agents nothing remains | foreign-owned (owns N) |
| `<skill-a>`     | RETAIN r7    | generated by `<generator>`; succession not declared | foreign-owned |
| `<skill-b>`     | SPLIT        | workflow plus a tracked dataset | — |

45 skills · 2 ORCHESTRATOR · 41 RETAIN · 1 SPLIT · 1 PROMOTE · 0 CHARTER · 0 ADOPT
Sum 45 of 45. ✓
```

**Under `--review`: print the table, write no file.** The analysis is the point and it costs the same
either way; only the write is withheld.

**This is the run's most expensive analysis and it was the only one thrown away.** Step 3 plus the
Conversion Department is one classifier pass per skill, and until 2026-08-03 every verb here was
*report* or *print* — so on the first real audit, 45 dispositions were computed and **two** survived,
as ORCHESTRATOR rows in the chart. The other 43 existed only in terminal scrollback. The chart then
told its reader to *"see the Dispositions section of the run report"*, which was not a file.

Three things follow, and each is a reason on its own:

- **A later reader cannot ask why.** "Why was `/<some-skill>` left alone?" has no answer on disk, so the next
  audit re-derives it and may answer differently with nothing to compare against.
- **The arithmetic becomes uncheckable.** The sum-to-total rule exists because a mismatch is how a
  preflight state gets pasted in as a disposition — the defect of 2026-07-29. A number printed once and
  discarded cannot be re-checked.
- **`verify` has nothing to reconcile.** A skill that appears or disappears between audits is invisible
  without a prior list.

**Print the disposition arithmetic, and make it balance.** Dispositions partition the skills, so the counts
sum to the skill total — state both and let the reader check. The Step 0.7 preflight states are annotations,
not dispositions (`conversion-taxonomy.md` § The dispositions), so they render in a separate table and are
never added to that sum. A sum that overshoots means a state was pasted in as a disposition row; that is
what happened on 2026-07-29, and the arithmetic is what exposes it.

**Then annotate what the new org made redundant** (`conversion-taxonomy.md` § SUPERSEDED) — a finding,
never a removal, and where a persona collides the org redraws its own rather than touching the other
side.

**And join the Step 1b hook census against the dispositions.** A hook whose command resolves into a skill
the run will sweep becomes dead wiring the moment the sweep lands. Name the event, the hook path, the
skill, and its **criticality**.

**A load-bearing hook is a reason to relocate, not to abandon.** Its script is working machinery, not
scaffolding (`legacy-markers.md` § Disposition by category): it survives, re-owned by the data skill that
inherits the dataset it guards, with its registration rewritten **in the same transaction as the move**.
Rewriting a registration is the one exception to "report, never rewire" — and it is not a rewire, it is
carrying an existing wire to where its script now lives.

### Step 3a — Convene the Conversion Department

Dispositions above decide what each *skill* becomes. This decides what each **block inside it** becomes,
and it is the step that makes conversion possible on a library with unmarked content.

**Full method: `references/conversion-department.md`.** Three roles, run as a pipeline — never as a
voting panel, which measured worse upstream.

| Order | Role | Definition |
|---|---|---|
| 1 | function, per block | `workforce/agents/content-classifier/AGENT.md` |
| 2 | ownership, directive-shaped blocks only | `workforce/agents/provenance-analyst/AGENT.md` |
| 3 | fidelity, after a handbook exists | `workforce/agents/conversion-auditor/AGENT.md` |

**Each is invoked by reading its definition and passing the body as the task prompt** — a shipped
`AGENT.md` is a prompt template, not a registered agent, and cannot be spawned by name
(`references/staging.md` § The same constraint applies). **Read the whole file**: the four-part contract
is what keeps the role from drifting, and a caller that pastes half of it gets a drifting agent with
nothing reporting the drift.

Order matters and is not a preference. Function first, because three of four destinations do not depend
on authorship — so the work moves before the harder question is asked, and most blocks never reach it.

**Gate before any of it: marker pairing.** A file whose markers do not balance is excluded from
extraction and from the sweep until a human resolves it (`legacy-markers.md` § Pairing is verified).
Measured on the first real target: 5 unpaired findings across 3 skills.

Report from this step: blocks by destination, `EMBEDDED:` totals from every `SCAFFOLDING`
classification, and the provenance outcome counts — `USER` / `GENERATOR` / `IMMATERIAL` / `UNRESOLVED`,
separately.

## Step 3b — Datasets and connections

Two censuses that decide what the org can actually reach. Both run before Step 4 assigns owners, because
an owner cannot be assigned to a dataset nobody found.

### Datasets — enumerate, then classify by exclusion

Every persistent-state file gets a **data skill** and exactly one owner (`data-skills.md`) — **except
two classes the census already flags and nothing was reading.**

| Class | Why it is not a data skill | What happens instead |
|---|---|---|
| **credential-shaped** — `.env`, `*token*`, `*secret*`, `*-key*` | a data skill declares a schema, an owner, and a git policy for something that must never be archived or committed. Wrapping a secret in one is the opposite of handling it | **report it by path, own nothing.** Secret handling is the user's |
| **host-local sentinel** — a dotfile cache, `-ts`, `acked`, `pending` | a data skill asserts durability and an owner for a file whose whole nature is that it is disposable and machine-specific | report it as disposable; it is not migrated, not owned, not backed up |

**The census has carried `credential_shaped` and `host_local_sentinel` on every dataset record from the
start, and no rule read either one.** Measured on fixture `f11`: 7 state files, of which 2 are flagged —
so a run following this step literally would have proposed a data skill for a `.env.example` and for a
`.seen-cache`. The flags were right; they were decorative.

**Report both populations and the subtraction**, never a single number:

```
Datasets   7 state files · 5 warrant a data skill · 1 credential-shaped · 1 host-local sentinel
```

A bare "7 datasets" and a bare "5 datasets" are both wrong — the first proposes owners for a secret,
the second silently drops two files from the accounting.

**And a third population: AMBIGUOUS — name-matched inside an instruction directory.** `references/` is
grounding-library territory by convention, and the state-name heuristic wins over it. Measured on the
real target: `references/procedures/ledger.md`, whose first line is *"## Ledger Command Procedure"*, is
classed as data — so this step would propose a schema, an owner and a git policy **for a procedure
document**, and a data skill's contents never move.

**Over-inclusion stays**, because the census guards against data loss and under-inclusion is the
expensive error. What must not stay is the silence: report these separately and let a human resolve
them. A data skill appearing for prose is a misclassification nobody chose.

**Do not scan for files that look like data.** That was the first design and it failed the way this kind
of design always fails: it found what it already knew to look for. State hides under at least five
conventions — a `data/` directory, the skill root, inside `references/`, a purpose-named directory
(`ledger/`, `scans/`, `corpora/`), and dotfiles — and a dataset with an unusual name in an unusual place
is invisible to a matcher. The number produced this way is the one guarding against data loss, so its
false negatives are the expensive kind.

**Enumerate every file under the skills tree and give each one a category. The residual must be zero.**

| Category | What it is | Disposition |
|---|---|---|
| **policy** | `.gitignore`, `.gitattributes` | **never moved.** The only declaration of whether a dataset is disposable |
| **instruction** | `SKILL.md`, `AGENT.md`, reference prose | converts or is deleted |
| **code** | `scripts/`, `hooks/`, any executable | **survives, path unchanged** |
| **state** | everything an org must not lose | gets a data skill and an owner |
| **sidecar** | predecessor integrity stamps | scaffolding; orphaned when its generator goes |
| **UNCLASSIFIED** | matched none of the above | **a finding.** Reported by name, never dropped |

**A nonzero residual is not a failure of the project — it is the census telling you its categories are
incomplete.** Run against the first real target, the residual surfaced two blind spots at once:
integrity sidecars, and reference prose living at the skill root rather than under `references/`. Both
had been silently counted as data, inflating the dataset total by more than half.

Report `N files accounted · M unclassified` as **`INV-CENSUS`**. Coverage as a count, never a bare "clean."

For each dataset, record what the skill will need: schema, current git disposition, **the file its
ignore rule lives in**, and every script or hook that reads or writes it. The ignore rule matters most
and is easiest to miss — it is the only declaration of whether a dataset is disposable, it is routinely
spread across several files, and none of them is the skill.

**The data does not move** (`data-skills.md` § The data never moves). This census describes; it never
relocates.

Report, for both modes: datasets found, datasets with an owner, datasets **without** one. An unowned
dataset is a finding, not a tolerable state.

**Maintainers, in the same pass.** Every script this census found under `code` that reads or writes a
dataset is an **existing maintainer** — re-owned, never rewritten (`legacy-markers.md` § Disposition by
category). Run its negative test once, because that is the only way to learn what an inherited validator
actually rejects rather than what its skill claimed; where the two differ, the finding is a `DEF`
against the data skill, never a `PERF` against anyone.

Then classify each dataset's invariants (`data-skills.md` § Invariants). A `mechanical` invariant with
no existing maintainer is a **candidate**: report it with the script that would be written, and author
it only under `--execute`. Report the candidate count **before** executing — a converted project can
present dozens, and each is new executable code in a tree the user owns.

**A data skill missing a required contract section is completed here, in this run.** `wf-conform` fails
every data skill that lacks one of `data-skills.md` § Required sections, and that row stays blocking. So
for each data skill it names (`data skill carries every required section`), draft each missing section
**from the skill's own data**, never from a template. Write `## Seed` as the literal bytes of an empty
instance, in the shape the existing records take. Write `## Schema` from the files as they are, field by
field. Then **append** the section to the skill's `SKILL.md` under `--execute` (under `--review`, print
it and write nothing), and leave every existing byte where it was. Step 6 writes it in its `data skills`
slot. `personnel-ledger` is workforce's own companion and is completed from shipped source by `wf-companion`
at Step 4 (`audit-setup.md` § Three states), not here. *Added 2026-09-15: pythom-space's `email` and `quo`
each lack `## Seed`, and before this nothing in the audit said whose work that was.*

### Connections

Enumerate the MCP servers and connectors the host **actually has configured**, and write the list into
`org-config.md` — **or, under `--review`, print it and write nothing.**

- **Grant only what is present.** A grant naming an absent server fails *silently* — tool search returns
  nothing, the employee reports no capability, and the run looks clean. Refuse the grant instead, and
  report it.
- **Report what an employee wanted and could not have.** "This employee needs a calendar connection you
  have not configured" is a correct and useful output. A grant that resolves to nothing is not.
- **Never fabricate a connection or claim an untested one works.** The audit may scaffold the *shape* — a
  named environment key, a documented setup step — and say what the user must supply.

**Passive by default.** The census reads configuration; it does not call anything. A survey step must
not send outbound traffic to a mail, billing, or calendar account as a side effect of being run.

**An active probe is available on explicit opt-in** — one call per server — because *configured but
broken* is a real state that reading configuration cannot detect. Opt-in, never inferred, and never
during a `--quick` run.
