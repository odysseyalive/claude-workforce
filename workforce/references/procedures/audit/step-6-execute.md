# audit — Step 6: execute

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session, every slot of the Step 6 order line. This contract covers the
  slots with no file of their own, and the rules every Step 6 slot shares; each other slot has its
  own file and contract. Those slots are performed as their procedures state: `handbooks` through
  `hire.md` § Transaction Order; data skills through `references/data-skills.md`, with the sections
  Step 3b drafted; charter and principles through `procedures/principles.md`; `org index` and `org
  embed` through `procedures/org.md`; `wf-claude-md` through `references/claude-md.md`; `checksums` through `procedures/checksums.md`; and `verify`
  through `procedures/verify.md`.
- **Reads:** the conversion journal, every handbook, the chart, the data skills, `.directives.sha`,
  and the probe verdicts and Lead-unit reports of this run.
- **Writes:** per slot: handbooks through the journal; data skills; charter and principles; the
  chart and `/org` (`org index`); each `ORG-CHAIN` block (`org embed`); `CLAUDE.md`'s generated
  region (`wf-claude-md`); `.directives.sha` (`checksums`);
  `.claude/workforce/personnel/index.md`, regenerated in the `org index` slot each time it runs;
  and the Execution Summary.
- **Waits for:** Step 5-STAMP. Within Step 6 the main session runs its slots in the exact order of
  `procedures/audit.md` § The step order, each after the previous slot's own work is finished; the
  arrows there decide only when a dispatched unit may start.
- **Runs beside it:** within each slot, the units that slot dispatches (Lead units, repair units,
  pre-T5 probe waves, Step 6b re-measurements), each dispatched the moment its arrows allow; across
  slots, only Step 1's early dispatches still out (`procedures/audit.md` § Who runs what).
- **Asks the user:** nothing in these slots. Step 6b's prompt is in `step-6b-discharge.md`.
- **Owes the release gate:** a conversion's or new hire's handbook is probed before its T5
  registration.
- **Settled here:**
  - **What `org index` waits for, every time it runs, Step 6b's fixpoint reruns included:** every
    step that writes a handbook, every probe verdict the run is owed, repair units' re-probes
    included, and every unit handed to a Lead to come back. A chart written before a verdict
    returns would show a blank where the verdict belongs (`SKILL.md` Off-the-Street Release Gate rule
    3b). A Lead unit that came back with a question no step settles has come back. `org index` proceeds
    and charts that handbook as `wf-stamp` reports it, `UNRELEASED` while it is amended and unprobed.
    The question becomes a `DECIDED` row in Step 6b's one prompt. The unit is re-dispatched with the
    answer inside the Step 6b fixpoint (`procedures/audit.md` § Handing a unit to a Lead), whose
    closing `org index` → `org embed` → `wf-claude-md` → `checksums` charts the result before its
    `verify`.
  - **A conversion's or new hire's pre-T5 probe** is dispatched by the main session, in waves
    (`staging.md` § Phase B). Its T5 registration waits for its verdict. The main session goes on
    with the slot's other transactions meanwhile. The slot is finished only when its registrations
    are written, so the next slot waits for those verdicts (`procedures/audit.md` § Who runs what).

---

## Step 6 — Execute

The order of Step 6's slots, and the arrows between them, are in `procedures/audit.md` § The step order.

**`org index` runs UNCONDITIONALLY here — every audit, every mode.** It maintains the project-local
`/org` receptionist at `${CLAUDE_PROJECT_DIR}/.claude/skills/org/SKILL.md` (`procedures/org.md` step 2,
`references/scopes.md` § The `/org` receptionist is project-local), and a missing `/org` after the run
is an `INV-COMPANIONS` failure (`references/invariants.md` row 23), never a "ships none" skip.

