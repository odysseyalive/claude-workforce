# amend — change a handbook or a data skill, with two keys

**The only path by which a handbook's text or a data skill's schema changes.** Strict execution and
instant amendment are one invariant: an employee never works around its handbook, and a wrong handbook
changes immediately.

`/workforce amend [target] [--execute]` — writes an `AMD`, then the target.

**A data skill amends by the same two keys**, and for a sharper reason than a handbook: its schema is a
contract several employees read, and a unilateral change to it breaks readers that never saw the change.
The Records Owner drafts; its Lead holds the second key (`records-ownership.md`).

**Amending a schema is not amending the data.** The schema describes; the data is whatever the owner has
written. An amendment that would invalidate existing rows says so explicitly and states the migration —
never leaves the two silently disagreeing.

---

## Step 1 — Establish the trigger

Every amendment cites one: a `PERF`, a `DEF`, an `RFI`, an ablation result, an audit finding, or an
`ORG` record for a split's narrowing or its revert (`procedures/split.md`).
**An amendment with no trigger is not an amendment; it is an edit** — and edits to a released
handbook without a recorded cause are how orgs drift.

**The cited record must exist and be readable at the path cited.** Resolve it before writing anything;
a citation that resolves to nothing is indistinguishable from no citation, and it is worse, because it
reads as evidence. IF the record cannot be resolved → STOP and report the unresolved ID rather than
proceeding on the citation's presence. An audit Step 6-K trigger is `audit` and quotes the memory
row's label and its file path, or for a row from recalled memory, the rule's text
(`audit/step-6-k-memory.md`); that quote is the record, and it resolves when the file holds the row.

**An amendment that ADDS a section answers one more question, in the record:** *what would this have
prevented?* Name the failure, from the trigger. An addition that cannot name one is the anti-bloat
case, not an amendment — route it to the General Operating Principles per the Failure-Attribution Gate
clause 8 (`SKILL.md`), as one entry in `principles.md` § Entry shape, and let recurrence promote it
later. Rewrites, deletions, and clarifications are exempt: only *new* content pays this, because only
new content is paid for on every future spawn.

## Step 2 — Classify the region

| Region | May be |
|---|---|
| `<!-- origin: workforce \| modifiable: true -->` | rewritten |
| unmarked hand-authored | **appended to only**; requires the human's key (Step 4). One exception: a split's narrowing removes a section the user's ratified shape table names, and the ratification is the human key (`procedures/split.md` Step 5) |
| `<!-- origin: user \| immutable: true -->` | **REFUSED.** Never reworded, reordered, summarized, or moved |
| **any other `origin:` value** — a marker some *other* tool owns | **REFUSED, and reported.** Machine-owned, but not ours |

An amendment whose edit span intersects an immutable block downgrades to FLAG-ONLY regardless of what
else it would have done.

**The fourth row is not a technicality.** `modifiable: true` is a statement about who may rewrite the
block, not an invitation to whoever reads it — a foreign marker means another generator will rewrite
that span on its own schedule, so an amendment there is overwritten without warning and the two tools
fight over one file forever. The live case: `e2e-proof-mcp`'s `suite_scaffold` writes
`.claude/skills/test-suite/` with `<!-- origin: e2e-proof-mcp suite_scaffold | modifiable: true -->`,
and `suite_scaffold --force` rewrites the whole span. A suite scaffolded before the server's rename
carries `<!-- origin: playwright-mcp suite_scaffold | modifiable: true -->`; both are the same owner. Match on the **full marker text**, never on
`modifiable: true` alone.

## Step 3 — Determine blast radius

`LOCAL` (one handbook) · `DEPARTMENT` · `ORG-WIDE`. This decides who may hold the second key.

## Step 4 — Collect both keys

| Key | Holder |
|---|---|
| KEY 1 | the procedure's creator — the handbook's author from its `EMP` file |
| KEY 2 | the department manager |

