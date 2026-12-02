# audit — Step 7: close

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session, which writes `report.md` itself and never delegates it
  (`platform.md` fact 25).
- **Reads:** every Run Invariant, `deferred.md`, this run's `.spawn` edges and telemetry, the
  conversion journal, and `CLAUDE.md`.
- **Writes:** under `--review`, nothing: the report goes to the terminal only, and `wf-upstream`
  does not run (`modes.md`). Otherwise `<run-dir>/report.md` and the same text to the terminal; in `deferred.md`, only a
  row first found at this step, because Step 6b wrote every row it classified
  (`step-6b-discharge.md`, Settled here); one file per another-repository row under `<config-root>/workforce/upstream/`
  (`wf-upstream --execute`); and `platform-local.md` when a `PASS` was measured some other way.
- **Waits for:** Step 6c.
- **Runs beside it:** nothing.
- **Asks the user:** nothing. It names no command for the user to run, except an interactive
  run's HELD hand-back, whose `!` command is printed as that row's carrier (Settled here). Under `--review` the closing command is
  the only one the run tells the user to run (`modes.md`).
- **Owes the release gate:** nothing. It reports each handbook's release state.
- **Settled here:**
  - **The later-session exemption.** No survivor of `procedures/discharge.md` § Classification,
    1 to 4, is refused by the BLOCKING "names this same command in a later session" test below. Each
    names a precondition this run cannot change: another repository, a measured host limit, the
    user's own rule, or the user's answer or command. That covers every HELD row, a `DECIDED` row
    and an unrun hand-back alike (`step-6b-discharge.md`, Settled here).
  - **A HELD row is printed as a residue row with its carrier, picked by run mode.** In an
    interactive run a hand-back's carrier is its `!` command. In a headless run every held row's
    carrier is the "asked at the next full interactive audit's Step 6b" line, never a command,
    because a headless run emits none. This is the precondition-refused exception to the rule
    below against naming a command for the user to run. Printing a carrier is not an emission:
    `INV-BUDGET`'s `hand-backs` does not count it.
  - **A Step 6-F kind held on a refusal no tool may clear**, a fail-closed hook row or a settings
    file `wf-catalog` cannot parse, is printed as a residue row with the file's path and the exact
    row or parse error `wf-catalog` printed. It is the one sanctioned residue that is neither a
    command nor a question, and the homework ban below excepts it by name
    (`step-6-f-evaluator-retire.md`).

---

## Step 7 — Close

**A fast-path run's report** (`procedures/audit.md` § The fast path) is `wf-due`'s output before
and after, each passage rewritten with its handbook and probe verdict, the `wf-passages --record`
lines, and one line naming every step the fast path skipped. Nothing else below applies to it.

**WRITE THE REPORT, then print it.** Everything below goes to
`${CLAUDE_PROJECT_DIR}/.claude/workforce/work/<run-id>/report.md` **and** to the terminal — the file
first, so a run that dies mid-report still leaves what it had. **The orchestrating session writes this
file itself and never delegates it:** its name matches the pattern the harness refuses a subagent's
`Write` for (`platform.md` fact 25).

*Measured 2026-08-03, second real audit. `dispositions.md` and `deferred.md` were written because they
had been fixed that morning; **every counted line in the report was printed and lost** —
`INV-DIRECTIVES`, `INV-EMBEDDED`, `INV-BACKUP`, `EDGES`, `CATALOGS`, `DIRECT`, the Budget Receipt, the
Execution Summary. Zero files on the target contained any of them afterward.*

**This is the fourth defect of one shape**, and the previous three were closed the same day: work
computed correctly, reported honestly, and given no durable home. The tell is always the same — the
run *says* the right thing and the tree cannot prove it later.

**Why it is not cosmetic.** `INV-DIRECTIVES` is the count that proves every sacred block was extracted
**before** anything could be deleted. On that run 13 directive files were extracted and the number
saying so is gone, so the completeness of the extraction is now unverifiable from the tree — for
exactly the population the gate exists to protect. **A number that gated a destructive step and then
vanished is indistinguishable from a number nobody computed.**

**One file per run, never overwritten.** The run-id is already in the path, and comparing two runs is
the only way to tell whether a change helped — which is the whole argument for dependable outcomes
(`conversion-taxonomy.md` § SUCCESSION, user directive).

**Print the Run Invariants block first** (`references/invariants.md`). **Every row that file
enumerates**, present including the zeroes, before any finding — the count lives there and is not
restated here, which is how this line came to say "ten" while the table held eleven. One row prints
elsewhere: `INV-PERMS` goes last, with the permission findings `audit-setup.md` § Permissions places
there on the user's directive.

