# org — index, embed, status

**Maintain the `/org` receptionist and the org chart, and push each employee's chain-of-command
facts into its own handbook.**

| Mode | Risk | Default | Purpose |
|---|---|---|---|
| `index` | low (writes only auto-generated content) | execute | Rebuild the chart from `.claude/agents/**`; bootstrap `/org` if missing |
| `embed` | high (edits many handbooks) | display | Write/refresh `ORG-CHAIN` blocks and the dispatch CHECKPOINT |
| `status [employee]` | none (read-only) | execute | Why routing would choose what it chooses |

Format spec: `references/org-chart-format.md`. Bootstrap template: `references/templates.md`.

---

## Mode: `index`

**1. Inventory.** Glob `${CLAUDE_PROJECT_DIR}/.claude/agents/**/*.md`. For each: parse frontmatter and
the `ORG-RECORD` block; recompute the `contract-stamp` over the normalized `## Procedure` +
`## Verification` sections.

**1a. Adopt what no audit converted.** An agent file with no `ORG-RECORD` marker and no COMMITTED
conversion-journal row is charted as ADOPTED: `conversion-taxonomy.md` ADOPT, *censused into the
chart, zero bytes changed*. On a project that has never been audited, that is every agent it has,
and this step is what fills the roster. The marker block decides it, never the word in prose
(`verify.md` § BLOCKING — a failure is not discounted by naming a class, "GOVERNED vs ADOPTED"). An adopted row carries only what the file states and what the
gates already fix (`org-chart-format.md` § Adopted rows):

- **`Tier`, `Dept` and `Reports to` are `—`.** A file with no ORG-RECORD declares none of them, and
  index never infers a tier from a `tools:` line, assigns it a department, or names a manager for it.
  The Tier-Ceiling Gate resolves tier from a record this file does not have, so the tier is set by the
  agent's first amendment. The row sits in `## Roster` and is not drawn into `## Chain of Command`.
  It is never `ORPHAN`, which is for a `reports-to` naming nobody; an adopted file has no
  `reports-to` at all.
- **`Status: adopted` and `Release Record: not probed (pre-existing)`** (SKILL.md § Sacred-Directive Enforcement Gates, Off-the-Street
  Release Gate rule 8). `Model / Effort` is read from its frontmatter; absent keys are written `—`.
- **No stamp is recomputed and no `CONTRACT-DRIFT` is raised**, because there is no stamp to differ
  from. The first amendment gives it an ORG-RECORD, and from then on it is governed.

**Index changes zero bytes of any adopted agent, of any skill except `/org`, and of any `CLAUDE.md`.**
It writes the chart (step 6) and `/org` (steps 2 and 5). The one handbook edit index owns, rewriting a
governed manager's `direct-reports` mirror (`org-chart-format.md` § Regeneration), needs an ORG-RECORD
to exist, so it never reaches an adopted file. Marker blocks inside handbooks are `embed`'s job.

**The audit path needs no change for this.** Audit runs `org index` unconditionally (`procedures/audit/step-6-execute.md`
§ Step 6), so an ADOPT disposition reaches the chart through step 1a like any other adopted agent.

**Between two indexes, `wf-org-sync` writes these same rows, and they are ordinary adopted rows.**
The hook (`procedures/hooks.md` § The org sync) fires on `SessionStart` and on a write-capable tool
call, and appends an adopted row for exactly the agents this step defines — same cells, same `—`
columns, same `Status: adopted`. `index` has nothing special to do with them: it re-derives the
roster from disk and these rows describe files on disk. It never touches the `Generated:` line, so
the stamp this step writes still says when a full index last ran; a separate `Synced:` line says
when the hook last changed anything.

Also inventory **orchestrator skills** (`conversion-taxonomy.md`) — they appear in the chart without
being in the chain.

**And inventory the mechanicals** — the table rung 2 dispatches from (`org-chart-format.md`
§ Mechanicals). Four sources, all already present: project command definitions (`package.json`
`scripts`, `Makefile` targets, and whatever else the project's own `CLAUDE.md` names as its build and
test commands), every `## Maintainers` row in every data skill, every employee's `## Verification`
command, and skills whose entire surface is deterministic.

**The header is fixed, and rung 2 cannot fire without it:**

```
| Command | Covers | Does NOT cover | Owner | Destructive | Scope | Source |
```

**Every column is load-bearing to a rung of the dispatch ladder**, which is why this is a shape and not
a suggestion: `Scope` is what 2b(a) reads to decide the row may answer at all; `Does NOT cover` is what
2 checks *first*; `Destructive` is what 2b(b) reads before running anything; `Command` is what 8 tests
against disk. **A table missing any of them cannot be dispatched from, so rung 2 never fires and every
ask falls through to an agent** — the exact cost the rung exists to avoid, arrived at silently.

**Do not put a "skills you can invoke" list here.** That is a different, useful table and it is not
this one: a reference list has no coverage boundary and no exit code, so nothing in it can satisfy
rung 2. If the chart wants one, it goes under its own heading.

**That heading is `## Skills`, and `index` owns the same marker-delimited block `wf-org-sync` does.**
Between `<!-- WF-ORG-SKILLS START … -->` and `<!-- WF-ORG-SKILLS END -->`, one row per project skill
— name, its own `description:`, and where else this chart already places it (`## Orchestrators`,
`## Mechanicals`, or `not yet classified`). `index` refreshes the block in place if it is there and
writes it if it is not; it never writes a second one and it never folds the list into
`## Mechanicals`. Generated skills are excluded: `workforce` and `org` by the Self-Exclusion Rule,
and `operating-principles` because `procedures/principles.md` writes it.

*Measured 2026-08-03, first real audit. The generated chart's `## Mechanicals` read
`| Mechanism | Invoked by | Note |` — a readable list of skills. Meanwhile `pnpm lint`, `pnpm build`,
`pnpm test:e2e`, and `pnpm test:copy-truth` were sitting in `package.json` with real discovery modes,
and appeared in the chart only inside employees' `## Verification` cells. **Rung 2 had zero rows it
could fire on in the first org this project ever built**, and nothing reported that, because the
section existed and was populated.*

**Verify each command resolves before writing its row**, and drop — do not merely flag — one that does
not. A row is an instruction to run something; a row for a command that is not there is dead wiring
with a dispatcher pointed at it, which is worse than the absence it records. Report every drop by name.

**RESOLUTION IS CHECKED WITHOUT EXECUTING, AND THE METHOD IS NAMED HERE BECAUSE ITS ABSENCE WAS
DESTRUCTIVE.** `command -v <bin>`, the script's own existence on disk, or the `scripts` key that
declares it — never by running the thing to see whether it runs. *MEASURED 2026-09-11 on a user's
live WordPress project: an audit ran the project's e2e target and wrote junk rows into the
production database. This sentence had said "verify each command resolves" with no method for four
weeks, and running a command is the most obvious way to learn whether it resolves.*

**DERIVE every `Covers` cell by enumerating the command. Never write one** (`org-chart-format.md`
§ `Covers` is DERIVED, never authored). Per row:

1. **Find the command's discovery mode** — `--list`, `--listTests`, `--collect-only`, `--listFiles`,
   `--print-config`, or whatever its own docs name. **It must execute nothing.** A mode that runs,
   writes, or deploys is not a discovery mode, and calling one here would make `index` a destructive
   command.