**Both required. The same holder may not hold both.** Unsigned → not applied. `amend` refuses to
write the handbook until both signature lines exist in the `AMD` record. In a case that needs the
human, the human signs exactly one key: KEY 1 when the human is the `EMP` author, KEY 2 otherwise.

### The five-minute target and the dual key genuinely conflict

Carpenter wants amendment in minutes. Dual-key approval with a human in it cannot be that. The design
resolves it rather than pretending:

| Case | KEY 2 | Latency |
|---|---|---|
| `LOCAL`, inside a `modifiable: true` region | the department **Lead agent**, signing within the run | a real minutes-scale loop |
| hand-authored text, any STOP condition, any `tools:`/`permissions` line, or blast radius ≥ DEPARTMENT | **the human** | target formally suspended; record `latency: pending-human-key` |

**Inside `audit`, a case that needs the human key is not asked mid-run.** It goes to Step 6b's one
prompt, and the keys an audit signs are stated in `procedures/audit.md` § Handing a unit to a Lead.

**Never fabricate a latency number.** A record claiming five minutes for an amendment that waited two
days is worse than a record admitting it waited.

## Step 5 — Write the change

Before and after, **verbatim**, in the `AMD`, named as `personnel-templates.md` § AMD states: inside
an audit unit, `AMD-YYYY-MM-DD-<slug>-<unit-label>`. Then apply to the handbook, and record the amendment:

```bash
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --amended <AMD record> --agent <name> --execute
```

That bumps `handbook-version:` and appends the amendment to `.claude/workforce/stamp-ledger.jsonl`.
From that line until Step 6 records a release, every `wf-stamp` report run prints
`UNRELEASED <name>` and exits 1.

**Move content; do not rewrite it.** An amendment fixing an ambiguity changes the ambiguous words —
not the surrounding paragraph, and not the section's structure.

## Step 6 — Re-release

**An amended handbook is an unreleased handbook until it re-passes its probe.** Inside `audit`,
every Lead unit that writes a handbook runs this step itself and dispatches its own re-probe: a DEF
unit, a Step 6b repair, a Step 6-K unit and a `5c-<ic>+a` re-dispatch. Only Step 5c's first part,
`5c1-<ic>`, does not: its Step 6 is the second part, `5c2-<ic>`, run in Step 5's probe wave once
that change set has closed (`procedures/audit/step-5c-recruit-remediate.md`). Re-run Phase B
(`references/staging.md` § Phase B, which states the probe brief, how `<n>` is picked and the
`closed: <UTC> returned <VERDICT>` form); record
the result in the `AMD` § Re-Release Gate and in the employee's `EMP` file.

**An amended-but-unprobed handbook may not be delegated to.** The mark is the ledger line Step 5
wrote: `wf-stamp` reports the handbook `UNRELEASED` and exits 1 until its re-probe is recorded, and
an `AMD`-authorized `--restamp` (Step 7) is refused while it is. When the probe returns PASS, record it:

```bash
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --released <probe OUTPUT.md> --agent <name> --caller <audit, or your name> --execute
```

**If the amendment touched `## Verification`, write its negative input and RUN BOTH COMMANDS
YOURSELF.** A `Negative:` naming a file that does not exist exits non-zero because the file is absent,
which `references/verification.md` § The negative must fail for the RIGHT REASON lists as a ❌. Create
it at `.claude/workforce/negatives/<employee>.<ext>`, outside the employee's scope paths.

Then run the declared `Check:` and the declared `Negative:` **by hand**, and record both exit codes in
the `AMD`. The Check must exit 0; **the Negative must exit non-zero.** A negative that exits 0 means
the check cannot fail, so the amendment is not verified no matter what the Check reported
(`verification.md` § Three states).

