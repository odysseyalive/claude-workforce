# discharge — drain the deferred queue by doing the work

Medium risk (writes into the project, never deletes); **display by default**, `--execute` writes.
`/workforce discharge [--execute] [<id>…]`

---

## Why this command exists

**A queue with no drain is a list of things that will not happen.** `references/deferred.md` built the
queue, made every command surface it, and made each command drain the rows addressed to it. What it
never built is the drain for rows addressed to **nobody** — and that is where runs put the work they
declined to finish.

Measured on a business-site project, 2026-08-04. The run closed with six rows. Against `deferred.md`'s own
legitimacy rule, four were malformed:

| Row | `discharged by` | Verdict |
|---|---|---|
| 1 re-home `model-lanes.md`, rewrite 14 skills | `/workforce sweep` | ✗ this run's own command |
| 2 relocate `skill-builder/hooks/`, rewrite 4 registrations | `/workforce sweep` | ✗ this run's own command |
| 3 repair 3 dead `code-evaluator` hooks | "dispatching `automation-engineer`" | ✗ this run's own org |
| 4 register the write guard under a `Bash` matcher | "dispatching `automation-engineer`" | ✗ this run's own org |
| 5 lint backlog: clear or accept | a user decision | ✓ |
| 6 keep or lift the 3 added deny rules | a user decision | ✓ |

`INV-DEFERRED` balanced perfectly across all six. It counts rows carried, discharged, added, and aged
— **it never asks whether a row was legitimate**, so a queue can be arithmetically sound and consist
entirely of a run that stopped. That is this project's dominant defect shape once more: the rule was
written on 2026-08-04 and nothing made it true on the same day.

**The user then asked for rows 1 through 4 directly, and they were done with no issue.** That is the
measurement this command is built on, and it is the kind this project trusts: not a reading of whether
the work was permissible, but a record of it being performed. Every refusal in that queue was therefore
**invented at close**, not derived from a shipped rule.

---

## What it does

Reads `${CLAUDE_PROJECT_DIR}/.claude/workforce/deferred.md`, classifies every OPEN row, and for each
one either does the work or states which shipped rule forbids it. With no `<id>` arguments it processes
the whole queue; with ids, only those rows.

**The drain runs to FIXPOINT, not once.** Discharging a row surfaces new rows as often as not — a
repair that exposes a stale contract, a conversion that leaves a dead reference, a reduction that
orphans a hook — and each new row is added to the queue and discharged in **this same invocation**,
never carried to a next run. The loop is: resolve every OPEN row, re-scan, resolve every row the
last pass surfaced, repeat, and terminate only when a re-scan finds nothing OPEN but the
survivors listed under § Classification. A single pass that leaves freshly-surfaced rows OPEN is the deferment
queue rebuilding itself one level down, which is the exact failure this command exists to end.

### Classification — three outcomes, and there is no fourth

| Outcome | When | What happens |
|---|---|---|
| **DISCHARGED** | the default for everything | the work is done in this run, and the row is closed with the evidence |
| **DECIDED** | the row turns on a genuine either/or preference no evidence in the project can settle | put to the user as **one consolidated prompt**, then **applied in this run** — never parked as a standing "kept" refinement the user must come back to |
| **QUEUED** | the row is one of survivors 1 to 3 below | stays OPEN, and the cell carries the precondition |

"A **user decision**" is no longer a queueable category. It is `DECIDED`, asked once and acted on in the same
run, because a decision parked in a file is a decision nobody makes. The prompt is asked inside the
loop, once nothing is open but survivors and `DECIDED` rows. A hand-back waiting on the user's
command is a survivor, and so is a repair whose only remaining act is that command, so neither holds
the prompt back. Under `audit`, the command is emitted at Step 6b's ask
(`procedures/audit/step-6b-discharge.md`, Settled here). Under `audit`, what it
counts against and what else is counted beside it is `references/audit-setup.md` § The question
budget.
*Changed 2026-08-04: it was one of three legitimate categories in `deferred.md`, and rows 5 and 6 above
are what that produced — two questions the user would have to go and find.*