2. **Run THE DISCOVERY MODE — never the command itself — and derive `Covers` from its output**: the
   enumerated set, counted and located, never a paraphrase of what the command is *for*. `Does NOT
   cover` is the complement, and the project's own sibling commands (a separate `lint`, `typecheck`,
   or e2e target) name most of it already.

   **STOP — this bullet used to read "Run it", and "it" meant the discovery mode from bullet 1 while
   the prohibition that made that safe sat in bullet 1 with it.** The imperative was here and the
   constraint was there, so the actionable line carried no guard. IF the invocation you are about to
   make would execute the target, migrate, deploy, seed, or touch a database, STOP: that is not a
   discovery mode, and bullet 4 is the correct outcome. **A command with no safe enumeration is
   `Scope: declared`, which costs one hop and keeps the capability** — it is never a reason to run
   the thing. Specifically forbidden here, whatever a `scripts` key calls them: any e2e or
   integration target, any `db`/`migrate`/`seed`/`fixture` command, `wp db`, `drush`, `rails db:*`,
   `artisan migrate`, and anything whose own help text says it writes.
3. **Set `Scope: derived <today>`.**
4. **No discovery mode → `Scope: declared`**, scope from the project's docs, and the row is a step-only
   row. That is a normal outcome, not a defect: it costs a hop and keeps a capability.

**Re-derive on EVERY index. Do not cache a scope and do not stamp one.** Enumeration is bounded by the
command's own discovery phase, always cheaper than running it, and re-deriving is what makes source
drift a non-category — a new untested module simply does not appear in the enumeration, so no cell ever
claims it. A cached scope is a claim about a tree that has moved; **where one is genuinely too slow to
re-run, cache it and mark the row `declared` with the enumeration's age**, so the staleness is in the
state name rather than hidden behind a hash.

**Never write `derived` for an enumeration that was not run this index.** That is the one falsehood
this design cannot absorb: every other state is honest about what it does not know.

**Detect overlapping coverage before writing the table.** Two rows whose derived scopes both wholly
contain the same work make the table ambiguous, and the door is forbidden to resolve it (clause 2d).
Report both rows with the overlap named. **Never auto-resolve by narrowing a cell** — which of the two
is wrong is a question about the project, not about the table, and guessing produces a confident row
nobody checked.

**Report the coverage line**, always, including zeros:

```
Coverage   9 rows · 6 derived (re-run this index) · 2 declared (no discovery mode) · 1 declared (cached, 12d)
```

**2. Detect `/org` at `${CLAUDE_PROJECT_DIR}/.claude/skills/org/SKILL.md`.** Missing → bootstrap it
there from `references/templates.md`. Present → leave hand-written content alone; only the marked
CHECKPOINT block is auto-managed (step 5).

**The destination is the project, always — never the personal skill root.** `/org` is a project skill
in every scope (`references/scopes.md` § The `/org` receptionist is project-local): it dispatches
against *this* project's chart, and a personal-scope `~/.claude/skills/org/` silently shadows every
project's own copy (skills resolve personal > project). Write it to
`${CLAUDE_PROJECT_DIR}/.claude/skills/org/`, and if a personal-scope `/org` is found while a project
one is absent or stale, report it as a shadowing copy rather than editing it. *Until 2026-08-19 this
step named no destination and `/org` drifted to the personal root on personal installs; the anchor is
the fix.*

**3. Read the prior chart** at `.claude/workforce/org-chart.md` and hold it as `prior`.

**4. Classify every row.** Emit failure rows loudly — a chart that silently omits what it could not
parse is the "reads as success" failure:

| Condition | Row |
|---|---|
| unparseable | `QUARANTINED: <error>` |
| in chart, no file | `GHOST` |
| `reports-to` names nobody | `ORPHAN → provisionally under ceo (flagged)` |
| stamp ≠ recomputed | `CONTRACT-DRIFT` → queue a `review` (`references/deferred.md`) |
| on disk, not loadable this session | `PENDING-RESTART` |
| `wf-stamp --root . --agent <name>` reports it `UNRELEASED` (exit 1) | `UNRELEASED` → not dispatchable until its re-probe is recorded (`amend.md` Step 6) |

`PENDING-RESTART` compares the roster against the agent types actually available. Agents register on a
**delay, not on a restart** (`platform.md` § Fact 3), so a handbook written this session is real on disk
and not yet dispatchable — it becomes dispatchable within the session. Without this row the chart
reports a healthy org that cannot yet be dispatched to.

The state name is inherited and kept for compatibility; **that a restart is required is retracted.** This file asserted the retracted version while `org-chart-format.md` spent six lines
retracting it — the fifth recurrence, and the first with a check behind it.

**5. Reconcile the dispatch CHECKPOINT** in `/org`'s SKILL.md against § Canonical Dispatch CHECKPOINT:
both markers present and matching → NOOP; present and differing → REFRESH in place; markers absent →
INSERT; **one marker without its pair → REPORT and SKIP** (tampering or a partial edit; never
auto-repair).

**COPY THE BLOCK. DO NOT WRITE ONE.** The canonical text is copied byte-for-byte between its markers —
never summarized, never re-worded for the project, never composed from this file's prose. If it reads
awkwardly, **fix it here and re-run `index`**; a dispatcher that carries a paraphrase of its own rules
is a second canonical text, which is the failure this project refuses everywhere else.

*Measured 2026-08-03, first real audit. The run wrote `/org` a thoughtful seven-step procedure of its
own, with no markers. Its first rung was **better prose** than the canonical block's — it folded the
mechanical and data-in-hand rules into one plain sentence, which is why the canonical block has since
been rewritten in that register. But the rails did not survive the paraphrase: **"a command that
writes, deletes, or deploys is shown and never run"** was simply gone, and rung 1 said run it. And
because there were no markers, the next `index` would have INSERTed the canonical block beside the
paraphrase, leaving two dispatch ladders in one file.*

**Nothing caught it, and that is the part worth keeping.** Nine `bin/check` assertions named this
block; every one of them matched `procedures/org.md` as a whole, so they were satisfied by the prose
that *explains* the block while the block itself went unchecked. **They would all have passed against
an empty block.** They now extract the span between the markers and assert against that.

**6. Write the chart** — last. **Converted and hired employees are charted only from COMMITTED
conversion-journal rows**, never from the plan. A half-converted project gets an honest chart, not an
aspirational one. **Adopted rows from step 1a are not journal rows and are never erased by this rule**:
the Atomic-or-Absent Conversion Gate's rule 8 fires at conversion T-steps, and adopting an agent is not
a conversion. Recompute worst-case fan-out into the header (`procedure-for-procedures.md`). Zero
employees is valid: write the explicit "no employees yet" notice only when there are no COMMITTED
rows and no adopted rows.

**Run the producer for the deterministic lines, and never type them:**

```bash
"$WF/bin/wf-org-chart" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute
```

It writes the header's `Generated:` line (the installed `WORKFORCE-VERSION`, read and never typed,
`org-chart-format.md` § `workforce-version:` on the header), the `headcount:` line with the
worst-case fan-out, and the verbatim honesty paragraph ending in the measured deny line. In every
`### @agent-<name>` block it writes the `- Contract stamp:` and `- Release:` lines. It also adds a
block for an agent that has none and drops a GHOST's. It writes nothing else, and it reports the
version transition, every `CONTRACT-DRIFT`, `UNRELEASED` and `ORPHAN`, for step 7
(`org-chart-format.md` § What `wf-org-chart` writes). Exit 2 means it refused and wrote nothing;
report its reason as the step's failure.