**`/org` IS CREATED BY A PRODUCER AT STEP 0.3, NOT BY THIS STEP, AND THAT IS THE CORRECTION.** This
paragraph read "which is why `/org` is materialized by its generator rather than copied at Step 0.3" —
so creation was owed to an `org index` that is itself a procedure a run performs by reading prose, at
the far end of a long execution phase. **MEASURED 2026-09-11: a two-hour audit on a fresh remote
project reached Step 6 and `/org` was never written, and every exit code in the run was 0.** Step 0.3
now runs `wf-companion --execute`, which creates it from the same canonical span this step refreshes;
by the time `org index` runs, `/org` exists and this step is a refresh with a NOOP path. **Creation and
refresh read one span through one function** (`wf-companion.CHECKPOINT_MARKERS`), so the two cannot
disagree. The Step 0.3
companion materialization and the Step 4 Core-skill force-refresh are likewise unconditional; between
them every companion is materialized or refreshed on every run, and `INV-COMPANIONS` counts the result.

**Discharge sits between `verify` and the sweep** because it is the last step that may still change the
tree, and the sweep is the first that cannot be undone. A queue drained after the deletion is a queue
drained too late. It follows `verify` because `verify`'s findings are among the rows it drains.
**Its fixpoint ends by re-running what its own writes made stale, and then `verify`, so no repair
reaches the sweep unchecked.** When a pass wrote what those four read, that is
`org index` → `org embed` → `wf-claude-md` → `checksums`, run once after the pass's last write and
before its `verify` (`step-6b-discharge.md`, Settled here, says which writes owe it). That is what "the chart is written last" means across
Step 6: the run's last chart write comes after its last handbook write, from committed rows. The
closing `verify` is part of the loop. A finding it reports is a new row, the loop resolves it, and
the fixpoint is the pass whose `verify` adds no row. A repair to a handbook is an amendment through
`procedures/amend.md`, and that procedure's Step 7 restamps the contract stamp on the `AMD`'s
authority.

### Why the slots sit where they do

**The canary re-attempt sits before `org index` for a reason**: it may restamp every handbook's `Tier ceiling:` line,
and that must land *before* `org index`, `org embed`, `wf-claude-md`, and `checksums` read or hash them.
A restamp after `checksums` would leave the sidecar describing bytes that no longer exist.

**`checksums` is in this list because it was in no list.** It generates
`.claude/workforce/.directives.sha`, the sidecar `wf-protect-directives` compares every edit against —
and no procedure ran it. `verify` and `hooks` each name `/workforce checksums --execute` as the *remedy*
for a missing sidecar, which presumes something creates it in the ordinary case. Nothing did. **So every
fresh install shipped with the hook that defends the user's first directive reporting `UNPROTECTED` on
every edit, forever**, and the only signal was a `verify` finding telling the user to run a command by
hand. That is the "nothing ships dormant" failure (`enforcement.md`) applied to the sidecar rather than
the hook.

**`wf-claude-md` sits one step before it in the order, for the same reason.** CLAUDE.md is injected into every subagent
with no opt-out (fact 6), so a line duplicated between it and a handbook is paid on every spawn while
the handbook copy is paid once. `wf-claude-md` writes the generated region and removes only lines
proven verbatim in a handbook or extracted directive; `DERIVABLE` content is reported and never
removed, and the user's own prose is never touched (`references/claude-md.md`). It runs after
`org embed` because handbooks must be in final position before anything is compared against them.

`checksums` runs **after** `org embed` and **before** `verify`: the immutable blocks must be in their final
position before they are hashed, and `verify` must be able to report the sidecar it will then check.
Under `--review`, print the row count and write nothing.

**The Constitution Gate is RETRACTED and this step no longer exists** (`references/templates.md`
§ The CLAUDE.md Constitution Gate — RETRACTED 2026-08-06). It was added here because the gate was
templated and no procedure wrote it; the 2026-08-05 directive then made writing it wrong, and **this
Order line kept naming it for a day** — so the step that evacuates `CLAUDE.md` sat eight tokens after
the step that wrote ten lines into it, and on an already-evacuated project it would have put the file
back on every run. The three rules it carried were already `operating-principles` items 1–4, which is
preloaded into every employee. **Nothing replaces it in this order.**

**The backup is not in this list** — it already ran at `references/audit-setup.md` § Step 0.2, before the
first writing gate. Re-taking it here would archive a tree this run has been modifying since then.
Assert it succeeded (or that its state is `declined` / `no-content`) before the first conversion; never
run it again.