**A row survives the fixpoint in exactly four categories.** This is the one list; every other file
cites it.

1. **A fix in another repository** (QUEUED).
2. **A measured host limit**, with its attempt count (QUEUED).
3. **A write the user's own `deny` or `ask` rule refuses** (QUEUED, `references/audit-setup.md` §
   Step 0.05, item 1).
4. **HELD, awaiting the user:** a `DECIDED` row asked and not yet answered, a `!` hand-back emitted
   and not yet run (or whose re-read still shows the block), any row a headless or `--quick` run
   held, the split row of a handbook release-gate rule 5 stopped, and a Step 6-F kind held on a
   refusal no tool may clear. The split row is a `DECIDED` row, ratify or decline the ORG split
   proposal, HELD while unanswered (`procedures/audit.md` § Handing a unit to a Lead); it alone is
   enough to render the prompt. A headless or `--quick` run asks nothing, so its rows wait for the
   next full interactive run. An interactive run emits one
   `!` command per distinct refused write, and a held row cites the command that would clear it
   (`references/audit-setup.md` § Step 0.05, item 2). A headless run emits none, and its held
   row's carrier is the line asking it at the next full interactive audit, never a command. A
   Step 6-F kind held on a fail-closed hook row or a settings file `wf-catalog` cannot parse is
   printed with the file's path and the exact row or parse error, and Step 6b reruns the
   migration for it every pass (`procedures/audit/step-6-f-evaluator-retire.md`). Once the user
   answers the split, the row is decided, and applying the answer is a repair: `procedures/split.md`
   applies a ratification, and a decline reopens the `DEF` as an amendment
   (§ What this command never does).

**HELD is a survivor class, not a fourth outcome.** A held row keeps its outcome and waits for the
user's answer or command. `INV-CLOSE` counts it under `held` only, never under `discharged`,
`decided` or `queued`: the buckets are disjoint and sum to `candidates` (§ Output).

**BLOCKING — a refusal cites a shipped rule at `path:line`, verbatim.** IF a row is not DISCHARGED and
the reason does not resolve to a line in this distribution → STOP and discharge it. The refusals
measured above read *"a behavior change beyond what an audit may make unasked"* and *"`audit` reports a
host's own hooks and never rewires them."* The first is in no shipped file; the second is real but is a
rule about `audit`, and **this command is not `audit`.** A reason that sounds like a rule and cites
nothing is the failure mode, and it is invisible without this check. A QUEUED row in survivor 3
cites the user's own `deny` or `ask` rule in their settings file, and that citation counts as
resolved: the user's rule is the evidence (`references/audit-setup.md` § Step 0.05, item 1).

---

## How the work is dispatched

**One re-measurement agent per row whose answer is not already in hand, and one repair unit per row
that needs work.** The re-measurement agent re-runs the row's reproduction against the installed
release and writes only its own `OUTPUT.md`; it repairs nothing. The repair unit is briefed with the
row's tasklist: the row's `what` cell is the scope, and it returns the files it changed and the check
it ran. **An answer is "already in hand"** when a measurement this run already took answers the row's
reproduction against the installed release: a script's counted line, a `verify` finding, or a
re-measurement's `OUTPUT.md`. **A row whose question is a preference has no reproduction, so it is
in hand from the start and is never re-measured**, carried in or not: only the user's answer closes
it. Any other row carried in from an earlier run never starts in hand, because it
closes only on a re-measurement against the installed release (`references/deferred.md`). The one
exception is a hand-back a headless run held: its reproduction is the refused write, which only the
main session can attempt, so an interactive run re-attempts the write in Step 6b and dispatches no
re-measurement (`procedures/audit/step-6b-discharge.md`, Settled here). Dispatch is the instrument here rather than inline
work, because a row like *"rewrite the references in 14 skills"* is exactly the shape that exceeds one
context — and the second user directive (`SKILL.md` § Directives) still governs the other direction:
**a row whose answer is already in hand is closed with that answer, never with a spawn.**