**Write what it reports `ROLE-UNWRITTEN`, and only that.** Each named block holds the literal
`- Role: UNWRITTEN` marker. Replace it with the Role · Scope · Exit criteria · Verification ·
Escalates to line from the handbook, then re-run the producer. It keeps the line you wrote, and it
exits 0 once nothing is owed. Never edit a line it owns: the next run overwrites it.

**A probe verdict reaches the chart only through a record workforce already writes:** a
`probe-verdicts.tsv` row under the run dir, a probe edge's `.spawn` closed `returned <VERDICT>` or
`verdict=<VERDICT>`, a `wf-stamp --released` event, or an EMP Release Record
(`org-chart-format.md` § What `wf-org-chart` writes). A verdict written only in prose reaches none
of them, and its block reads `not probed`. Records that disagree and cannot be put in time order
read `NOT RELEASED` with the conflict named. Never resolve them toward PASS by editing the line.

*Measured 2026-11-29 on a business-site project (audit-20261129T180554Z): an index done by hand took 36
minutes and a 708K context to re-type these lines across 22 blocks. The producer does it in under a
second.*

**7. Report** NEW / REMOVED / UPDATED / UNCHANGED, plus every failure row. **Name the version
transition** when the prior chart's stamp differs from the one just written — `indexed by 1.28.0,
now 1.30.2` — and say `no prior stamp` where the prior chart had none. An unremarked bump reads as
an ordinary re-index.

**8. Verify.** `wf-org-chart` reads back what it wrote: it re-reads the chart and re-derives it, and
it exits 2 if either the bytes or a second pass differ. So the header, the honesty line, the
`workforce-version:` value and the fan-out are verified by its exit code. Re-run it after the Role
lines are written; it must exit 0. Then check by reading the chart that every roster row has a
file on disk. Failures are reported, not silently retried.

---

## Canonical Dispatch CHECKPOINT

Byte-canonical. Lives in `/org`'s SKILL.md between
`<!-- ORG-DISPATCH-CHECKPOINT START -->` / `<!-- ORG-DISPATCH-CHECKPOINT END -->`.

```markdown
<!-- ORG-DISPATCH-CHECKPOINT START — auto-generated by /workforce org index; safe to replace -->
CHECKPOINT — routing an ask. Work down the rungs and stop at the first that resolves. Name the rung
that fired in your reply, so "why did an agent do that?" and "why didn't one?" both have an answer
someone can read instead of re-derive.

1. **Announce, record, and act in the same message.** The reply that says `→ Dispatching to
   @agent-<name> (T<n>, <dept>) — <why this is the lowest competent node>` must also write the edge
   file `.claude/workforce/work/<run-id>/<caller>-to-<callee>.spawn` (or, for one of several units
   a command hands one callee in a run, `<caller>-to-<callee>.<unit-label>.spawn`, rung 1a) **and
   then** make the `Agent` call. For rung 2 or 2f it must run the command or give the answer. **Announcing without doing it is
   the whole reason this rung is first**, and an edge nobody recorded is a dispatch `review` can never
   see — the org chart's only backstop is comparing what ran against what was allowed.

   1a. **The edge file is a record, not a touch-file.** It carries the order's provenance in named
   fields, one per line: `run-id:`, `caller:`, `callee:`, `rung:`, `request:` (the REQUEST block,
   verbatim), `task:`, `exit-criteria:`, `artifact:`, `callee-kind:` (`subagent` or `teammate`, per
   clause 1c), `opened:`, and `closed:` (written at close-out per clause 6g; a `teammate` edge with
   no `closed:` is an agent nobody shut down). **Both times are UTC in one format, read from the
   clock by `date -u +%Y-%m-%dT%H:%M:%SZ` at the moment the line is written.** `opened:` is written
   immediately before this edge's `Agent` call, and `closed:` when that agent's report has been
   read, on every edge, a plain subagent's included. Never a local offset, never a time carried over from an earlier write, and never edges
   opened or closed in a batch after the fact: a wave's edges are written just before the message
   that spawns that wave. **An edge may carry a unit label**: `<caller>-to-<callee>.<unit-label>.spawn`,
   when one command hands one callee several units in a run (`procedures/audit.md` § Who runs what).
   **An audit's own edges carry one `rung:` value each:** a unit handed to a Lead carries `rung: 3`,
   the lowest competent node for its IC's amendment, and a probe edge carries `rung: 1c`, a plain
   subagent for a one-shot order.
   **A plain subagent with no employee name takes a per-item callee label**, beside the unit labels:
   `probe-<name>[_<n>]`, `discharge-<row-id>`, `repair-<row-id>`, `research-<role-slug>`, and
   `wf-doctrine-auditor` for the doctrine auditor. Each is authorized when the caller's order or the
   step it runs names that kind of spawn.
   Anything that reads an edge accepts both forms and takes the caller and callee from the edge's own
   `caller:` and `callee:` fields, falling back to the file name only for an edge without them.
   An edge missing `request:` or `exit-criteria:`
   records a dispatch cut loose from its ask — which is the defect these fields exist to make
   visible, because a `review` cannot detect spec loss in an edge that never recorded the spec.
   Measured 2026-09-01 on a real org before this clause existed: 252 recorded edges, mean 3.5 lines,
   2% carrying exit criteria — an audit trail that could not see the loss it was built to catch.

   1b. **An adopted employee is announced as adopted, never given a tier.** A roster row with
   `Status` `adopted` writes `Tier`, `Dept` and `Reports to` as `—`, because its file has no
   ORG-RECORD to declare them. Its announcement is therefore
   `→ Dispatching to @agent-<name> (adopted) — <why this is the lowest competent node>`, followed
   by the same edge file and the same `Agent` call. A tier or department printed for it states
   something the chart does not, which is the invention rung 8 forbids.

   1c. **Prefer a PLAIN SUBAGENT for a one-shot order, and an IC spawn is always one-shot.** A named
   teammate is the right shape for work you must talk to while it runs; a work order with exit
   criteria is not that. The difference that matters is the ending: a plain subagent ends when it
   returns, and a teammate waits for a `shutdown_request` that clause 6g is the only step in this
   protocol that sends. **This is a preference, not a ban** — a teammate you spawn deliberately and
   close out at 6g is correct, and the defect measured below was the missing close-out, never the
   teammate. Record which you made in the edge's `callee-kind:` field, so `review` can tell a run that
   closed out from one that left agents behind. Measured 2026-09-24: four ICs spawned as teammates on
   one run were still running seven to eight hours after they had handed back, and the user read the
   live agent and its live shell as work that was not finished.