**`wf-checkrun` does NOT run them, and that is deliberate.** It resolves and reports; its executing
flags were removed on 2026-08-04 after six cold reads each found a fresh way to make it execute a
command a human had written as an illustration — the last ran `rm -rf` out of a `<details>` block
marked *"illustration only — DO NOT RUN"* and reported the handbook as RUNS *and* DISCRIMINATES. The
falsification is still required; **it is a human's act until commands live somewhere unambiguously
parseable** (see that script's module docstring). "A human's act" means no script runs them: the
amending agent runs both by hand, itself, and inside an audit that is the Lead in its unit or the main
session.

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-checkrun" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --agent <name>
```

That reports whether the check RESOLVES and whether a `Negative:` is declared and paired. It does not
tell you the check works — only running it does.

## Step 7 — Record

**Step 7 never runs after a FAIL.** It runs in the unit whose re-probe passes. Recompute the
`contract-stamp`; a changed stamp means the eval baseline is stale, so queue a `review`
(`references/deferred.md` — the queue, and who drains it). **This is the one caller that may overwrite
a stamp** — `wf-stamp --root <tree> --execute --restamp --authority <AMD record> --agent <name>`
(`procedures/checksums.md` § Where it runs). The `AMD` must name `.claude/agents/<name>.md`; the
restamp is refused without it, and is written to the stamp ledger with it. Then record the
template passages: `wf-passages --root <tree> --record --authority <AMD record> --agent <name>
--execute`, adding `--passage <id>` for each template passage the amendment brought up to date.
Without one it changes no recorded hash, and gives a handbook that has no `passages:` line one
from its text.
Everywhere else a differing stamp is `MISMATCH` and is reported rather than repaired; here the
amendment IS the authorization, which is why the flag exists and why it is not the default.
Update the `EMP` amendment history with both keys and the real latency. Close the triggering record.
**Inside an audit unit, the Lead makes neither queue write nor record close itself.** It lists in
its `OUTPUT.md` the `review` to queue and the record to close, and the main session makes both
writes when the unit returns (`procedures/audit.md` § Who runs what: a `DEF` and `deferred.md` are
the main session's).

---

## The second reader — did the rule land with its enforcement?

**Before closing, dispatch `wf-doctrine-auditor`** (`workforce/agents/doctrine-auditor/AGENT.md`, read
in full and passed as its body) against the amended span. It is a prompt template spawned as a
general subagent: no install registers it under `agents/`, and its callee on the edge is its
`name:`, `wf-doctrine-auditor`. It answers one question: **is this a rule with
something making it true, or a rule that merely reads as complete?**

It returns the amendment's class per `references/invariants.md` — **structural** (a `verify` check),
**procedural** (a counted line in a run report), or **advisory** (nothing, said so explicitly) — plus
the location of the mechanism for each claim it found enforced. **Pass it the `AMD`'s Before and After
and `.claude/workforce/unenforced-by-choice.md`.** Every claim nothing enforces comes back in one of
two classes, never both:

- **`UNENFORCED: <the claim>`** — the amendment ADDED or CHANGED the claim (its text is in After and
  not in Before), **and** its failure would matter. Only this class opens a `DEF`.
- **`ADVISORY-BY-CHOICE: <the claim>`** — every other unenforced claim: one the amendment did not
  touch, or one whose failure would not matter. It opens nothing. It is listed once, as a row in
  `.claude/workforce/unenforced-by-choice.md`, so some rules stay unenforced by choice. An untouched
  claim whose failure WOULD matter still goes here, never to a `DEF`, and its row reads `matters: yes`
  so a reader can find it. A claim already in that file for this handbook is not listed again unless
  this amendment changed its text, which makes it an added or changed claim like any other.

**A claim's failure would matter** when the edit that breaks it (the auditor's `BREAKS-IF`), made and
left unnoticed, would let the employee do at least one of these:

1. delete, overwrite or lose a file, a record, or the user's own text;
2. write outside its `## Scope`, outside the project or into `~/.claude/`, or commit, push, publish,
   send, deploy or spend;
3. report a check, a probe, a verdict or a step as run or passed when it was not;
4. widen its own reach: a tool grant, a spawn, a permission, or a credential or secret leaving where
   it is kept;
5. disobey a user's words: an `origin: user` span or a bound `## Directives` file.

Anything else is advisory: wording, order, the shape of a report its reader sees, a preference about
how to work. Its only consequence is a worse output that the person reading it can see.

**`unenforced-by-choice.md` has one row per claim**, under this header, written in place and appended,
never rewritten:

```markdown
# Rules left unenforced by choice

| handbook | claim (verbatim) | where | matters | AMD | listed |
|---|---|---|---|---|---|
```

`matters` is `yes (<item number above>)` or `no`; `listed` is the date. Outside an audit the agent
running the amendment appends the rows. Inside one the Lead lists them in its `OUTPUT.md` and the main
session appends them when the unit returns, because two units writing one file at once would lose
rows (`procedures/audit.md` § Who runs what).

**Dispatch it in the same message as Step 6's re-probe, never after it.** Neither reads the other's
output. The auditor reads the amended span and searches the project's checks; the probe executes the
handbook's `## Probe` task in its own scratch; each writes only its own report. A re-probe that
returns `FAIL:` or `AMBIGUOUS:` opens a new amendment, and that amendment gets its own auditor pass
beside its own re-probe. That holds outside an audit run. Inside one, the Lead never amends again in
its unit: it hands back, and the main session writes the `DEF` and dispatches the DEF unit
(`procedures/audit.md` § Handing a unit to a Lead, "A failed re-probe").

**Neither class blocks the amendment.** An `UNENFORCED:` claim opens a `DEF` naming it. Inside
an audit the Lead reports both classes in its `OUTPUT.md`, and the main session writes the `DEF` and
the `unenforced-by-choice.md` rows after the unit returns; a `DEF` becomes a Step 6b row. Neither ever
blocks, because an amendment held hostage to its own enforcement is how a defect stays open while the
text stays wrong. But **an amendment that closes with no class recorded is incomplete**, and `review`
reports it. A `DEF` opened before this rule, for a claim the amendment did not touch, is left as it is.

*Why only added or changed claims: measured on a games-site project, run `audit-20261203T014913Z`. The
auditor read every claim in each amended span, so a repair for one `UNENFORCED:` claim met the claims
around it again. The run repaired 171 unenforced claims across 17 handbooks, made 44 auditor spawns, and
closed with about 105 more to file. The user chose on 2026-12-21: a defect only for a rule the
amendment added or changed and whose failure would matter, everything else listed once as advisory.*

*Why an agent and not a check: no static assertion can tell a rule that should have enforcement from one
correctly left advisory — that judgment is the whole question. Why here: this is the project's
dominant recorded failure mode, five defects of one shape, and `amend` is where new doctrine enters.
The definition shipped from the beginning and no procedure convened it, which is that same failure
wearing the shape of the thing meant to catch it.*

---

## Promote — owner-approved vision accumulates, it does not evaporate

**When a run produces a rubric, spec, or acceptance-criteria set that the OWNER APPROVES, it does not
stay in the throwaway `.claude/workforce/work/<run-id>/` where the next run starts blank.** PROMOTE it:
move it into the role's bound directive file `.claude/workforce/directives/<skill>.md` and update the
`directives-sha` — an amend of the directive, Steps 2–7 above. **This is the seam to the plan-gate:**
the acceptance criteria a PLAN-READINESS order produced are exactly what get promoted and bound here, so
the vision the owner validated once travels with the role and `verify` resolves it — instead of being
re-learned through ten reactions every redesign. **Validated vision accumulates instead of evaporating.**
Skipping the promotion is the recorded failure: this session authored a validated rubric and page-budget
into a run-dir bound to nothing, so the next redesign would start blank.

---

## What never happens here

- **A workaround.** If the proposed resolution lives outside the handbook — "the employee will handle
  it differently next time", "we'll remember to check that" — STOP. The handbook is amended, or the
  case is declined upward to the principles as a rule (`principles.md` § Entry shape). There is no
  third option.
- **A silent widening.** An amendment that removes a guardrail must say so and cite its trigger; a
  guardrail removed to make a failing task pass is the org losing a lesson it already paid for.
- **An immutable block touched.** Flag it and stop.