**Two run-scoped artifacts had readers and no writer**, both found 2026-08-03 by the producer check in
`bin/check`:

| Artifact | Read by | Written |
|---|---|---|
| `.claude/workforce/.current-run` | `sweep.md` step 1, to resume a deferred deletion; `wf-catalog`, `wf-upstream`, `wf-conform` through `wf-upstream.current_run` | the run id, one line, at `references/audit-setup.md` § Step 0.01 alongside `RUN-ORDER.md`, every run |
| `.claude/workforce/personnel/index.md` | `ledger`, `defect.md` step 5c, every `EMP` surface | here, regenerated from the filesystem after the last record is written |

*`sweep` opened with "Read `.claude/workforce/.current-run`" and **no procedure created it**. The file
existed in the one real project because that run happened to write it, so the gap was invisible in
practice and total in the specification: a fresh org would have had a resumable sweep pointed at a file
that was never made. The index had the same shape — named by three readers, produced by none.*

*`.current-run` was then written "before the first conversion", so a re-audit that converted nothing
left it naming an older run, and the house-rules stamp carried that id. MEASURED 2026-10-29 on
apps-odyssey-alive (DEF-Q-24 (c)): `run audit-20260911T152332Z` stamped by `audit-20261029T184052Z`.
`wf-upstream.current_run` now takes the newer of the pointer and the newest `work/audit-*` directory,
so a pointer an older release left stale reads correctly without a re-audit.*

**Pre-execution assertion:** every budget question demonstrably rendered this run. If one did
not, fail **by name** — never a generic error.

**The Execution Summary opens with the Budget Receipt:**

```
Budget Receipt
| Lane / Tier          | Model  | Effort | Source                   |
| analytical / Lead    | <id>   | medium | asked this run           |
| analytical / IC      | <id>   | medium | shipped default (first run) |
| creative-text        | <id>   | medium | asked this run           |
| creative-visual      | <id>   | medium | asked this run           |
| code                 | <id>   | medium | blank -> analytical      |
| advisor              | <id>   | --     | unchanged, pre-selected  |
| time zone            | <zone> | --     | verified on disk · restart Claude Code to see it |

Lane assignment (per employee)
| Employee           | Dept        | Lane       | Why                                    |
| content-drafter    | content     | creative-text | FLOOR - generative text (authorship) |
| content-researcher | content     | analytical | per-role - research, not generative    |
| engineering-site   | engineering | code       | derived from the work                  |
| ops-runner         | ops         | analytical | unclassified - fell to the baseline    |
```

**A shipped default and a user's active choice must never render alike.** A first-run object that
resolved to its lane's shipped default (`audit-setup.md` § Step 0.4a / § Step 0.4b) carries the
first-run Source shown in the receipt above; if the user changed it, it carries `asked this run`
instead. A value that arrived as the default nobody chose must never look like one chosen
deliberately. *The Source read `recommended default (first run)` until 2026-11-05, when the shipped
default and the recommendation became two models on creative-visual and the advisor. They are one
model again on every object since 2026-12-21; the Source keeps the first-run label.*

**The pool is read from the shipped template, never from the project config.** The four statics behind
the receipt come from `org-config.template.md` § Model statics only. If this project's `org-config.md`
carries a legacy `## Model statics` heading, the run reports it as a stale artifact here and reads the
pool from the template regardless — it is never read from that copy, and the never-clobber rule forbids
rewriting or deleting it (`org-config.template.md` § Model statics).

**Both blocks, always.** The receipt says what each lane costs; the assignment says who pays it.
Assignment is **per employee**, not per department — two employees in one department can land in
different lanes (a `content-drafter` is creative-text by the floor; a `content-researcher` beside it is
analytical, because research is not generative). A receipt alone cannot show an employee that landed in
the wrong lane, and the `Why` column is what separates a floor from a per-role reassignment from a
department derivation from a residual — four things that produce the same cell
(`references/org-config.template.md` § The four lanes).

Then per-task ✓ / ✗ with the step any failure reached — **and every ✗ carries `path:line`, the field or
rule at fault by name, and the literal text that would fix it** (`verify.md` § Output). A bare ✗ with a
T-step tells the user something broke; it does not tell them what to type.