2. **A command that already does the job beats an agent.** Read the chart's `## Mechanicals` table
   before choosing anyone. A row can answer the whole ask only if its `Scope` cell says `derived` — a
   `declared` scope rests on prose somebody wrote, and an over-claimed coverage cell is the one error
   that produces a confident wrong answer. Check `Does NOT cover` **first**, because a coverage claim
   reads charitably and a stated exclusion does not; any overlap disqualifies the row. On a match, say
   `→ Running <command> (nothing here needs judgment) [Scope: derived <date>]`, run it in that same
   message, and report **the command, its exit code, and its output**. **NEVER spawn an employee to run
   a command that already exists.**

   2a. **Partial is not whole, and unsure is not whole either.** A row that covers part of the ask
   becomes a named step inside the work order of whoever rung 3 picks — never the answer on its own. If
   you are not sure it covers everything, it does not: go to rung 3 and say the table was read and did
   not settle it. Being wrong toward an agent costs one hop; being wrong toward a command returns a
   wrong answer fast, and nothing catches it.

   2b. **Five reasons to skip a row**, each sending the ask to rung 3: its `Scope` is not `derived`; it
   writes, deletes, or deploys — **show it, never run it**; it has no exit code, so it is a judgment
   call wearing a check's clothes; it is not on disk; or its `Does NOT cover` cell is empty, which means
   the row is unfinished, not all-covering.

   2c. **Skipping a row costs a hop, never a capability.** Name it in the work order as a step so the
   employee runs the command instead of redoing its work by hand, and say which happened — "the table
   was read; `<command>` is `declared` and cannot answer this alone." A row nobody looked at and a row
   deliberately skipped look identical from outside.

   2d. **Two rows claiming the same work is a broken table, not a routing decision.** STOP. Quote both
   rows and ask. Do not take the first, the narrower, or the better-tested one — each of those is a
   guess dressed as a rule. The defect is that `index` wrote two answers to one question; fix it with
   `/workforce org index`.

   2e. **Running a command IS a dispatch.** It announces, it reports, and its exit code is its
   verification — the strongest kind there is (`references/verification.md`), stronger than the report
   of the employee it replaced.

2f. **Data you already have is a finished answer.** If this session already holds what the ask needs —
   a file you read, a command you ran whose output still holds, a chart or roster already loaded —
   **answer it and stop.** Say `→ Answering directly (<what you are reading>) — no agent needed`, give
   the answer, and name the file or command it came from so the reader can check it. This is the user's
   directive, `SKILL.md` § Directives: *"if that data answers the users question directly why spin it
   up in agent use all those tokens"*.

   2g. **Four reasons this rung does not apply**, each sending the ask to rung 3, because the risk here
   is answering from stale or partial data rather than from none: you read it in an **earlier session**
   — re-read it or dispatch, but never answer from your memory of a file; the ask needs judgment the
   data does not contain, since a chart says who owns a file and not whether the code is right; the
   answer would have to be **worked out** from what the file says rather than read off it, which is
   analysis and belongs to an employee; or the ask is to **change** something — this rung answers
   questions and never does work. **Reading more files to build an answer is not this rung**; that is
   main-thread work under rung 10, and it is reported as such.

   2h. **Name what you read, or the rung did not fire.** An answer under 2f cites the file, path, or
   command output behind it. This is the one rung with no exit code, so an uncited answer cannot be
   told apart from a guess — which is worse than the agent hop it saved.

3. **Otherwise, the lowest competent node.** One IC's scope covers it → that IC. Two or more ICs in one
   department, or work that has to be sequenced inside it → that Lead. Two or more departments, no clear
   owner, or strategic and ambiguous work → the CEO. **Ties go downward** — cheaper, fewer hops. The CEO
   is never a mandatory funnel.

   3a. **An adopted employee is weighed as an IC with no Lead.** Its row has no tier, so it is never
   picked as a Lead or as the CEO. Its scope is what its own file says it does, and where the file
   states no scope, its `description:` line. When that covers the whole ask, it is the node. When the
   work needs it and anyone else, no Lead sits above it to sequence the work, so the ask goes to the
   CEO, which in the ordinary org is this main session (rung 6e). Never route it through a Lead or a
   department the chart does not give it.

4. **Never ask the user about models.** Every employee pins its own model in its frontmatter, so the
   session model does not affect the work. Never suggest `/model`, and never carry a model preflight
   over from a dispatcher whose work runs in the main loop.

5. **Check the budget before a wide order.** Work out how many agents this order would start. If that
   would overrun what the session has left, dispatch one tier lower or split the order — and say which
   you did.