**`INV-DEFERRED` is among them** (`references/deferred.md`): rows carried in, discharged, decided,
added, and AGED, with the arithmetic balanced against the queue on disk. An audit that adds work to a backlog
already stalled reports the AGED rows in the Execution Summary beside its own findings. It answers a different question from the rest of the report —
not what this run *did*, but what it *upheld* — and a row that cannot be computed prints `NOT UPHELD`
with the reason rather than being omitted.

A missing row is indistinguishable from a gate that never ran, which is precisely how five rules in this
project came to be written and unwired.

### BLOCKING — the closing report carries NO "what I did not do" section

**A finding that proposes a change IS a deferred row, and it is classified before it is printed.**
`INV-CLOSE` classifies rows in the queue; a proposal narrated in the closing report was never a row, so
**nothing classified it and no arithmetic counted it.** That is the fifth side of the defect rows 14–17
exist for: `INV-DEFERRED` counts a queue correctly while a finding that never entered the queue walks
past every gate in prose.

**MEASURED 2026-08-04**, a real run closing under a section titled *"Two things I did not do"*:

| What it said | Why it is not an outcome |
|---|---|
| *"Proposed, not hired"* — a fifth department | a real precondition was cited, which makes it **QUEUED with that precondition named** — not a paragraph |
| *"shrinking a live org is transfer/retire, and **that's your call**"* | cites no shipped rule. `discharge.md` § Classification — three outcomes, and there is no fourth: **"a user decision" is no longer a queueable category** |

**So every proposal this run generates is routed through the same three outcomes as a queue row**, and
`INV-CLOSE` counts it:

| Outcome | When |
|---|---|
| **DISCHARGED** | the default. The run does the work now |
| **DECIDED** | it turns on a preference no evidence in the project can settle — put in the **one consolidated prompt**, then **applied in this run**. Never printed as a question the user must come back to, except a HELD row, printed with its carrier (Settled here) |
| **QUEUED** | **only** survivors 1 to 3 of `procedures/discharge.md` § Classification. A settings/frontmatter write the self-modification classifier refused is NOT a host limit (`deferred.md`): it is a hand-back row, HELD until the user runs its command (survivor 4) and closed as `step-6b-discharge.md` states, never queued |

**A proposal about THIS project's own org shape can NEVER be QUEUED.** It is not another repository and
it is not a host limit, so it is DISCHARGED or it is DECIDED. "That's your call", "proposed, not
hired", "left to the user", and any section titled *what I did not do* are **none of the three**, and a
report containing one is corrected before it is printed.

**An over-ceiling handbook is DISCHARGED, never DECIDED — the worked case of the line above.** It is
not even a preference the one consolidated prompt may carry, because it has no legal either/or: the
split is performed this run (`procedure-for-procedures.md` § The handbook length ceiling). *Leave it as-is*
accepts a longer handbook, which `review` step 8 forbids; *trim / condense / compress* drops the user's
verbiage, which directive one forbids — so the only resolution is the split, and a resolution with one
legal outcome is not a question. **IF a run is about to raise a picker, print an optional-refinement
offer, or write a "want me to split these?" line for a handbook over the ceiling → STOP and perform the
split.** The picker itself is the defect. *Added 2026-08-20 after two runs handed the length back — one
as an optional "want me to take these on?" list at the close, one as a Leave-as-is / Trim-under-150
picker mid-run. Both are the deferment queue the 2026-08-10 directive forbids, and Trim is a directive-one
violation on top of it.*