**Fact 3 blocks dispatch BY NAME, not the work.** Rows 3 and 4 named `automation-engineer`, an employee
hired minutes earlier and therefore not yet resolvable as an `Agent(type)` — and the run read that as
the work being impossible. **Its handbook was on disk the whole time.** So a row naming an employee this
run hired is dispatched to a **generic agent with that employee's handbook as its brief**, and the
report says so. The employee owns the work; the handbook is what carries the ownership, and the
handbook resolves immediately. **Under `audit`, every re-measurement goes this way**, as the plain
subagent `discharge-<row-id>` briefed with the named employee's handbook, even when the employee
has a Lead. A Lead receives amendments only (`procedures/audit.md` § Who runs what). **The order
overrides the brief's write list and grant:** a handbook-briefed re-measurement writes only its
order's `OUTPUT.md` path and gets no `Agent` tool, whatever the handbook it carries allows.

**Print the budget before dispatching** — cap, spent, headroom, cost — per `INV-BATCH`
(`references/invariants.md` row 14). The queue that prompted this command was drained by hand at a
moment when the run's own receipt showed **all but eight of its spawn budget unspent** — the capacity
that stops a run must be a number that run printed, and here the printed number said to keep going.

---

## What this command never does

| | Owned by |
|---|---|
| delete anything | `sweep` — still the only destructive act, and this command does not shorten its gates. A retirement is `retire.md`'s, and its one caller inside a run is `procedures/split.md` on a ratified record whose table names it |
| edit an `<!-- origin: user \| immutable: true -->` span | nobody; those are never edited to tidy up after a run |
| decide a preference on the user's behalf | the `DECIDED` prompt — a guess written into settings is indistinguishable from a decision |
| discharge a row another command owns | that command, at its own entry (`deferred.md` § 2). Under `audit`, Step 6b runs that command's procedure in the run (`procedures/audit/step-6b-discharge.md`) |

**It is not part of the sweep, and that is the point.** Rows 1 and 2 were *blocked by* the sweep while
also being the work that unblocks it; running them through the destructive step was never possible.
Separating them means the sweep's preconditions get satisfied by work that never risked the tree.

---

## Output

The provenance header (`procedures/verify.md` § Provenance header), then one line per row, then:

```
INV-CLOSE   6 candidates · 4 discharged · 2 decided · 0 queued · 0 held · 0 uncited refusals
```

**`0 uncited refusals` is the number that matters**, and it prints at zero for the same reason every
other invariant does: a missing line is silence, and silence reads as nothing having been refused.
`held` counts every row in survivor 4 (§ Classification), a hand-back whose re-read still shows its
block included, and such a row counts nowhere else.

Under `--review`, and when invoked without `--execute`: classify, print every line above, render
no `DECIDED` prompt (print the rows it would ask), dispatch no re-measurement, write nothing, and close by naming `/workforce discharge --execute` as the one gesture that applies exactly
what was shown. The line then counts what would happen, and each row lands in exactly one bucket,
the first of these that fits:

1. a carried row with a reproduction whose answer is not in hand counts under `would re-measure`,
   before any other bucket;
2. a row whose question is a preference, a carried `DECIDED` or HELD one included, counts under
   `would decide`, because it has no reproduction (§ How the work is dispatched);
3. a repair, a hand-back the run would emit included, counts under `would discharge`;
4. `held` counts only carried HELD hand-back rows: a `!` command an earlier run emitted and the
   user has not run.

```
INV-CLOSE   6 candidates · would discharge 3 · would re-measure 1 · would decide 1 · 0 queued · held 1 · 0 uncited refusals
```

Under `audit --review`, the audit's own closing command is named instead: the same audit invocation
without `--review` (`procedures/audit/modes.md`).