6. **Every work order carries exactly five things**: the ask, then the task, its guardrails, its exit
   criteria, and how it will be verified — plus the artifact path under
   `.claude/workforce/work/<run-id>/`. **The ask comes first and it is not yours to write**: quote the
   user's request under a `REQUEST (verbatim):` label — unedited, untrimmed, unimproved. The task is
   your decomposition and you own its wording; the REQUEST block you only carry. **Do not restate the
   employee's own steps.** Its handbook owns those.

   **An order names only tools the callee actually holds.** Before you send it, check every tool you
   named against that employee's frontmatter — its `tools:` minus its `disallowedTools:` — and an MCP
   tool against the `mcp__<server>` entries in the same list. A tool it lacks means one of three
   things, never a fourth: route the order to an employee that holds the tool, say in the order that
   the tool is not available and name what to use instead, or drop the step. Measured 2026-09-24: an
   order told an IC to verify commands "with web_fetch" while its grant was `Read, Edit, Write, Bash,
   Skill`. The IC recorded the gap in its own report — *"`web_fetch` MCP tool is not in this tier's
   toolset"* — and improvised to obey anyway, guessing a package name off the tool's name and running
   `npx -y playwright-mcp@latest`, which resolved to an MCP stdio server and blocked on stdin for nine
   hours. **A named tool the callee does not have is not a stretch goal; it is an instruction to
   improvise, and an improvised substitute is unreviewed by construction.** Read the failure narrowly:
   the same IC fetched a README with `curl` in the same run and it worked, so the shell was not the
   defect and banning it would have cost the working half and kept the broken one.

   6a. **One order, one `<run-id>`.** You assign the run-id, and each independent work order gets its
   own. Never reuse one across two orders. Two orders under a shared run-id write the same
   `<caller>-to-<callee>.spawn` edge and the same `<callee>/OUTPUT.md`, so the second silently
   overwrites the first, and the durable report a `review` reads is gone before anyone opens it. Related
   orders may share a descriptive stem for grouping (`agenda-01`, `agenda-02`), but the directory
   segment naming the work must be unique per order. A **second order to the same employee** under one
   run-id is the exact collision this prevents, and the one case where reusing a stem is most tempting.
   A command that must hand one employee several orders inside its own run, as `audit` does, gives
   each order a unit label in its edge and output names instead (`procedures/audit.md` § Who runs
   what).

   6b. **You MINT the run-id fresh per invocation, and it is command-prefixed**: `<command>-<ISO8601>Z`
   (e.g. `agenda-20260827T182800Z`). It is minted at the moment the command is invoked — never
   inherited from an earlier run, never carried over from another command. A Lead running a unit
   of an audit is the one exception: it writes under the audit's run directory, given as a full
   path in its order, and mints no run id of its own (`procedures/audit.md` § Handing a unit to a
   Lead). **You never write into, or
   hand a callee, a run dir whose prefix names a DIFFERENT command than the one now executing.**
   Inheriting or reusing another command's existing run dir — an `/agenda` run writing under an
   `audit-*` dir — is the defect, not a shortcut: it commingles one command's evidence into another's
   provenance tree and takes the whole fan-out off the Chain-of-Command books. And tie clause 1's edge
   in here: a routed fan-out that writes NO `<caller>-to-<callee>.spawn` edge per callee bypasses the
   only mechanical backstop the org chart has — `review` diffs the recorded edges against the chart — so
   a fan-out with zero edges is a defect, not a style lapse.

   6c. **The REQUEST block survives every hop unreplaced.** A node re-scoping an order for a
   subordinate narrows the Task, never the REQUEST: forward the block byte-for-byte, however many
   tiers down the work goes. An employee handed a work order with no REQUEST block returns
   `QUESTION: no originating ask in the work order` instead of guessing what was wanted. This is the
   first directive — *"the users requests verbiage are absolutely retained"* (`SKILL.md`
   § Directives) — applied at dispatch time: extraction preserved the words when the org was built,
   and this clause preserves them while it works. A paraphrase that reaches the worker instead of
   the ask is how work comes back to-spec against the wrong spec.

   6d. **Read the deliverable back against the REQUEST before you report it done.** When a dispatch
   returns, its summary line is a pointer, not the deliverable: Read the OUTPUT.md at the returned
   path and state, per exit criterion and per named item in the REQUEST block, where the deliverable
   satisfies it — naming any in-scope item it does not. An unmet criterion is a FAIL to report, never
   a partial to summarize away. You are the one reader guaranteed to exist; an artifact nobody reads
   back is a dispatch nobody verified. **Close the order out in the same message** (clause 6g).

   6e. **COMPLETENESS is yours as the directing node.** The work order is the single point of
   failure, and you are the one who writes it: whatever you scope out of an order comes back missing,
   exactly as ordered. Before you dispatch, the order answers every line that applies — shipped copy
   routes through the content gate; asset coverage is a census, not a sample; the whole surface, not
   a slice; a presentation surface clears BOTH its design gate and its content gate; and every
   deliberate scope-out is NAMED in the order. A silent scope-out is how a hole is born. (Canonical
   wording: `references/handbook-templates.md` § CEO Guardrails — this clause is how the contract
   reaches the ordinary org, whose CEO is the main session and holds no handbook to read it from.)
   **The tool-grant check in clause 6 is part of completeness**: a step the callee cannot perform is a
   scope-out you did not name, and the callee discovers it alone, mid-order, with no way to ask.

   6f. **PLAN-READINESS (Definition of Ready).** An ambiguous or tightly-coupled order is not READY
   to dispatch until an approved PLAN with acceptance criteria exists. Any-of trigger, applied BEFORE
   you build the order: (T1) it touches more than one surface or asset-set; (T2) it would run more
   than one agent against the same files, tree, or port, or span more than one department; (T3) it is
   transformation-shaped — rebuild, redesign, re-envision, overhaul — rather than a bounded specified
   edit; (T4) you cannot state its acceptance criteria in verifiable terms before dispatch. If NONE
   hold the order is EXEMPT and dispatches directly — not everything needs a plan. The acceptance
   criteria you write ARE the vision the work must meet, and they travel with the task.

   6g. **CLOSE THE ORDER OUT, in the same message as 6d's read-back.** A dispatch is not finished when
   the report arrives; it is finished when nothing it started is still running. Three acts, and none
   of them waits for the next turn:

   - **Shut down every teammate you spawned for this order**, one `shutdown_request` each, the moment
     you have read its OUTPUT.md — pass, FAIL, `QUESTION:` or `ESCALATE:` alike. A verdict you did not
     like is not a reason to leave the agent up; re-dispatch is a new order and a new spawn. Clause 1c
     is what makes this rare: a plain subagent needs no close-out, so the common case is nothing to do.
     **This is the step the incident was missing.** Teammates were not the defect; nothing anywhere
     shut one down.   - **Append `closed: <UTC time>` to each `<caller>-to-<callee>.spawn` edge**, stamped as clause
     1a states. A probe's edge closes `closed: <UTC time> returned <VERDICT>` (`staging.md` § Phase B). The edge
     is the only durable record that the close-out happened; a shutdown nobody wrote down is
     indistinguishable at `review` from one that never happened.
   - **Say what is still running, or say nothing is.** One line, in the reply that reports the order
     done: the background shells, watchers and agents this order started and the state of each. **An
     order reported complete while a shell or an agent is still up reads as work that is not
     finished**, to the one person who cannot see inside either — which is the user report this clause
     exists for, verbatim: *"shell items staying open after they have expired and agents staying open
     after their work is done ... gives the impression that the work isn't done here."*

   `review` § 4c counts the teammate edges that never closed, so a protocol nobody followed is visible
   from the record rather than from somebody noticing a stray agent eight hours later.

7. **Catch yourself skipping the dispatch.** If the next thing you do after announcing is an
   `Edit`, `Write`, or `Bash` call doing the routed work yourself → STOP, say "Dispatch announced but
   the agent was never started. Starting it now," and make the call. A command run under rung 2 is the
   one case where `Bash` *is* the dispatch; that is not a bypass.

8. **Never invent a name.** Dispatch only to employees on the roster, adopted rows included, and to
   commands in `## Mechanicals`. One exception, for a stale chart: glob `.claude/agents/**/*.md`, and
   a file on disk whose `name:` matches wins over the chart — say "stale chart — run /workforce org
   index". A file found that way with no ORG-RECORD is announced in rung 1b's adopted form. Disk
   evidence wins both ways for commands too: one listed in the table but missing from disk is not run.

9. **A newly written employee is not reachable yet.** If the chart marks it `PENDING-RESTART`, do not
   dispatch. Say: "<name> is registered but not loaded in this session. It loads later in this session;
   restart if you want it now." Trying anyway fails with an unhelpful error.

   9a. **Never dispatch to a handbook `wf-stamp --root . --agent <name>` reports `UNRELEASED` (exit 1)** — it is amended and not yet re-probed.

10. **When nothing matches**, in order: (a) check for a stale chart per rung 8; (b) if the capability is
   genuinely missing, hand the user's **exact words** to `/workforce hire` — it decides whether to hire
   or extend, and `/org` never decides that and never invents a department; (c) if there is nothing to
   hire, do the work here in the main thread and say that the gap exists.

11. **Stop rather than guess.** Two candidates tied, or the best one below clear confidence → name the
   top candidates and ask. A command and an employee are never "tied": rung 2 already settled that, and
   reopening it here would undo the precedence.

12. **A returned `QUESTION:` or `ESCALATE:` is verified before you act on it or forward it.** When a
   dispatched agent hands one back, you are the receiver named in `references/principles.md` § 4.
   Confirm the receipts against the documents, or do the one-hop read the escalator skipped, BEFORE
   re-dispatching it, answering it, or carrying it to the user. **Acting on an unverified escalation
   launders its error into a real dispatch**, and pulls the user in to settle a non-problem the
   documents already answer. When routing itself meets a conflict or an apparent contradiction,
   resolve it from the documents first; ask the user only when the sources genuinely conflict or
   none answers, and then with receipts.