**AND IT NEED NOT BE A SECTION.** *"The sweep is now unblocked but I did not run it — it's a separate
gesture and you asked for X"* is a closing sentence, phrased as a status note, naming a command for the
user to type. It carries no heading for the rule above to catch and it is the same act. **IF this report
is about to name a command for the user to run → STOP and run it**, unless a precondition refused
(a HELD row's carrier is that case, Settled here), a row is `NOT UPHELD`, or this is `--review`. The ask scopes what a run STARTS, never what it finishes
(`references/invariants.md` § When they are computed). Where the named command is `/workforce sweep`,
`INV-SWEPT` is the number that makes the difference visible instead of readable.

**AND TWO SHAPES OF HAND-BACK ARE FORBIDDEN OUTRIGHT, because they are the same act wearing an excuse.**

- **A settings block for the user to paste.** *"Add to `.claude/settings.local.json` under `hooks`: …"*
  is a hand-back, not a remedy — the producer exists (`wf-settings-apply`), so the only legitimate
  artifact is the single runnable command `! wf-settings-apply …`, never a fragment of JSON the user
  places by hand. **IF the report is about to print settings text for the user to edit into a file →
  STOP and replace it with the `wf-settings-apply` command that performs the write.**
- **Multi-step homework.** *"Wire the hook, then run `/workforce verify`, then a later `/workforce
  audit` can execute the relocation"* chains three gestures across sessions for work this run owed. **A
  run finishes its own dependent work.** Wiring a hook is `! wf-settings-apply --wire-hook <name>` at
  Step 0.05; the relocation it unblocks is ordinary file work this run then does (`claude-md.md`
  § Evacuation). The only thing that may remain for the human is the HELD rows' `!` commands, one
  per distinct refused write (`references/audit-setup.md` § Step 0.05, item 2), each **surfaced at
  the step that first met it**, never deferred to the close, and a Step 6-F kind held on a refusal
  no tool may clear, printed with its file and its exact row or parse error (Settled here).

*Added 2026-08-08. A run on `apps-odyssey-alive` closed with a section titled "The one thing you need to
do" that pasted a `hooks` block, named `/workforce verify` and "a later `/workforce audit`", and
deferred the CLAUDE.md evacuation behind all three — every gesture a hand-back the gates above already
forbid in prose, reassembled because none of them named the paste-block or the homework-chain by shape.
The user's words on it: the deferral is "a 'deferred' action which I explicitly told you to optimize and
find solutions for automatically without user input."*

*Added 2026-08-07. The section rule was written against a heading, and the next run wrote a paragraph.*

*The user's own words on being handed that report: **"'Two things I did not do' is a 'deferred' action
which I explicitly told you to optimize and find solutions for automatically without user input."** The
rule they are invoking is already in this distribution — a gate may refuse an ACT, it may never defer a
RUN — and it had been applied to the queue and never to the report that closes over it.*

**Then the provenance header** (`verify.md` § Provenance header — specified there, not restated
here). A closing report that starts with findings makes the reader supply the host context, and they
cannot: whether the platform facts are stale, which scope is active, and whether the canary ran change
what every line below them means.

Then the org, the fan-out budget, and the canary result **by state, with its consequence**:

| Canary | Line to print |
|---|---|
| `PASS` | `tier ceiling: verified this run (canary PASS)` — **and RECORD `platform-local.md`** via `wf-apply … --record-canary --execute` (the PASS-on-record step below) |
| `PASS (on record)` | `tier ceiling: verified — platform-local.md matches the running harness` |
| `UNAVAILABLE` | `tier ceiling: UNVERIFIED this run — <the cause INV-CANARY names>. /workforce verify re-runs the canary.` |

A run that verified the host and a run that verified nothing must never print the same line.

**Then the Strategic Objective, when Step 1c drafted it this run:** the draft whole, under
`Strategic Objective — drafted this run`, and the one line that overturns it. Never a question.

**On `PASS`, the measurement is RECORDED by the producer, not composed by hand.** Step 4b's
`--run-canary --execute` already made this call with the values it measured; the producer it calls, for
a PASS measured some other way, is:

```bash
wf-apply --root <absolute path to project> --record-canary \
  --tier-limit <C1's measured depth> \
  --c1 'PASS: <C1 evidence verbatim>' --c2 'PASS: <C2 evidence verbatim>' \
  --by '<command>, run <run-id>' --execute
```

and paste its `verified on disk:` line into the report. **`--root` takes an explicit absolute path —
never `--root "${CLAUDE_PROJECT_DIR}"`**: that variable is unset in the Bash tool, so the script exits
2 with a named error rather than retargeting its own CWD, and a step shipping the variable form fails
every time. Under `--review`, run the same command **without** `--execute` — it prints the exact bytes
and writes nothing. Hand-composing `platform-local.md` is what left it unwritten on every run before
the producer existed.

*Added 2026-08-03. The `PASS (on record)` row above requires that file, and **nothing in this project
ever wrote it** — `verify` prints the row and says explicitly that it reports the fix rather than
applying it, and `amend` clears the marks once the file exists. So a canary could pass on every run
forever and the next run would still have to re-measure, because the only durable record of the
measurement was a paragraph in a report. A fact measured and not written down is a fact this project
does not have.*

**And a printed promise is not a queued one — write the rows.** Every follow-up this run owes goes into
`${CLAUDE_PROJECT_DIR}/.claude/workforce/deferred.md` (`references/deferred.md` owns the format) in the
same step that prints it.

**BLOCKING — a row is queued only for work this run genuinely could not do.** Before writing any row,
answer: *what discharges it?* If the answer names **this same command in a later session**, it is not a
deferral — it is a run that stopped, and the work belongs in the run
(`conversion-taxonomy.md` § What succession does not do). **It is also not a deferral if the answer names
this run's own newly hired employees** — their handbooks are on disk, and fact 3 delays dispatch by name
rather than the work.

**By the time this step runs, Step 6b has already classified every row and drained what it could**, so
the rows printed here are the residue: the survivors `procedures/discharge.md` § Classification
lists. That section owns the list, and it is not restated here.
**Print `INV-CLOSE`** with the rest of the invariant block; a queue with no classification line is
indistinguishable from a queue nobody classified.

### The another-repository rows LEAVE — `wf-upstream`, run in the same step that writes them

**Every row whose fix lies in this distribution is filed where a workforce maintainer's own session will
read it.** Run it immediately after `deferred.md` is written, and print its `INV-UPSTREAM` line
(`references/invariants.md` row 45):

```
"$WF/bin/wf-upstream" --root "${CLAUDE_PROJECT_DIR:-$PWD}"            # report
"$WF/bin/wf-upstream" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute  # file them
```

One file per row under `<config-root>/workforce/upstream/<project>--<row>.md`, holding the row verbatim
with its evidence, this project's root, this run id and the installed version. Idempotent by project and
row id: the next audit of the same project rewrites the same file rather than filing a second copy. A row
a maintainer has marked resolved stays resolved, unless this run re-files it measured on a NEWER release
than the one that claimed the fix: then it is reopened and the output says `reopened`, because that is
the claimed fix failing here.
What counts as measured is the `references/deferred.md` paragraph "A ROW THE MAINTAINER RESOLVED
REOPENS ONLY ON A NEW MEASUREMENT": a row carried forward unchanged does not reopen.

**It does not close the downstream row, and must not.** `references/deferred.md` is explicit that the row
is closed by the downstream run that RE-RUNS its own reproduction and watches it pass — never by an
upstream report asserting the fix shipped. So this step writes the row in BOTH places: the queue keeps
it until the reproduction passes here, and the inbox is what makes somebody upstream aware it exists.

**Where no maintainer reads the inbox, the row also reaches the user.** The inbox is read by
`/workforce dev`, which only a maintainer runs. When the project root is not the workforce source
checkout (`SKILL.md` § Dev Path Discipline's test) and the machine carries no
`<config-root>/workforce/.maintainer` — written only by the maintainer's own `bin/sync --personal`, never
by an installer — `--execute` also prints an `UPSTREAM-ISSUES` block: one ready-to-file issue per row for
`odysseyalive/claude-workforce` — a title, a body holding the row verbatim with its evidence, the project
slug, the run id and the installed version — and the one `gh issue create` command that files it, or the
prefilled new-issue URL when `gh` is not on PATH. A row is drafted once: again only when its text has
changed since its inbox file was written, and otherwise it prints `already drafted: <id>`.
**Quote that block in the closing report, beside `INV-UPSTREAM`, unchanged.**
Never run the command, and never open the URL: filing is an outward act in the user's name, and the body
quotes their project's row. Neither the issue nor the inbox file discharges the row — it stays in
`deferred.md` until its reproduction passes here, whichever path it left by.

*Added 2026-09-25. The carve-out that lets an other-repository row survive also names its own gap —
"the closing mechanism was a person noticing the paragraph and opening a session by hand", which
`deferred.md` calls **a rule with a reader and no producer**. MEASURED on `university` the same day:
seven surviving rows, every one a workforce defect, THREE of them carried through three or more audits.
Row 7 — no shipped script writes the `WF-HOUSE-RULES` region — was re-verified and re-filed on
2026-08-20, 2026-09-14 and 2026-09-25, and the third run wrote the region by hand rather than file it a
fourth time. Nothing on the workforce side had ever read any of it.*

**The two canary rows are conditional on Step 6a, and on a passing re-attempt there are none:**

| Row | Queued when | Discharged by |
|---|---|---|
| tier ceiling unverified — re-run the canary | **only if Step 6a's reading also returned `UNAVAILABLE`** | `/workforce verify` once the cause `INV-CANARY` names has changed (`claude` installed or signed in, the harness upgraded past a rejected flag) |
| every handbook carries `Tier ceiling: unverified this run` | same condition — 6a restamps them itself on `PASS` | `/workforce amend` |

**Print the attempt count beside them.** Rows after one attempt are a run that gave up; rows after
three readings are a host that cannot run the instrument, which is a real finding about the host.
*A third row — the `wf-canary-*` fixtures left in the user's `.claude/agents/` — was dropped 2026-09-15:
the canary writes no agent file, so there is nothing to sweep.*

*Rewritten 2026-08-04. These three were queued unconditionally, and the note that stood here read:
"Found 2026-08-03 by being asked whether one audit run does all of this in one session." **The question
was the right one and the answer was the wrong shape** — it improved the bookkeeping of work being
postponed instead of attempting the measurement a second time. All three rows in `odyssey-alive`'s
`deferred.md` were this, and every one of them would have been discharged by Step 6a.*

*Measured 2026-08-03, first real audit. The canary returned `UNAVAILABLE`, the closing report printed
the line above correctly — and **no `deferred.md` was written at all**, so the only record of the
follow-up was a sentence in a chart the user would have to re-read. Four `wf-*` fixtures were left in
their agent roster with nothing tracking their removal, which is precisely what `staging.md` refuses to
do to somebody else's project. `deferred.md` exists because "a backlog reported only by the command that
created a row is invisible to a user who runs a different one" — and this run reported one and created
no row.*

**Under `--review`: print the rows that would be queued, write no `deferred.md`.** A review run owes
nothing forward — it changed nothing that needs following up.

**A degraded run owes more rows than a clean one, not fewer.** Anything this run could not finish —
a skipped conversion, an unprobed handbook, a reported permission conflict — is a row here or it is
lost.

**Print the spawn ledger, and print it even when it disagrees with itself:**

```
EDGES      7 spawns this run · 7 edge files recorded · 14 telemetry rows · 0 unrecorded
```

**The third number is the whole point.** Every spawn writes
`.claude/workforce/work/<run-id>/<caller>-to-<callee>.spawn` immediately before the `Agent` call, stamped as rung 1a states (dispatch rung 1;
`staging.md` § Phase B for probes), and `review` diffs those edges against the chart to find a
dispatch the org chart never authorized. **An unrecorded spawn is invisible to that check forever** —
it cannot be reconstructed after the run.

**The same act writes the telemetry row, and on an audit it is ALWAYS ON.** Every spawn appends a
`spawn` row and every return appends a `return` row to
`.claude/workforce/telemetry/<run-id>.jsonl`, or under `--review` to the scratchpad run directory
(`modes.md` § `--review` governs where that run's records go), in the schema `procedures/org.md`
§ The receptionist's `log` mode defines — one format, because `dev diagnose` reads them all through
one set of lenses. `telemetry rows` above is therefore normally **twice** the spawn count, and a
count below that names which returns never arrived, which is itself the finding.

**Why always-on here when `/org log` is opt-in.** Ordinary dispatch is frequent and the flag keeps it
cheap. An audit is rare, deliberate, and the most complex multi-agent run this skill performs — it
already writes a durable `report.md` per run, so one more file per run is proportionate, and asking a
maintainer to remember a flag on the one run most worth instrumenting gets it remembered exactly
never. **This is the run whose telemetry is worth the most and the run least likely to be repeated for
diagnosis.**

**And it records what `report.md` structurally cannot.** The report says what the run concluded; the
telemetry says how it got there — `dur_ms`, `tool_uses`, `checks_declared` against `checks_run`, and
the `operator` rows for an interrupt or a turn-limit resume. A sub-agent that exhausted its turns and
was resumed returns work that looks **identical** to work done in one pass, so a partial result reads
as a complete one and the report faithfully records the wrong thing. Measured 2026-09-03 on this
project: a records agent hit its 40-turn limit mid-run, was resumed, and finished correctly — and no
artifact anywhere shows that it happened.

*Measured 2026-08-03, first real audit: at least five spawns, **zero edge files**. The rule had been
stated in the Chain-of-Command Gate since the beginning and nothing wrote one, so the org chart's only
mechanical backstop had never once run. Recording is now part of the dispatch act rather than a
separate obligation, and this line is what shows whether that held.*

**Then propose the `CLAUDE.md` lines this run made false** — the `STALE` class, per `verify.md` § The
user's own files. Quote each line, name the COMMITTED journal row that invalidated it, and print the
replacement text. Never edit the file.

An audit that demotes a skill and leaves the project's own documentation pointing at it has moved the
work and left the map — and that map is injected into every employee it just hired. Under `--review`,
where nothing was committed, the same lines are reported as what *would* go stale: part of the plan, not
a finding about the tree as it stands.

Then — **always** —

> The employees this audit hired are registered but **not immediately dispatchable**. They register
> later in this session, or immediately after a restart — restart Claude Code if you want them now.

Without that line the audit ends by reporting a company nobody can talk to. **Do not write "restart
required"** — it is false (`platform.md` fact 3), and this line is where the retracted version kept
coming back.