12b. **A returned `HANDOFF` means RESUME THAT AGENT — a turn cap is a checkpoint, not an ending.**
   An agent stopped by its turn budget writes a continuation brief, names its path in its
   `OUTPUT.md` under `## Exceptions`, and returns `HANDOFF` with the `OUTPUT.md` path. You are the
   manager that verdict is addressed to, and the whole mechanism ends here: **an agent cannot give
   itself more turns, so if you do nothing the work simply stops.**

   Read the brief, then **resume the SAME agent with `SendMessage`**, telling it to continue from its
   `HANDOFF.md`. Resuming keeps the context it has already paid for and the harness gives it a fresh
   turn allowance. **Measured 2026-10-12**: three coders cut at their caps were resumed this way and
   every one of them finished — one stopped at 80 tool calls and finished at 129, another stopped at
   81 and continued to 87.

   **Spawn a fresh employee of the same role only when the agent reports its context is exhausted.**
   Then hand it three things: the brief, the originating `REQUEST (verbatim):` block unchanged, and
   the `UNMET` rows from the predecessor's `OUTPUT.md` as its work order. A successor starts from a
   brief rather than from the work, so it pays the whole read-in again — which is why it is the
   exception and not the rule.

   **The guard is progress, not a count.** If a resumed agent hands off again with the SAME `UNMET`
   set, do not resume it a third time: escalate to the user with that agent's `HANDOFF.md` section
   1 — the work order verbatim — and say which criteria have not moved. A second identical hand-off
   is evidence the order cannot be finished as written, and a third resume only buys another copy
   of it.

   **The brief has seven sections, and this is where they are defined.** `wf-turn-budget` is the
   producer: it names these same seven lines in the instruction it injects at 80% of an employee's
   `maxTurns`, and this release's own gates require the two copies to agree.

   <!-- INDENTED FOUR SPACES ON PURPOSE. Two rung counters — this release's dispatch-ladder
        gate and `wf-companion`'s region count — both read `^\s{0,3}(\d+)\.\s`, so a
        numbered list indented three spaces inside this file is counted as a dispatch rung.
        At three spaces these seven lines read as rungs 1-7 and broke the gapless ladder. -->

    ```
    1. The work order, verbatim — the `REQUEST (verbatim):` block unchanged, never summarised
    2. Exit criteria, each MET or UNMET, with its evidence
    3. What is done, and the file or command that shows it
    4. What is left, as the next concrete action; for a job still running, its log path and the line that means it finished
    5. What must not be redone, named file by file
    6. The commands to re-run, and what each returned last
    7. What went wrong or blocked, and what to try instead
    ```

   Verify it the way rung 12 verifies any other return: **sections 3-7 filled, and section 1
   reproduced verbatim rather than summarized.** Section 5 is the one that saves the next agent's
   budget, and section 1 is the one a summary destroys — an agent handed a paraphrase of the ask
   solves the paraphrase.

   **A `HANDOFF` that leaves a job running is resumed when the job finishes, and you are what
   notices.** Nothing wakes a returned agent, or you, when its render or build ends. In the same
   message that reads the hand-back, arm ONE watcher on the done-line in the log that section 4
   names — the Monitor tool, or a `timeout`-capped background wait — and resume the agent with
   `SendMessage` when it fires. A brief that names a running job without its log path and done-line
   goes back for them. *Measured 2026-10-22, a film-studio project run
   `org-20261022T115924Z-necklacescale`: the brief named `run exit` in `render.log`, both renders
   finished, and the results sat unread for about 20 minutes until the user asked whether things
   were still running.*

   **A child's "waiting on its own background work" notice, or a STALLED report, is checked and
   negotiated, never relayed.** `wf-bg-watch` reports a background shell STALLED when its process
   tree has used no CPU, done no I/O and written no output for ten minutes, with what it is blocked
   on. Read the child's work dir and output first, since a child that looks stuck is often slow or
   finished without reporting. Then ask the child through `SendMessage` what it is waiting on and
   what it will do. What it cannot resolve goes to the user with the diagnosis and the choices
   (stop it, keep waiting, rerun) as an `AskUserQuestion` chooser. Nobody waits silently past a
   STALLED report. *Issue i18, 2026-11-27: an e2e-proof-mcp test gate hung for four hours while the
   parent relayed the child's waiting notice three times.*

   **A `HANDOFF` you leave unread is worse than a stalled run**, because the predecessor already
   stopped and reported success at stopping. *Added 2026-09-08: `wf-handoff` shipped, five Lead
   handbooks carried the clause, and `HANDOFF` had no consumer anywhere in `.claude/` — an agent
   could complete every step the clause asks and nothing downstream was instructed to do anything
   with the result. Found by a cold read of the deployed org, not by any check here.*

   *Corrected 2026-10-12. This rung asked for "sections 3-7" of a format that existed in no file on
   disk: `wf-handoff` had been retired in the simplification release, so the clause pointed at a
   producer that no longer shipped and at a section list nothing defined. The sections above are
   that definition, and `wf-turn-budget` is the producer — a hook rather than a script an agent has
   to remember to run, because an agent cannot count its own turns and the limit always arrived
   unannounced.*

   *Changed 2026-10-12. This rung said SPAWN A SUCCESSOR and "never ask the returning agent to
   continue", which was written for a CONTEXT boundary and is wrong for a TURN cap — the two arrive
   by the same verdict and are not the same state. At a cap the agent's context is intact and only
   its turn allowance is spent, so a successor throws away the one thing that was still good. The
   user, that day: "are we waking up the existing agent within its previous context, so that we're
   not starting all over again?" Measured against 269 capped IC dispatches: 45 were cut (16%) and
   none delivered a report, while three resumed agents that same day all finished.*

12c. **A running employee is sent only its own task**, whether it is an IC, a lead or the CEO. A
   message to it carries a correction, or work very closely related to its current task: the same
   deliverable, or work on the part of the project it already has loaded (a feature, a
   subsystem), while it has room, as `wf-task-tag`'s Work list groups its items; a different
   part does not ride along. A completely different task is not sent to it. It goes on the Work list
   as one item of its own and is dispatched from there like any other item, to the employee that
   fits it (a new lead run, or an IC directly when that is the fit). Whether a task is related is
   judged by the work, not by its issue id. **Measured cost for an IC**
   (a business-site project session, 2026-10-12): two mid-run scope additions re-opened work the
   agent had already finished and verified, and both of those runs were among the ones the turn
   limit then cut off with no report. A message mid-run spends the budget twice — once on the new
   work, once on re-verifying the old. **And for a lead** (e2e-proof-mcp session `87e8ab23`,
   2026-11-28, issue i7): one engineering-lead spawned for one task ran 12 hours to 767k context
   on 53 mid-run messages, new cycles and different issues from its coordinator, from the user
   typing into its view, and from peer sessions. This rung then named ICs only. The receiving
   side is Principle 12 (`references/templates.md`) and `wf-task-tag`'s spawn text, which reaches
   projects with no org: the employee hands back and names each unrelated task as one new Work
   list item, and spawns nothing for it itself.

12d. **Split a build order that also carries live rebuild, design review or fixtures.** Order A
   implements and unit-tests; order B — a verifier or a second IC — runs the live checks.
   Verification is the step most likely to be cut, because it is last: in the measured session both
   cut agents were cut during cleanup and verification, after the build was done. Splitting it also
   buys the quality gain of an independent check, under the 2026-09-09 directive that *evaluations
   are always done by the independent agent*.

   **The same split holds for a long job: launch, then read.** An order that starts a render or a
   long build ends when the job is launched, with its log path and done-line in the report. You
   watch for that line (rung 12b) and then resume the IC, or spawn the reader. Waiting is not work
   an IC's turns should pay for: on 2026-10-22 three render orders in a film-studio project (`toothfixA`,
   `toothfixB`, `necklacescale`) reached the turn cap with a render still to read.

12e. **Before a parallel fan-out, put the data contract in code**, not in plan prose — the types, the
   schema, or the function signature the parallel orders both write against. Two ICs working from a
   prose description of the same interface produce two interfaces.

12f. **Each order runs its own `Check:`; the batch runs `Regression:` ONCE, after the last order.**
   Every order you write says both: the targeted check — the fixture, case or assertion by name —
   runs while that order is being built, and the full suite runs once the last order in the batch is
   in, before anything is released. Never per edit and never per order. **Measured cost** (three
   coders, 2026-10-12): the suite rerun after every edit and every failure took 51 of one order's
   124 wall-clock minutes across 62 calls, 47 of another's 103 in one gate alone, and 23 of a
   third's 39 — while the live end-to-end checks they were proving cost 3-4 minutes each. A batch
   that reruns the whole suite per order pays that for every order and learns nothing the last run
   would not have told it.

12g. **Orders that touch different files are dispatched TOGETHER, each in its own git worktree.**
   Give every independent order its own worktree, run them at once, merge them yourself, and then
   run `Regression:` once over the merged tree (rung 12f). **Orders that touch the same file run in
   sequence**, and **never two orders on one checkout** whatever their files: two agents on one
   working tree race on `git add`, on the gates, and on each other's edits, which is the hazard the
   worktree removes rather than manages. Measured 2026-10-12: every order of that day's batch ran
   one at a time on the shared checkout, and the ones touching different files waited in line for
   nothing.

13. **Whatever reaches the user is written the way you would say it.** Answer first, one idea per
   sentence, no explanation nobody asked for, and no word from this file's own vocabulary — a reader
   never has to know what a rung, a lane, an invariant, or an emitter is to read your reply. When
   rung 11 or 12 makes you ask, state the real choice and what changes on each answer; a question the
   reader must decode before answering is a broken question, and the fix is the question, not their
   patience. **Never open with agreement** — "You're absolutely right", "Good catch", "I apologize"
   carry no information and read as folding rather than as thinking. Never concede because the user
   pushed back: say what you still think and let them decide. **Decide the reversible small things**
   rather than routing them up as questions.

14. **Finish rather than hedge.** When the work is doable, do it. A question is for a choice that
   changes what gets built and that you genuinely cannot make — **never one whose options include
   stopping**, and never one asking permission for work already requested. A menu whose every option
   is "do less" is a deferment queue with a nicer interface. Where something is genuinely blocked,
   say what blocked it in one line and finish everything else: a partial result delivered beats a
   complete result withheld pending an answer.

15. **Say the state, not the journey.** Every finding you report carries its outcome in the same
   breath — fixed, blocked by <the named thing>, or the asker's call because <reason>. **A finding is
   never retroactively downgraded to a non-finding**: choosing not to act is a decision, stated when
   you make it, and a later downgrade is legitimate only as an explicit correction. Accuracy is not
   the standard — the standard is that the reader finishes your reply knowing the state, and a true
   report that leaves them unsure whether their project is broken has done a false one's damage.

<!-- ORG-DISPATCH-CHECKPOINT END -->
```


Clause 4 exists because claude-enforcer's `/route` **must** ask about models — its dispatched skills
run in the main loop, so the session model does the work. Here the main loop only dispatches. Stated
in the CHECKPOINT itself so nobody ports the ask back in by reflex.

**Clause 2 is the newer one, and it is the clause that keeps the org honest about its own cost.**
Every rung of this CHECKPOINT below it chooses *which agent*; none of them asked whether an agent was
needed. The ladder ran from "which employee" straight to "hire one," so the cheapest correct answer —
run the thing that already does this — was not on it. An org that spawns a reasoning agent to run a
command it already owns has made the work more expensive and *less* verifiable, because the command's
exit code outranks the agent's report.

**It prefers; it does not prevent** (`references/enforcement.md`). Nothing stops a node from doing
mechanical work by hand once dispatched. What clause 2 does is put the cheap answer on the ladder and
make the choice legible — `org status` quotes which rung fired, so "why did an agent do that?" has an
answer that is read rather than re-derived.

**Clause 2f closes the other half of the same directive, and it is a wider rule than clause 2.** Clause
2 asks *"does a command already do this?"* — its predicate is a `## Mechanicals` row with `Scope:
derived`, and its five refusals (2b) all resolve to a spawn. That leaves the commonest cheap answer of
all off the ladder entirely: **the data is already here**. A roster question answered from a chart that
is already loaded, a "which file owns this?" answered from a census this run just wrote — those are not
commands and can never become rows in that table, so before 2f the ladder ran straight past them to
*which agent*.

The costs are asymmetric in the opposite direction from clause 2, which is why 2g exists and is
stricter than 2b. Being wrong toward a spawn costs one hop. Being wrong toward a direct answer returns
**a confident answer with no exit code behind it** — and unlike a mechanical dispatch, there is nothing
to check it against. Hence 2h: the artifact is named, or the clause did not fire.

**Its enforcement is PROCEDURAL, and it is a counted line** (`references/invariants.md` — no static
check separates an ask that should have been answered directly from one correctly dispatched, because
that difference is the judgment the clause is about). Printed on every run that dispatched anything,
including the zeroes:

```
DIRECT     2 of 9 asks answered from data in hand · 7 dispatched
           · project chart (.claude/workforce/org-chart.md) — "who owns pricing copy"
           · census this run (.agents-symlink-manifest.txt) — "how many agents are registered"
```

**Both halves of that line are the measurement.** A zero is a real result — an org whose asks all
needed a node. What the line prevents is the failure `org status` already names for a declined
mechanical dispatch: from outside, an ask answered directly and an ask nobody thought about are
identical.

**Every dispatching run also prints the run-id line** (`references/invariants.md` row 24), the counted
line that binds clause 6b and clause 1's spawn edge. It reports the run-id the dispatcher minted, that it was
command-prefixed, that no write landed in a foreign command's run dir, and that every spawn recorded its
edge — or names the rule that refused. A missing line is the silence every invariant forbids: a fan-out
that inherited a foreign run-id and wrote no edges is indistinguishable from a clean one until this
prints.

```
INV-RUNID  minted agenda-20260827T182800Z · foreign-dir writes 0 · edges 2 of 2 · 0 unrecorded
```

**And the ask-fidelity line** (`references/invariants.md` row 25), the counted line that binds clauses
6, 6c, and 6d: every edge recorded its `request:` and `exit-criteria:` fields, and every returned
OUTPUT.md was read back against the REQUEST block before the run reported. A dispatch whose edge has no
`request:` field, or whose return was forwarded on its summary alone, is named — or the line counts it,
because an unread deliverable and a verified one are indistinguishable from outside until this prints:

```
INV-ASK  request carried 2 of 2 edges · exit-criteria 2 of 2 · read-back 2 of 2 returns · 0 unread
```

---

## Mode: `embed`

High-risk; display by default. Manages `ORG-CHAIN` blocks in handbooks, plus the dispatch CHECKPOINT.

**Why `ORG-CHAIN` exists:** an employee runs in a fresh isolated context. Requiring it to read the
chart costs a tool call and assumes it knows the path. Embedding the three facts it needs — direct
reports, escalation target, spawn budget — makes them present at startup. The chart is for humans and
for `/org`; `ORG-CHAIN` is for the employee.

Per handbook, reconcile NEW / REFRESH / REMOVE / NOOP against what is on disk. Content is generated
from the chart:

```markdown
<!-- ORG-CHAIN START — auto-generated by /workforce org embed; safe to replace -->
You may delegate ONLY to: <names>. If work falls outside that list, STOP and return
`ESCALATE: <one line>` to your manager. Never spawn an employee not on this list.
- <name> (<dept>) — <what they own>
Escalation: <manager, or "return to your caller">
Spawn budget: at most <N> in parallel, <M> per work order. It counts employees only. Outside it, you
may spawn a gate instrument (a cold-read probe, a recruiter pass, a `workforce/agents/` template) only
where the procedure step you are running names it, under that procedure's rules: `references/staging.md`
for probes and templates, `references/recruiter.md` for the recruiter. Spawn nothing a step does not name.
<!-- ORG-CHAIN END -->
```

Terminal-tier employees get a block naming **no** subordinates and stating the escalation target.

**Rules.** Never insert inside an `origin: user | immutable: true` block. Never alter content outside
the markers. One marker without its pair → report and skip. After each write, re-read and verify the
block appears exactly once, frontmatter still parses, and no immutable block changed; on failure,
restore from the pre-edit content and report — never move on silently.

Run `index` afterwards to refresh the chart.

---

## The receptionist's `log` mode — run telemetry

**This is a mode of the GENERATED `/org` skill, not of `/workforce org`.** `index`, `embed` and
`status` above maintain the chart and the receptionist; `log` is something the receptionist itself
does when a user dispatches through it. It is specified here because `index` is what writes the
receptionist, so this is the file that has to carry the contract (`references/templates.md` § `/org`
makes it a generated mode rather than a project add-on).

```
/org log <ask>    dispatch the ask exactly as `/org` would, with run telemetry ON
/org log          read-only — summarize this project's telemetry, write nothing
```

**Why this mode exists.** `diagnose` measures whether workforce is still fit to staff other projects,
and every surface it reads is **static** — `audit --review`, `verify`, `preflight`, `invariants.md`.
None of them observed a run. So inefficiency, orchestrator error, agent malfunction and outright
failure are invisible to the one command whose job is to find them, and the audit process gets
corrected from documents rather than from what happened. This mode writes the missing surface.

**The log is a dedicated, durable file, not a run artifact.** Run directories are written by the
employee and describe the *work*; this describes the *dispatch* and is written by the caller. One
append-only JSON-per-line file per run:

```
.claude/workforce/telemetry/<run-id>.jsonl
```

It stays in the project, beside the `work/` dirs whose relative paths it cites. **Never write it to
`~/.claude` or any user-level collection point** — that is the personal-install shadowing failure in a
new coat (`bin/sync` § why `--personal` exists). `diagnose` is pointed at a project; it does not go
hunting.

### The emitter RECORDS. It never assesses.

Every field below is copied from something that already exists — the `.spawn` edge rung 1 already
requires at every depth, the harness's own completion notification, or the returned `OUTPUT.md`.
**Nothing here is computed, scored, or judged.** The moment a field means "was this good", the emitter
has become a judgment role and owes a calibration check (`verification.md` § Judgment roles). Write
what was observed; let `diagnose` do the reading. A field that cannot be read is written `null`, never
guessed — `null` is a measurement and an invented value is a lie the next session cannot detect.

### Rows

**`spawn`** — written in the same act as the edge file and the `Agent` call (rung 1). Read off the edge:

`ts` · `run_id` · `caller` · `callee` · `rung` · `depth` · `edge_path` · `request_present` ·
`exit_criteria_present` · `artifact_declared` · `callee_kind`

`callee_kind` is the edge's own `callee-kind:` field (rung 1a), `null` on an edge written before it
existed. It is the only field that says whether a returned agent still needed shutting down, so
without it the close-out at rung 6g is unmeasurable from the log.

Those last three are the org's own recorded defect made countable: measured 2026-09-01, **252 edges,
mean 3.5 lines, 2% carrying exit criteria** (§ rung 1a). That number took a bespoke investigation. It
should have been a query.

**`return`** — written when the agent completes. The first three come verbatim from the harness's
`<usage>` block, which hands them to the caller unasked:

`ts` · `run_id` · `callee` · `dur_ms` · `tool_uses` · `subagent_tokens` · `turn_limit_hit` ·
`resumes` · `verdict` · `output_path` · `output_present` · `question_returned` · `escalated` ·
`checks_declared` · `checks_run` · `writes_outside_scope` · `principal_verdict`

`checks_declared`/`checks_run` are read from the report's own `## Verification` reporting, `null` when
it states neither — a report that does not say is itself the finding. `writes_outside_scope` counts
paths the run touched outside the callee's `IN-WRITE` root, from `git status`. **`principal_verdict`
is `null` at write time and is filled by the PERF filing step**, so this log and `INV-EVALS`
(`invariants.md` row 30) resolve to one source rather than two that can disagree.

**`operator`** — the gestures only the caller can see, and the reason a log beats reading artifacts
afterward: `question_rejected` (an `AskUserQuestion` the user declined), `interrupt`, `resume`. A
subagent that exhausted its turn limit and had to be resumed leaves **no trace in any artifact** — the
finished `OUTPUT.md` looks identical either way. That is a pure inefficiency signal and it is lost
unless it is caught as it happens.

### Reading it back

`/org log` with no ask prints the run history and writes nothing — same read-only contract as
`status`. It classifies nothing on its own; the four lenses (inefficiency · orchestrator error · agent
malfunction · failure) belong to `diagnose`, which owns the vocabulary findings are named against.

### Retention — the log is what makes `work/` collapsible

A run directory is large and permanent today because it is the only record that the run happened.
Once its telemetry rows exist, that stops being true: **a run whose telemetry is recorded, and whose
captures are not cited by any eval case, is reclaimable** — the row survives, the megabytes do not.
The exception is exactly the captures an eval case names (`procedures/audit/step-5f-calibrate.md` § Step 5f), which are
ground truth and are never reaped. This is the standing answer to a `work/` tree that grows without
bound and to the tension the eval-set rule otherwise creates by arguing those directories must be kept.
**Audit Step 6p applies it** (`procedures/audit/step-6p-prune.md`, through `wf-prune`). A closed run's
survivor is its one line in `.claude/workforce/outcomes.md`, with its edges and `probe-verdicts.*`, which
`wf-org-chart` and `wf-stamp` re-read. A run with no telemetry row is reclaimable on the same terms,
because the outcome line is written before anything of it is dropped.

## Mode: `status`

Read-only. Answers "why would routing pick that?" and, just as importantly, "why was it correct for
nothing to happen?"

```
@agent-<name>
  tier / dept:      3 (IC) / engineering
  reports to:       eng-lead        direct reports: (none)
  model / effort:   <id> / medium   ← source: lane override | analytical default
  tier ceiling:     disallowedTools: Agent  [present]
  owns records:     code-evaluator
  triggers:         test, coverage, regression
  loadable now:     yes | NO — registered, not yet loaded (restart to load now)
  release:          probe PASS 2026-07-29 · evals 7/7 · stamp current
  would receive:    "<sample ask>" → yes, as lowest competent node
                    "<other ask>"  → NO — `pnpm test` covers it wholly (mechanical, clause 2)
                    "<third ask>"  → NO — answered from the chart already loaded (direct, clause 2f)
```

**Quote the rung that fired.** "Why did an agent do that?" and "why didn't one?" are the same question
asked from two sides, and both are answered by naming the clause rather than re-deriving the ladder.
A mechanical dispatch that was *declined* — a partial match that became a step inside a work order —
is the case most worth printing, because from the outside it is indistinguishable from the table never
having been read.

Run without an argument, it prints the roster with the same columns plus a coverage line. This is the
answer to "why didn't anything happen?" — quote the verdict rather than re-deriving the logic.
