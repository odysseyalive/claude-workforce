# audit — survey the project and build its company

**The main entry point.** Surveys the project, decides what becomes an employee, builds the org, and
executes its own recommendations.

```
/workforce audit            full run — running the command IS the consent
/workforce audit --review   full scan and plan, ZERO writes
/workforce audit --quick    frontmatter, chart drift, and budget only
```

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
subagents a step names. *Measured 2026-11-29 on odyssey-alive: a run that followed an earlier
audit's precedent and handed Steps 1–7 to a Lead ran them in three fresh Lead contexts. Those
re-read 576 KB of procedure and chart between them and peaked at 708K tokens, while the main session
waited on one agent at a time for 165 of 236 minutes.*

---

## Steps 0 through 0.9 — the setup gates

**Specified in `references/audit-setup.md`, not here.** Backup (automatic), companion skills (automatic),
consent and the backup (questions 1 and 2), the
**settings preflight (Step 0.05)** — which runs right after the backup and before every writing gate,
discovering the `deny`/`ask` rules, the auto-mode self-modification classifier exposure, and the missing
grants that would refuse the run's own writes, and handing the human the single `! wf-settings-apply …`
command that clears each so the block is gone before Step 6 could hit it — the model and effort budgets
(questions 3–6), VCS preflight, the canary readiness check (Step 0.6, which writes nothing), and the
**ownership and collision preflight (Step 0.7)** — which reads the `succession:` marker and censuses
name collisions — the **settings review (Step 0.8)**, which resolves the permissions file, adds only
what the designed org is missing, removes nothing the user wrote, and **runs
`wf-permissions --root <project> --apply`** to repair inert path grants it owns, and the
**spawn capability preflight (Step 0.9)**, which measures whether this host will spawn at all by
attempting one throwaway spawn.

**Step 0.8's repair is a script invocation, not a review instruction, and it is listed HERE for the
reason the paragraph below states.** `Edit(path)` covers every file-editing tool; `Write(path)` is not
matched by file permission checks at all, so it sits in `permissions.allow` reading as a grant and
granting nothing — MEASURED 2026-08-04 from the harness's own startup warning, on a tree this project
had just written. Nothing shipped wrote permissions before then, so the JSON was hand-composed on every
run. **Doctrine could not fix it**: rules concatenate, so writing a correct grant never retracts a dead
one, and the warning recurs on every session start until something removes the line. Its outcome is
`INV-PERMS` — `dead · repaired · left · suspect` — reported last with the other permission findings.

**Step 0.9 is the producer for a measurement two later steps consume.** Step 2's design panel and every
Phase B cold probe are spawns from this session (Step 4b's tier canary is not: it runs in headless child
sessions, `staging.md` § Phase C); until 2026-08-04 each of them read an
outcome that no gate produced, and a run that inferred `UNAVAILABLE` from its own ambient instructions
degraded everything downstream without ever attempting one. Its outcome is `INV-SPAWN`.

**Step 0.8 writes early and reports last, and the split is deliberate.** The grants have to be in place
before anything dispatches or runs a mechanical check, so the write belongs in Step 0; the findings are
the final section of the closing report, per the user directive at `audit-setup.md` § Permissions. It is
never a question — the question budget is a ceiling (`audit-setup.md` § The question budget).

**Step 0.7 was absent from this list while Steps 3 and 3a consumed its output.** A run following this
file literally never executed it, so the succession branch had no input and the disposition arithmetic
had no annotation table to separate out. Any gate added to `audit-setup.md` must be added here too; the
entry point is the only thing that sequences them.

Run them in order and carry their outcomes forward, because three of them change what the rest of this
file may do: the backup state gates conversion's destructive step, the budget answers are what Step 6's
receipt asserts against, and Step 0.6's record check decides whether Step 4b spawns at all.

**Nothing below writes anything until those gates have run.**

## Handing a unit to a Lead — the order carries its slice of this file

**A Lead handed a unit of this audit (the opening of this file says which) reads the steps that unit
falls under and nothing else of this file or of `audit-setup.md`.** This file is over 200 KB, and a Lead that reads all of it before acting spends
that on every dispatch. The order names each step by its heading and gives the line range, computed
from this file when the order is written. The range is never pasted as a summary and never kept
anywhere, because a stored copy drifts the moment the file changes. This prints one heading's range,
from the heading down to the line before the next heading at its level or above, with fenced code
skipped:

```bash
awk -v h='## Step 5c ' '/^[ \t]*```/{f=!f; next} f{next}
  !s && index($0, h) == 1 {s = NR; match($0, /^#+/); l = RLENGTH; next}
  s && /^#+ / {match($0, /^#+/); if (RLENGTH <= l) {e = NR - 1; exit}}
  END {if (s) print s "-" (e ? e : NR); else exit 1}' "$WF/references/procedures/audit.md"
```

End the heading text with a space, so that `## Step 5 ` does not match `## Step 5c`. Exit 1 means no
heading matched, and the order is not sent until it does. The order carries these lines on top of the
REQUEST block and the fields the Lead's handbook requires:

> Run audit <the unit>, under <step names>, for run `<run-id>`, root `<root>`. Read `<absolute path to audit.md>` lines
> <range> and no other part of that file. The setup gates already ran; their outcome lines are quoted
> below, so do not read `audit-setup.md`. Where your lines cite another section of a file by name,
> read only that section, found with the same command. Write your work to
> `<run-dir>/<your name>/OUTPUT.md`; never `report.md`, which the orchestrating session writes at
> Step 7. A question these lines settle is not one for the user: apply the answer they give.

**A question a Lead hands back is answered from this file before it reaches the user.** Before the
main session asks the user anything a Lead's report raises, it finds the step that settles it. A
default this procedure states, such as Step 5c's research on a seed, stale or absent dossier, is
applied and the unit re-dispatched, never asked. The question budget is a ceiling (`audit-setup.md`
§ The question budget). Only a question no step settles reaches the user, and it goes as a
`DECIDED` row in Step 6b's one consolidated prompt (`procedures/discharge.md` § Classification).

---

## Step 1 — Survey the project

### `dev` mode — what it includes, and what it never does

**`SKILL.md` § Self-Exclusion Rule declares `dev` the only escape, and until 2026-08-05 no procedure
implemented it.** This file mentioned neither `dev` nor self-exclusion; `intent-router.md` only said
never to synthesize the token. So `/workforce dev audit` — the documented way to point this tool at its
own repository — **had no defined behaviour**, and running it meant inventing a procedure step, which
Core Principle 5 forbids. The consumer-named/producer-assumed shape, in the escape hatch of the command
that exists to find it.

**The scope of the escape is derived from the reason for the rule, not widened past it.** Self-exclusion
exists because *"converting the dispatcher into an agent creates a dispatch loop"* — and typing `dev`
does not stop that from being true. So:

| | |
|---|---|
| **`dev` RETAINS `workforce` and `org`** | in the survey, the disposition table, the conform pass, and every count the report prints. **`wf-census` is a raw counter and always sees them** — it has no `dev` flag and needs none; what `dev` changes is whether the procedure filters them back out afterwards. Stating it the other way round would credit the census with a behaviour it does not have |
| **`dev` NEVER converts them** | `workforce` and `org` are dispositioned **RETAIN, reason: dispatcher — conversion creates a dispatch loop (`SKILL.md` § Self-Exclusion Rule)**. This is a refusal of an ACT, cited, and the run continues |
| **`dev` NEVER hires from them, retires them, reduces them, or marks them for the sweep** | T7b/T7c skip them for the same reason, and the Execution Summary says so per skill rather than omitting the rows |
| **`dev` is user-typed only** | already blocking in `SKILL.md` and `intent-router.md`; nothing here relaxes it |

**IF a run cannot state which of these applied, it is not in `dev` mode** — the mode is reported in the
opening banner with the two names it added, never inferred from the presence of a token.

### A declared test corpus is excluded, and the exclusion is counted

**A repository's own test fixtures are not project content.** MEASURED 2026-08-05 on this project:
both reported "unpaired markers (sweep hazards)" were corpora **built to be malformed** so the census
could detect malformation, and **half** the files carrying sacred blocks were fixture data. Extracting
a fixture's sacred block as though it were the user's words, or freezing a deliberately-broken fixture
as a sweep hazard, is the census reporting on itself.

`wf-census` reads **`.censusignore`** at the project root — one glob per line, `#` comments. It is
**declared, never inferred**: there is no `fixtures/` default and no guess from directory names, and a
project that declares nothing has everything surveyed, which stays the normal case (Core Principle 5).

**The dangerous direction is under-reporting**, so the census prints `excluded N file(s) by M declared
pattern(s)`, lists every pattern, and **names any pattern that matched nothing** — a dead pattern looks
like coverage and provides none. IF a run reports a count without the exclusion line beside it, the
count is unqualified and the report says so.

**Run the census FIRST, and take every count in this run from it.**

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-census" --root "${CLAUDE_PROJECT_DIR:-$PWD}"
```

It is read-only and costs a second. **No count this run reports — skills, agents, hooks, markers,
immutable blocks — is arrived at any other way**, including the opening banner. Where the census does
not produce a number, the run does not state one.

*The first real audit opened with "46 skills present" against an actual 45, hand-counted here five
minutes before Step 1b ran the census that exists to prevent exactly that. The number was not wrong
because anyone was careless — it was wrong because nothing produced it, and `conversion-taxonomy.md`
already ships the rule: "No count in this project is hand-derived." Step 1b still runs; this is the
same tool called earlier so the survey has real numbers to survey with.*

**Survey the project, not just its skills.** The org is derived from the work the project involves;
existing skills are additional evidence, never the only evidence (`references/org-design.md`).

Gather, in order: `CLAUDE.md` · repository shape (directories, package manifests, config, test layout)
· build and test tooling · git history where present · README and docs · then
`.claude/skills/*/SKILL.md`, `.claude/agents/**/*.md`, any existing chart and personnel ledger
· then the rules kept in Claude memory for this project, read-only: `wf-memory --scan --root
"${CLAUDE_PROJECT_DIR:-$PWD}"` (every account on the machine; a parent folder's memory is listed
apart and not counted, and `$HOME`'s is not read). A rule the user set is evidence of how the
project works; Step 6-K applies the uncarried ones.

Per skill, where skills exist: workflow length, actors implied, inbound cross-references, immutable
blocks, declared modes, existing agents.

**Measure runaway-context proneness in the same pass** (`conversion-taxonomy.md` § Runaway context).
Statically: a handbook instructing a long unbroken loop, a monolithic many-tool-call skill, an org
shape funnelling into one long-lived thread. Empirically, where the project carries transcript history,
by the Fact 21 method — peak context and tool-call count per run (`platform.md` Fact 21). This is the
survey input for the decomposition judgment the org design (Step 2) and the conversions (Step 3) each
make, and it is subject to the same gate: a run that decomposes on length alone, or that shards a
coherent long task, has skipped the judgment `conversion-taxonomy.md` § THE JUDGMENT GATE states.

**Report what was absent as well as what was found.** No tests, no git, no `CLAUDE.md` means evidence
is thin and the roster must be correspondingly small. An org proposed from guesswork is worse than a
small one proposed from facts.

**Report CLAUDE.md size against a budget — and name what to cut.** It is injected into every subagent
with no opt-out, so its length is multiplied by fan-out: the highest-leverage cost lever in the system.

**Measure it; never estimate it.** Both numbers come from scripts, and a survey that states either from
a hand count is stating a number nothing produced:

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-context"   --root "${CLAUDE_PROJECT_DIR:-$PWD}"   # IDENTITY bytes per spawn
"$WF/bin/wf-claude-md" --root "${CLAUDE_PROJECT_DIR:-$PWD}"   # DUPLICATED / DERIVABLE / USER
```

`wf-context` is what makes the cost legible rather than abstract — it reports IDENTITY against routing
and reference, so "89% of what an employee receives before its task" is a measurement rather than a
worry. It existed and was wired only into `budget`, so no audit ever printed it.

A line count is a number; a number is not actionable. `/doctor` ships this check in the form worth
copying — it "proposes trimming checked-in `CLAUDE.md` files by cutting content Claude could derive from
the codebase." **Report the derivable content specifically**: directory listings, dependency names,
framework identification, file inventories, restated build commands that `package.json` already holds.
Quote the lines and total what removing them would save per spawn. Never edit it — it is the user's
file, and this is a proposal.

This is the `DERIVABLE` class only, and it is everything survey time can honestly see. The `STALE`
class — lines this run is about to make false — cannot exist yet and belongs to Step 7
(`verify.md` § The user's own files).

### Work that needs nothing a later step produces is dispatched here

**Work that reads only what exists before Step 1 is dispatched as soon as the survey has listed
it, and runs beside Steps 1a through 5.** The main session dispatches each item as a plain subagent
that writes only its own file, each with its `.spawn` edge (`procedures/org.md` rung 1a), in waves under the concurrent cap (`platform.md` fact 8), which every
other wave in flight shares:

- **On a re-audit, the Step 5c research.** It needs each existing employee's role slug and that
  role's dossier at `.claude/workforce/recruiting/<role-slug>.md`, and both exist before the run.
  Dispatch one pass per role slug whose dossier is seed, stale or absent (`recruiter.md` § Cache and
  freshness), under Step 5c's rules. A role that Step 2 adds or renames is researched when Step 2
  settles it.
- **The re-measurement of each `deferred.md` row carried in from an earlier run whose reproduction
  reads only the installed release and a scratch copy it makes itself** (§ Step 6b).

The step that consumes a result reads it when the run gets there, and waits there for one still out.

## Step 1a — Mode fork

| Condition | Mode |
|---|---|
| **no project evidence at all** — no `CLAUDE.md`, no source, no build/test tooling | **CHARTER-FIRST** |
| project evidence exists, no skills | **GREENFIELD** |
| skills exist | **BROWNFIELD** = greenfield **plus** conversion |

### CHARTER-FIRST — a brand-new project

A new directory, Claude Code opened, `audit` run. There is nothing to read.

**Do not design an org from nothing, and do not report "nothing to do".** That is the same failure as
reporting "nothing to convert" — one level deeper. An empty project is not a project without work; it
is a project whose work has not been written down yet.

**An empty project needs its charter before it needs a company.** So:

1. **Say what was found and what was not.** "No `CLAUDE.md`, no source, no build tooling — this looks
   like a brand-new project."
2. **Ask the charter question, inline, as the one extra setup question a bare project earns**
   (`audit-setup.md` § The question budget). A bare directory has no evidence to read, so what the project
   is going to be comes from the user; write the answer to `.claude/workforce/charter.md`, which is
   what everything downstream reads. *Corrected 2026-09-10: this step said "Run `charter`
   (`charter.md` § Brand-new project)". **There is no `charter` command and no
   `charter.md` procedure** — so the first-time path, on the emptiest possible project,
   opened by telling the reader to run something that has never shipped. The ARTIFACT is real and
   unchanged; only its imaginary producer is gone.*
3. **Write nothing to `CLAUDE.md`.** The charter from step 2 is where those answers live, and
   everything downstream reads *it*. *Amended 2026-08-05 by user directive: this step read "Write
   `CLAUDE.md` if absent — the project needs one regardless", which would have this run creating the
   file the same run evacuates and deletes, and re-creating it on every subsequent audit of an
   already-evacuated project.* *Further corrected 2026-09-10: this used to close by saying the standing
   cold-reader request "lives in the `wf-standing-request` hook, which re-injects it every turn".
   That hook was removed in 1.30.2 on the user's marks, so the sentence named a live carrier for a
   thing nothing carries. Nothing is written to `CLAUDE.md` either way, which is what this step is
   actually about.*
4. **Design the org from the charter.** A stated intent *is* evidence: "a Next.js marketing site with a
   blog" implies engineering and content before a single file exists.
5. **Hire the minimum, with provisional verification** where the real check does not exist yet
   (`org-design.md` § Provisional verification). Never a fabricated check, never a silent pass.
6. Then Steps 4, 5 (authoring only — ratification already happened at step 2 above), 6, 7 as normal.
   Step 3 is skipped; there are no skills.

**A backup on an empty project may legitimately fail** — with no `CLAUDE.md` and no `.claude/` there is
nothing to archive, and `zip` reports "Nothing to do". Treat that as **absent, not broken**: report it
as `no-content`, and proceed. Charter-first only *creates* files; it replaces nothing, so there is
nothing a backup would protect. This is distinct from a backup that failed while content existed —
see `references/audit-setup.md` § Step 0.2.

**Brownfield is never conversion alone.** A project with three skills and twelve directories of code
has far more work than three skills describe; designing the company from the skills alone staffs a
fraction of the project.

**GREENFIELD NEVER REPORTS "NOTHING TO CONVERT" AND STOPS.** That is the failure claude-enforcer names
by name. A fresh project is the audience that needs the most help, not the least. Greenfield proceeds
through Steps 2, 4, 5, 6, 7 — skipping only Step 3, which has nothing to classify.

**The budget questions fire in every mode, greenfield included.** claude-enforcer's
`INC-2026-06-07-bootstrap-onboarding-skip` records exactly this being skipped on fresh projects — the
audience that most needed it — because a blanket "skip the per-skill steps" swallowed the setup
with them. A fresh project is where the budgets matter *most*: nothing is configured yet.
**No mode exempts consent, the backup, or the model and effort budgets.**

## Step 1b — Registry census: agents and hooks (before anything is staged)

**Run the census; do not perform it by hand.**

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-census" \
  --root "${CLAUDE_PROJECT_DIR:-$PWD}" \
  --manifest "${CLAUDE_PROJECT_DIR}/.claude/workforce/.agents-symlink-manifest.txt" \
  --json     "${CLAUDE_PROJECT_DIR}/.claude/workforce/census.json"
```

Exit `0` is a clean census. Exit `2` is **blocking**: an unresolved name collision or a path it could
not read, and precondition 1(b) of the Atomic-or-Absent gate is not satisfied. **Under `--review`, pass
neither `--manifest` nor `--json`** — the run prints the census and writes nothing, which is the whole
of that mode's contract. This step and Step 3b were the two that used to contradict it.

**Then run the optimization passes** (`references/passes.md`). They read; none of them writes, in any
mode, so this is the same call under `--review` and under a live run:

```bash
"$WF/bin/wf-remainder" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --dead-scripts
```

Report the counted line **always, including the zeroes** — a detector that prints nothing on a clean
tree is indistinguishable from one that did not run:

```
dead scripts   2 unresolved · 1 misrouted · 1 not found in this tree
```

**`MISROUTED` and `UNRESOLVED` are different findings and are never merged.** A misrouted token names a
file that exists somewhere else in the tree: the file is real and the path is wrong, and it is a
finding. An unresolved one resolves nowhere, which on a real tree has meant *a correct reference to a
file in another repository* as often as a defect — measured 1 of 2 on the first run. **Neither is
repaired here.** `passes.md` § What a pass may do sets the verdict at `REPORT`, and a pass that rewrote
a correct sentence is not recoverable by re-running it.

A finding is carried into the closing report and, if it needs work this run cannot do, into
`deferred.md` with the rule that refused it. It never becomes an edit to a `SKILL.md` in this step.

**Then run the CLAUDE.md evacuation ledger** (`references/claude-md.md` § Evacuation). The user
directive is that `CLAUDE.md` is emptied into components and **deleted** — so this reports what is
still holding it open:

```bash
"$WF/bin/wf-claude-md" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --evacuate
```

Every `UNPLACED` line is direction that has reached no handbook, skill, script, hook, or the org
process, and **relocating it is work this run does** — Step 2 designs the org, Step 3 converts, and a
line naming employee behavior belongs in that employee's handbook. Exit `1` means the file may not be
deleted yet; that is a statement about the relocation, not about the file.

**Which destination a line belongs to is JUDGMENT and is decided here**, per the table in
`claude-md.md` § Evacuation. Whether it arrived is mechanical and is what the ledger computes.

**Then APPLY what can be applied. A detector that only reports is a flag, and a flag is not a fix** —
`passes.md` § Directives is a user directive on exactly this:

```bash
"$WF/bin/wf-apply" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute     # display without --execute
```

**Under `--review`, omit `--execute`** — it prints the exact edit by path and changes nothing, which is
that mode's whole contract.

Every `AUTO` pass applies here; every `REPORT` pass prints its findings **with the measured precision
that made it REPORT**. A pass declining to auto-apply owes the reader that number, and a `REPORT`
verdict with no measurement behind it is an unfinished pass, not a cautious one.

**A refusal is reported by name with the rule that refused it** — `PASS-DEAD-HOOK` refuses a dead hook
belonging to a skill under declared succession, because workforce **owes** that capability and removing
the registration would close the finding by breaching the conversion floor while the report reads clean.

Reversal artifacts are written **before** the edit, never after, so a crash between the two leaves a
restorable record rather than a silent deletion.

**Then ratchet the findings against the previous run:**

```bash
"$WF/bin/wf-ratchet" --root "${CLAUDE_PROJECT_DIR:-$PWD}"
```

Exit `1` is a **REGRESSION** — a finding that is new to the baseline whose pass already existed when
the baseline was captured. That is the one failing case, and it is repaired in this run or the reason
is recorded; it is never carried silently.

**A count is not the ratchet, and this is why.** `IMPROVED` and `CARRIED` are allowed. `INHERITED` — a
finding whose pass **did not exist** when the baseline was captured — is **not a regression**, because a
newly added pass flags artifacts that were already there. Keying on findings rather than totals is what
makes that distinguishable: two integers cannot tell *"fixed one, introduced one"* from *"nothing
changed"*, and on a real project `lint-baseline.txt` reads `errors=31 / warnings=60`, which is
compatible with both.

**Under `--review`, run it without `--capture`** — the comparison prints and nothing is written. A live
run writes `.claude/workforce/pass-baseline.md` with `--capture` **after** the findings have been acted
on, never before: capturing first records the defects as acceptable and the ratchet then protects them.

```bash
"$WF/bin/wf-ratchet" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --capture   # live runs only
```

**First run on a project has no baseline**, and it says so rather than reporting zero regressions. That
distinction is the whole difference between *"nothing got worse"* and *"nothing was compared"*.

**Why a script and not these paragraphs.** The counts below are `find`, `readlink`, `json.load`, and a
group-by. This project's own ledger count has been wrong three times — 24-vs-20, 27-vs-23, and an
"index claims 0" a wrong root manufactured — and **every time the hand count was the thing that was
wrong, not the target.** `conversion-taxonomy.md` already ships the rule: *"No count in this project is
hand-derived."* Until 2026-08-03 that sentence named a tool the manifest did not ship, and this step
hand-derived them anyway.

**The paragraphs below remain, and they are not redundant.** They state what the census *means* and
what a run does about each finding — the relation `invariants.md` has with its own checks. The script
decides; the text says what the decision is for. Neither is deleted for the other.

**Census BOTH agent locations, not just this project's.** Agents resolve from `.claude/agents/` *and*
`~/.claude/agents/`, identity comes solely from `name:`, and a collision resolves silently by
filesystem read order (`platform.md` fact 5). A project-scope employee shadowed by a same-named
personal agent is dispatched to and does the wrong job, with nothing reported.

**Then census the UNREGISTERED surface too — `AGENT.md` files under `.claude/skills/**`.** Those two
directories are where agents *resolve*; they are not where the names *live*. A skill-driven project keeps
its personas beside the skills that own them and registers a handful by symlink, so the resolving
directories can hold three entries while the real name surface holds dozens — and some of those names are
already duplicated across skills before this run touches anything. Since subfolders do not namespace
(fact 5), the duplicates are latent: harmless while unregistered, silently wrong the moment an ADOPT pass
registers either one.

So the manifest records all three populations, and **a name occupied anywhere in the union is occupied.**
Never register into one; rename per the collision rule below. A pre-existing duplicate is **reported with
every path and left alone** — it is the user's, it predates the audit, and repairing it is a behavior
change nobody asked for.

This is the class of finding `/doctor` covers for its own config — it warns when an MCP server is
"defined in multiple config scopes with different endpoints", when an entry is "overridden by a
higher-precedence scope", and on permission rules that are unreachable because something above them
already matched. **A definition that can never win is not a definition; it is a defect that looks like
configuration.** Report every cross-scope name collision with both paths and which one wins.

**`Write` to a symlinked path writes through to the target.** Registering an employee whose name
collides with a symlinked registration would silently overwrite a file inside a skill directory. So:
never write through a symlink; collisions resolve by renaming (`<dept>-<role>`); an unresolvable
collision **aborts the run**; dangling links and unregistered agent files are **reported, never
repaired** — registering an agent makes it model-invocable, a behavior change nobody asked for.

**Census the wired hooks in the same pass, from both settings scopes** (`scopes.md`). Per `hooks` entry:
the event, the matcher, the raw `command`, the path it resolves to, and whether that path lands **inside
a skill directory**. Step 3 joins its dispositions against that mapping.

A hook is wired to a path, never to a skill, so a skill's removal does not unwire its hooks — it turns
them into **dead wiring**: registered, pointing at nothing, non-blocking, and silently enforcing nothing
(`discovery.md` § Dead wiring). That is claude-enforcer's `protect-directives` defect inverted: there the
hook read a sidecar no procedure wrote (`enforcement.md` § Nothing ships dormant), here the registration outlives its
script. Both report clean while doing nothing.

**Criticality decides how loudly.** A hook whose silent absence is a correctness or safety failure —
one that blocks destruction of billable or irreplaceable data — is **load-bearing**, and a load-bearing
dead-wiring finding outranks every optimization finding in the report. Advisory dead wiring is ordinary
cleanup. The distinction is what makes the finding actionable instead of a broken-path list.

**Repair what is broken; record what you did.** The census reports; the passes it feeds
(`references/passes.md`) apply. A hook workforce did not write is still `audit`'s to fix during an
audit — **the backup is the authorization**, and no transaction begins without a verified one
(Atomic-or-Absent gate, precondition (a)).

*Amended 2026-08-05 by user directive (`SKILL.md` § Directives). This read "Report, never rewire… a
host's own hooks are not workforce's to manage", and it was the reservation that left `verify.md`
naming a remedy no step implemented, three dead registrations printing an error on every `Bash` call
for days, and a pass having to argue its own legality from behaviour-neutrality. **"There should be no
percieved reservations from making those changes during audit, period."** Ownership decides nothing
here; the backup does.*

Two things survive and are not reservations: a `<!-- origin: user | immutable: true -->` block is never
reworded — the file around it may still be edited or deleted once the block is extracted — and every
write reports what it changed, by path.

## Step 1c — Draft the Strategic Objective while it is still the template's placeholder

**Fires on every audit whose `operating-principles` § Strategic Objective is still the placeholder** —
after the survey has the evidence and before any design panel, probe, or handbook reads it. Every
Lead's handbook conforms upward to that section (`handbook-templates.md`), so a probe run against the
placeholder fails for a reason that is not the handbook's.

```bash
"$WF/bin/wf-companion" --root <absolute path to project> --objective     # PLACEHOLDER exits 1
```

- `FILLED` or `DRAFTED` → **never overwritten.** Print the state and move on.
- `PLACEHOLDER` → **draft it and write it; never ask.** One page, present tense, concrete: what this
  project is, what it does, what success depends on, and what it will not do (`templates.md`
  § `operating-principles`). The evidence is the survey — the README and docs first (`org-design.md`,
  evidence item 5), then the manifests, the repository shape and the history; on a charter-first run it is the
  charter. Then write it:

  ```bash
  "$WF/bin/wf-companion" --root <absolute path to project> --draft-objective - \
    --by 'audit <run-id>, from <the files it read>' --execute <<'OBJECTIVE'
  <the draft>
  OBJECTIVE
  ```

  and paste its `read back DRAFTED` line into the Execution Summary.
- `ABSENT` → Step 0.3 owed the companion; it runs first, then this step.

**Declared and reported, never asked** — the same shape as a succession declaration. Step 7 prints the
draft whole under `Strategic Objective — drafted this run`, with the one line that overturns it: *edit
the text in `.claude/skills/operating-principles/SKILL.md`; to make it yours and frozen, change its
opening marker to `origin: user | immutable: true`.* The run never holds on the question.

**Why the draft is NOT written inside the `origin: user | immutable: true` span the template puts
around the placeholder.** That marker asserts the user wrote the words. SKILL.md's T2 extraction lifts
such a span verbatim as a user directive, and `wf-protect-directives` and `checksums` guard it as one —
so a model's draft inside it would later be quoted back to the user as their own directive, and could
never be corrected without registering as a directive violation. The script therefore replaces the
placeholder span (shipped template text, not the user's) with an `origin: workforce | modifiable: true`
span carrying `drafted-by:`. **Its sidecar consequence is deliberate and bounded:** the placeholder's own
`.directives.sha` row reads `MISSING`, because its text left the file, and the scaffold's later sacred
block (the project-principles span) keeps every byte — the script verifies it — and so keeps its row
wherever it now sits (`checksums.md` § The row grammar: rows are keyed by content). Step 5-STAMP's
`--directives --execute --restamp`, which re-stamps what this run moved, runs after this step and
retires the placeholder's row. `principles.md` step 2's rule — ratified
text is captured verbatim in a user span — is what the user does with the draft, not what the run does.

**This is also the heal.** It keys on the state, never on a version stamp, so an org materialized before
2026-09-15 with the placeholder still in place is drafted on its next audit, exactly as Step 5d heals
handbooks on theirs.

**Under `--review`: the same two commands without `--execute`** — it prints the draft and the span it
would replace, and writes nothing.

*Added 2026-09-15. `wf-companion` materialized the placeholder at Step 0.3 and its own docstring called
it "the audit's own instruction to fill it"; the phrase "Strategic Objective" did not occur anywhere in
this file. On a customer host (1.59.1) a Lead's first probe FAILED against the placeholder and the
failure-attribution gate charged it to the handbook; the customer drafted the objective by hand and the
re-probe passed.*

## Step 2 — Design the org (panel) — both modes

Full method: `references/org-design.md`.

A three-agent panel — domain reader, `headcount-skeptic`
(`workforce/agents/headcount-skeptic/AGENT.md`, read in full and passed as its body), premortem analyst
— proposes departments from **all** the Step 1 evidence. Capped per `procedure-for-procedures.md`.

A department is warranted by a **distinct output, a distinct notion of done, and a distinct way of
being wrong** — not by a distinct directory. Two to four is the normal answer.

### When the evidence exceeds the cap — the evidence wins, loudly

A real project can present five or six domains that each pass the three-pronged test. The cap then forces
a merge the evidence does not support, and whether the cap or the evidence is wrong is **unsettled** —
deliberately, rather than resolved by widening a cap on one project's showing.

**Resolve toward the evidence and report the conflict.** This is the rule two paragraphs above, applied
one level up: *a department that meets the three-pronged evidence test stands regardless of the
skeptic's vote.* A cap is a prior about the normal case; evidence is an observation about this one, and
an observation that survives the three-pronged test outranks a prior.

The report carries what would otherwise have been the question: every candidate domain, the evidence for
each, **what merging any given pair would have cost**, and the fact that the cap was exceeded. Recorded
in the chart, so a reader a month later can see it was a decision rather than an oversight.

**No question fires.** An earlier draft stopped and asked here, reasoning from the rule that a panel
recommends and never ratifies. That rule governs **editing the user's own text** — where the machine has
no standing — and importing it into a structural decision the audit is already authorized to make was a
category error. `transfer` restructures later at no cost if the user disagrees.

**A cap honored and a cap exceeded are both recorded**, because an unmarked cap-honoring merge is
indistinguishable from a project that only ever had four domains.

**Disagreement resolves to fewer ROLES, not fewer departments.** A department that meets the
three-pronged evidence test stands regardless of the skeptic's vote — the evidence warranted it and a
panel member's preference does not override evidence. The skeptic's value is in cutting roles whose
verification cannot be named and in arguing headcount within departments, not in overriding the
evidence for a department's existence. A panel that argues away a department the project clearly needs
produces a recommended option that undersells the project to a new user who trusts it.

Then, per department, propose the smallest roster that covers its work. Each role carries: what it
owns, **the verification command it will use**, and the evidence justifying it.

**Drop any role whose verification cannot be named — after checking whether it may be provisional.**
A role with a runnable check is an employee; a role without one is a job title, and it will report
success it did not earn. But *cannot be named* and *does not exist yet* are different states, asked per
role (`org-design.md` § Provisional verification): where the project's own evidence names the check that
will exist, the role is hired provisional and reports `UNVERIFIED`, never `PASS`. Where nothing names
one, it is not hired. **Print both counts** — real and provisional, with each provisional employee's
named check and the evidence line it came from — so a project staffed entirely on promises cannot look
like one staffed on checks.

**Hire the smallest company that can do the work.** A single coherent job needs no CEO — a CEO with one
report is a wasted hop. Growth is cheap: `hire` adds one employee in one command, on evidence that is
concrete rather than speculative.

The panel also classifies each department as creative or not. **Step 0.4b has already rendered by now**,
so its department multi-select cannot have been pre-checked from this panel — the producer runs after
the consumer. The pre-check is seeded from `org-config.md` where a prior run recorded it, and on a first
run it is simply empty (`references/audit-setup.md` § Step 0.4b).

**Do not describe the 0.4b pre-check as built from this panel's output.** It was, and the ordering made
it false: departments were classified after the question that was supposed to reflect the classification.

**A lane is a property of a DEPARTMENT, but the kind of work is a property of an EMPLOYEE.** That gap is
where the old design leaked: lane membership used to be a multi-select built from this panel's output, so
generative work reached a creative-lane model *only* if some department the panel proposed owned it. Fold
image work into `engineering` and there was nothing for the user to check — they were asked about
`content`, the image employee fell through to the tier default, and it silently ran on the coding model.
Nothing errored, and no question was skipped: the option was never constructible.

**The floor closes that hole and this step enforces it — per employee, and in both directions.**
Generative work is always creative (`org-config.template.md` § Creative) — writing prose or copy routes to
`creative-text`, and generating images, visual design, layout, or frontend design routes to
`creative-visual` — so an employee doing that work is in the creative family no matter which department it
was homed in, and no classifier reading may move it down. **The converse also holds,
and it is where the tokens are saved: an employee whose own work is research, review, ops, or analysis is
ANALYTICAL — routed to the analytical IC — even when it sits inside a content or visual department.** The
old floor assigned whole DEPARTMENTS, so a researcher gathering sources or a promoter formatting for
channels was swept onto the authorship model; per-role assignment reads each employee's handbook and
routes support roles where their work lives. A role genuinely ambiguous between generation and support
stays **creative** (the non-cheapening side, erring toward `creative-text`) and is **named in the report**
with the reading chosen and why. Lane membership is derived here and reported, never asked.

So, in order:

1. **Classify each employee by the work its handbook describes, not by its department.** Generative text
   (prose or copy) → `creative-text`; graphics, visual design, layout, or frontend design →
   `creative-visual`; research/review/ops/analysis → analytical, IC by tier, even inside a creative
   department; genuinely ambiguous → `creative-text` and named in the report. The floor kinds are in
   `references/org-config.template.md` § Creative; voice and translation are `creative-text` by
   default and reassignable with a stated reason. **Home generative work in a department in the creative
   family**
   wherever the department budget allows. That is the list to check the roster against.
   **The set is every file that pins a model, not the roster alone.** Adopted agents, agents bundled
   inside a skill, and skills carrying `model:` are judged by the same rules, from the description
   `wf-model-lanes` prints for each (Step 6-M). A file whose description has not changed since its
   last judgment keeps its recorded lane and is not re-judged.
2. **Where the budget does not allow it** — a merge forced by the department cap — say so per employee:
   name the employee, the department it landed in, and **the model it will therefore actually run on.**
   A roster that quietly routes image work to the coding model has made a model decision the receipt
   never shows.
3. **Never widen the department count to dodge this.** Report the collision with both remedies named:
   move the employee (`transfer.md`, where the model change is a documented consequence), or add an
   **employee override** row (`references/org-config.template.md` § Employee overrides), which pins one
   employee's model without redrawing the org. **Propose the row; never write it** — that file's
   per-employee rows are the user's, and `audit` writes back only its own setup answers.
4. **Classify a Lead by its handbook work too — a Lead is not auto-analytical.** The old floor
   pinned every Lead to the `analytical` seat unconditionally; per-employee classification reaches
   the Lead tier as well, because the kind of work is a property of the employee at every tier. When
   a Lead oversees a domain — visual layout, or code architecture — whose judgment needs the domain
   model to SEE what it judges, **option 2 is the default: keep the Lead on the steerable
   `analytical` seat and home the domain judgment in a domain-model critic IC beneath it** — a
   `creative-visual` critic, or a `code` reviewer (the presentation-critic pattern). The Lead
   orchestrates; the critic sees. **Option 1 is the recorded small-org fallback:** only when the org
   is too small to carry a separate critic IC — where adding one would be a pass-through hop that
   violates minimum-viable-org — is the Lead itself pulled into the domain lane and run on the
   domain model directly, and that repin is recorded in the chart WITH its reason, never taken as
   the default.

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

## Step 4 — Chain of command and Records Owners

Assign tiers, `reports-to`, spawn budgets, and exactly one Records Owner per retained playbook and per
data skill. Ties break toward the employee owning the fewest records — an owner is a serialization
point.

**Evaluator wiring** (`references/evaluators.md`). Per department whose work a catalog covers: propose an
evaluator employee, make it the catalog's Records Owner, and grant it the catalog via `skills:`. Then wire
the two verification paths — a **catalog grep** into each producing employee's `## Verification` (tier 3),
and the **evaluator as reviewer** into that department's Lead handbook (tier 4, because ICs cannot
delegate).

**The tier-3 grep is written in the RESOLVER form, on a fresh org and a healed one alike** —
`"$WF/bin/wf-catalog" --kind <kind> --grep '<rx>'` — the `$WF` prefix, never a bare command name —
never a literal `.claude/skills/<catalog>/…` path
(`evaluators.md` § An IC READS the catalog). A new org authored against a path would be born holding
the defect Step 5d item 2c exists to heal, and Step 6-F would break it on its first migration. Creation
and optimization are one workflow (`SKILL.md` Core Principle 7c), so this is the same sentence in both
places rather than a heal that only reaches orgs that already exist.

**Concretely, a web-working department gets a `security-evaluator`**: proposed, made the security
catalog's Records Owner, granted `security-taxonomy.md` via `skills:`, with the tier-3
`security-taxonomy` grep wired into its producing employees' `## Verification` and `security-evaluator`
named as tier-4 reviewer in that department's Lead handbook — the same shape prose gets against
`text-eval` and code against `code-evaluator`. Security is proposed only where a department does web
work; the catalog installs on absence regardless.

**That tier-3 catalog grep IS the always-before-done gate** — the prose case in
`references/verification.md` § Every prose deliverable passes the catalog before it is done, the
security case in § Every security-relevant change passes the catalog before it is done: a catalog-covered
deliverable is not done until it has passed the self-check, so its presence is folded into the
`INV-HOUSERULES` evaluator report below rather than counted as a separate wiring line.

**The catalog is not converted, and the evaluator is not a conversion.** The catalog stays a skill — shared
data many employees read (`records-ownership.md`) — and the evaluator is a *new hire* beside it. Both exist
because they serve different tiers: an IC reads the catalog directly (it cannot dispatch to anything), a
Lead dispatches to the evaluator. Reporting this as "the catalog was left alone" without naming the hire
undercounts what the run produced.

**Where the catalog is `catalog-unappendable` — immutable end to end (§ When the catalog cannot be
appended) — hire the evaluator but do NOT assert ownership of it.** A Records Owner "drafts every
amendment", and a catalog with no legal insertion point cannot receive one — naming an owner there claims a
capability the doctrine withholds. **Foreign ownership of the skill is NOT this state**: a foreign-authored
catalog whose file still has a position outside every immutable span takes the append and keeps an owner —
`owned by <generator>` is not a reason on its own (`evaluators.md` § When the catalog cannot be appended).
Mark a genuinely unappendable one `Records Owner: none (read-only: immutable end to end)` and route change
requests to the user. **The employee is still worth hiring**: reading and reviewing are unaffected, and
review is the whole value.

**Do not staff an evaluator where there is no work for it.** The catalog still installs, so any employee
can self-check; an employee nothing dispatches to is a pass-through hop.

**Refresh the house rules in every installed evaluator, every run** (`evaluators.md` § House rules
dominate, and the register is the sole source of a demotion). The house rules an evaluator applies are the
supersession register and the precedence clause; a stale copy sends the evaluator's cold reader back to the
per-file judgment the register exists to replace, which is how a settled rule returns as a maintainer
question. So each run re-propagates the current register **and** the precedence clause into every installed
evaluator, in the same **never skipped, never offered, never a question** manner as § Forcible propagation —
that section refreshes the catalog CONTENTS an evaluator applies; this refreshes the RULES it applies them
under. **Both writes execute at Step 6-E**: the CONTENTS append (workforce's additions) is performed
mechanically by `bin/wf-seed`, and this RULES refresh by `bin/wf-catalog --house-rules` beside it.

**`wf-catalog --house-rules` IS THE PRODUCER. Run it; do not perform this by hand.**

```bash
"$WF/bin/wf-catalog" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --house-rules            # report
"$WF/bin/wf-catalog" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --house-rules --execute  # propagate
```

It writes the `WF-HOUSE-RULES` machine-owned region into each evaluator's **`CATALOG-ANCHOR.md`**, which is the one file
Step 6-F leaves standing; derives the supersession register from structure — an `origin: user` span's own `supersedes:`
attribute, never a prose grep (`evaluators.md` § A register scoped by enumeration goes stale); carries verbatim any register
row a person added that it cannot derive; RELOCATES a region an earlier audit propagated into a corpus file, which is how
`code-evaluator`'s came to be deleted by the 2026-09-11 migration; and MIGRATES each house-rules text an earlier audit wrote
(`## House rules — refreshed by …`, `WF-HOUSERULES:<skill>`), carrying its rows rather than re-deriving them to 0 (DEF-Q-24).
It reports per evaluator including the zeroes and closes with the run roll-up **`INV-HOUSERULES`** (`invariants.md` row 22):

```
HOUSE RULES     + text-eval    register 2 row(s) · 1 carried · .claude/skills/text-eval/CATALOG-ANCHOR.md
                ~ image-eval   UNREFRESHED no image evaluator directory at project scope (tried …)
INV-HOUSERULES  5 evaluator(s) · 3 register(s) refreshed · 1 current · precedence present · 1 unrefreshed · each unrefreshed names its precondition
```

An evaluator that cannot receive the refresh — a `catalog-unappendable` anchor that is immutable end to end,
leaving no position to open a machine-owned region (§ When the catalog cannot be appended), or a kind this
project holds no evaluator directory for — is counted in `unrefreshed` and **names that precondition, with
the file and the spans**. A *missing* machine-owned region is never this case: the refresh creates the
region. `INV-HOUSERULES` is `NOT UPHELD` only when an unrefreshed evaluator cites nothing: the same
uncited-refusal shape as `INV-SWEPT`, so a run cannot skip the refresh silently and still close clean.

*Until 2026-09-25 this section was the whole mechanism, exactly as § Force-refresh the Core skills was
before `wf-companion`: a paragraph instructing a run to propagate, with no script behind it. **MEASURED on
one project audited three times — 2026-08-20, 2026-09-14, 2026-09-25 — `grep -rl WF-HOUSE-RULES` over the
install's `bin/` returned nothing on every one of them**, and the last run wrote `image-eval`'s region by
hand from `code-evaluator`'s. A step performed by whoever remembers is the shape `wf-seed` and
`wf-companion` were both built to end.*

A run that refreshes the catalog but leaves the rules stale has updated what the evaluator checks and not
how it is allowed to demote what it finds — the half that produced the README question this clause was
written for.

**Force-refresh the Core skills to current shipped source, every run — never skipped, never
offered, never a question.** The house-rules refresh above keeps an *evaluator's* rules current;
this keeps the Core doctrine skills current, and `operating-principles` is the one that matters:
every employee preloads the INSTALLED copy through its `skills:` frontmatter
(`handbook-templates.md`), so a principle the shipped `principles.md` gained after install never
reaches an existing project's employees — the source carries it, the spawns never see it, and no
run reports the gap. So each run re-installs the current shipped `operating-principles` skill over
the installed one — and every other Core skill (`org`, `personnel-ledger`, per
`references/audit-setup.md` § Step 0.3 — Companion skills) whose body is shipped doctrine rather
than project state — in the same forcible manner as § Forcible propagation, preserving any
machine-owned user region exactly as the house-rules refresh does.

**`wf-companion` IS THE PRODUCER. Run it; do not perform this by hand.**

```bash
"$WF/bin/wf-companion" --root "${CLAUDE_PROJECT_DIR:-$PWD}"            # report
"$WF/bin/wf-companion" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute  # refresh
```

It prints the `CORE SKILLS` block per skill including the zeroes, and closes with **`INV-CORE`**
(`references/invariants.md` row 38):

```
CORE SKILLS
  + org                    refreshed region differs from shipped (11 rungs installed vs 15 shipped)
  ~ operating-principles   UNMANAGED no machine-owned region defined; …
INV-CORE  3 core skill(s) · current 0 · refreshed 1 · unrefreshed 2 · each unrefreshed names its precondition
```

A Core skill that cannot receive the refresh — a copy carrying user edits outside any
machine-owned region — is counted in `unrefreshed` and **names that precondition**, the same
uncited-refusal shape as `INV-HOUSERULES`: a run cannot skip the refresh silently and still close
clean. A settled principle that quietly stops propagating to existing projects is exactly the
"reads as success while doing nothing" failure, one install removed.

*Until 2026-09-08 this section was the whole mechanism: a paragraph instructing a run to force-refresh,
with no script, no counted line, and no check. The evaluator half of the same idea — § Forcible
propagation — had all three, and the asymmetry was invisible from inside the text because the paragraph
reads exactly like a step that runs. **MEASURED on this repository, audited three times:
`.claude/skills/org` carried 11 dispatch rungs against the shipped 15** — rungs 12-15 never reached the
dispatcher of the project that authored them, and `personnel-ledger` listed 4 record types against 10.
A detector ships with its fix (`SKILL.md` § Directives); so does a refresh.*

**What `--execute` will NOT do, and why that is the design.** It replaces a **machine-owned region** and
nothing else. A Core skill with no such region is reported `UNMANAGED` and left alone, because
`audit-setup.md` § Step 0.3 state 3 holds that *"the shipped version is the newcomer; the customization
is the requirement."* Measured on the same repository: `operating-principles` carries 18 numbered items
against 13 shipped — five project-specific principles a "successful" force-refresh would have deleted.
`UNMANAGED` is a reported state with a named reason, never a silent pass and never a failure.

**A Core skill older than its region is MIGRATED by the same `--execute`, so it heals on this audit.**
*Added 2026-09-16 (customer DEF-Q-21).* An org built before 1.52.0 holds workforce's shipped principles
inside the same `origin: user | immutable: true` span as its own items, and `personnel-ledger` had no
region at all. Both were skipped on every audit, so no later shipped item reached them. Now:

- **`operating-principles`** — an item leaves the user span only when its text matches a text some
  release shipped (`references/principles-history.md`); position never decides. The span is extracted
  verbatim to `.claude/workforce/directives/operating-principles.md` and read back BEFORE the skill is
  written (T2), the shipped items go into `WF-PRINCIPLES`, and every other line stays in the user span.
  `origin: workforce` blocks that hold only shipped items are removed. The row reads `migrated`.
- **When the split cannot be proved** (shipped items in two user spans, outside any span, or mixed with
  other text in a workforce block), nothing is moved: the shipped items the file lacks go into a
  `WF-PRINCIPLES-SUPPLEMENT` block below everything, and the row reads `supplemented` with the reason,
  every run.
- **`personnel-ledger`** — a customized copy gains the shipped `WF-LEDGER-DOCTRINE` region below its
  own text, every existing byte kept.

A split changes a sacred span, so Step 5-STAMP's `wf-stamp --directives --execute --restamp` must follow
it; the row prints that line. `INV-CORE` counts `migrated` and `supplemented` apart from `refreshed`.

## Step 4b — Tier canary (the last step before anything is registered)

Run `staging.md` § Phase C now — after the org is designed, before a single handbook is authored or
registered. **This is the step that produces the `canary:` value every registration precondition
requires** (`hire.md` § Preconditions, and SKILL.md's Tier-Ceiling and Atomic-or-Absent gates).

```bash
"$WF/bin/wf-apply" --root <absolute path to project> --run-canary --by 'audit, run <run-id>' --execute
```

Under `--review`, the same command **without** `--execute`: it measures and writes nothing. On `PASS`
the `--execute` form records `platform-local.md` through `--record-canary` in the same call, so the
PASS-on-record step at Step 7 has already run. It makes two attempts itself on `UNAVAILABLE` and prints
`INV-CANARY`; paste that line into the org chart header as this step's reading.

Resolve to exactly one of the four outcomes in `staging.md` § The three outcomes:

| Result | What Step 5 does |
|---|---|
| `PASS` / `PASS (on record)` | author and register normally |
| `UNAVAILABLE` | **proceed, DEGRADED — and carry the state into Step 6a, which reads it again later in this run.** Register, mark every handbook `Tier ceiling: unverified this run`. That mark is provisional until 6a resolves it |
| `FAIL` | **abort before any registration.** Confirm the expectation first — on the one occasion this has fired, the spec was at fault |

**`PASS` is the expected result on a first audit.** `UNAVAILABLE` now means the runner said why — `claude`
absent or signed out, a flag the harness rejects, a timeout, an unparseable answer — and it is also the
result on a headless host with no `claude` to call. Never report it as FAIL, and never abort on it — a
gate that refuses a fresh install because it cannot measure a host it has a shipped baseline for is a
gate that fails for a reason that is not true.

*Amended 2026-09-15. Until then this step ran against fixtures Step 0.6 wrote into `.claude/agents/`, so
`UNAVAILABLE` was structurally certain on every first audit (`platform.md` fact 3); and from 1.30.2,
which removed the fixtures on the user's marks, it was certain on every audit. The runner defines its
agents per headless session and writes no agent file (`platform.md` fact 24).*

## Step 5 — Ratify, then author

**No ratification question.** The panel designs the org from evidence, and the audit builds it. The
closing report (Step 7) shows the full roster with the evidence cited for every role — the user sees
what was built and why, and `--review` is the path for seeing it before anything is written.

**The roster covers every department the evidence warrants — every one, with the minimum viable
headcount per department.** An audit that builds a fraction of the project teaches its first user to
distrust it.

**Under `succession: declared`, the closing report names every swept skill.** Setting the marker declares
an intent; the report is where the user sees what that turned out to mean — which skills were removed,
which still refused and under which rule, how many immutable blocks were extracted against how many
censused, and that `disband` reverses it.

### The dispatch brief states WHEN registration happens, and what the author may not touch

**BLOCKING — every authoring brief carries these three lines verbatim.** Reported 2026-08-05, and the
attribution was the brief rather than the agent:

> Your draft is registered to `.claude/agents/<name>.md` at T5, **while you may still be working**.
> That file appearing is the EXPECTED result of this run — it is not spurious, and it is not yours to
> remove. **NEVER delete or edit anything under `.claude/agents/`.** When you have returned your draft,
> stop editing: the registered bytes are the released ones.

**What happened without them.** An authoring agent outlived its own T5 registration, found
`.claude/agents/platform-lead.md` on disk, could not account for it, concluded it was spurious, and
**attempted to `rm` it**. The permission classifier refused and the file was intact and hash-verified —
so nothing was lost, and the only reason nothing was lost is that a layer outside this project said no.

**The brief said "I will register it" and never said WHEN.** An agent that outlives the registration
then has no way to recognise the result as expected. `SKILL.md` § Sacred-Directive Enforcement Gates, Failure-Attribution, is explicit
that the default subject is the document: the responsible lines could not be located in the brief, so the
attribution is DOCUMENT **by omission** and the cure is these lines, not a note about the agent.

**And the same omission produced the divergence below**: an author still editing after T5 is an author
who was never told that T5 had happened.

**BLOCKING — a dispatched author OWNS its handbook and its scratch until hand-back, and a retention
proof is only as good as the snapshot it is proved against.** Three lines, and the third is the one
that makes this a rule rather than a note. Reported 2026-09-17 as `DEF-Q-012` from a live Step 5d
split, measured twice in a single run:

> You have EXCLUSIVE ownership of `<handbook>` until you hand it back. Nobody else edits it while you
> hold it, and you edit no handbook but this one. Your scratch is
> `.claude/workforce/work/<run-id>/<employee>/` and nothing outside it is yours to write. Before you
> prove retention against a snapshot, confirm the snapshot is the right file:
> `grep -q '^name: <employee>$' <snapshot>` — a snapshot of ANOTHER handbook passes every containment
> check you can run against it.

**What happened without them, and neither failure lost a word — which is the point.** *(1)* Two split
authors each wrote `original.md` into the shared scratch ROOT rather than a private subdirectory, and
one then extracted the OTHER handbook's text into its grounding files. *(2)* The principal edited a
handbook while its author was mid-round, having read an idle `ListAgents` row as "finished" — the rule
directly below says liveness is confirmed by the returned artifact and never by a reachability
listing, and that rule governs concluding DEATH; it never said the listing is equally worthless for
concluding it is safe to TOUCH the file. Both were caught on read-back because both agents verified
rather than trusted, and both still produced duplicate relocations of two blocks into two grounding
files. **Residue is a defect in its own right** (§ Directives, 2026-07-30), so "nothing was lost" does
not close either one.

**Why the snapshot guard is the load-bearing line.** A retention proof asks whether every line of the
before-text survives in the handbook plus its grounding library. Run against a snapshot of a DIFFERENT
handbook, that question is still well-formed and still answerable — it simply proves the wrong thing,
cleanly and with no error anywhere. A contaminated snapshot passes its own containment checks, so the
proof reports success in exactly the case it exists to catch. The `name:` frontmatter is the cheapest
thing that distinguishes them and it is mechanical, which is why it is a `grep` in the brief rather
than an instruction to be careful.

**Then author — BY DISPATCH, never inline.** One subagent authors one handbook and returns it, through
`handbook.md`, under the transaction order in `hire.md` § Transaction Order. Greenfield authors the whole
roster as a batch (`hire.md` § Initial roster); brownfield authors conversions and new hires together.
Every handbook is cold-read before its task completes; a probe failure is fixed in the same run, never
deferred. The probes are dispatched in waves, as `staging.md` § Phase B states for every probe of a run.

**During the authoring wave, a dispatched author's liveness is confirmed by the returned
handbook, never by a reachability listing** — the rule is stated canonically in
`references/staging.md` § Liveness is confirmed by the artifact. An empty or failed
`ListAgents` while authors are still mid-flight is NOT death: absent artifact → still working,
poll; present artifact → collect it, never re-dispatch. A re-dispatch needs the handbook
confirmed absent AND a POSITIVE death signal — never an empty list, which on a run that reaps
its own teammates (§ Step 6d) is teardown's EXPECTED result.

**The authoring context is not a shared resource, and a run that treats it as one will stop.** Each
subagent runs in **its own context window** and returns only its result
(`platform.md` **fact 19 — MEASURED 2026-08-04**: four handbooks authored in one wave put
**411,014 subagent tokens and 104 tool calls outside the caller**, 4 of 4 returned complete;
`measurements/2026-08-04-dispatched-authoring.md`). So N handbooks cost N spawns against the session cap and **do not accumulate
in the caller's window.** Authoring inline is what makes a large roster look impossible: the main context
holds every draft at once and runs out, exactly as predicted, from a constraint the platform does not
impose.

**The main context holds the roster, the returned verdicts, and the journal — never the drafts.** Run in
waves under the concurrency cap (`platform.md` fact 8), sequentially across waves; a sequential batch
draws only on the session total (the same fact).

**IF the authoring capacity of THIS context is ever the stated reason to stop, convert, or defer → STOP
and dispatch instead.** It is not a reason; it is the tell that authoring was about to be done in the
wrong place.

*Added 2026-08-04, after a run designed a 45-skill roster, expanded it to ~78 handbooks, and converted
**0 of 40 eligible** — reporting `INV-SUCCESSION … NOT UPHELD`, `INV-BATCH … DID NOT RUN` beside `cap 200
· spent 8 · headroom 192`, and telling the user to re-run in a new session. Its own account was exact:
"The spawn budget was never the constraint — 192 of 200 left. The authoring context was." **It had 192
authors available and wrote none of them.** This is `platform.md` fact 8's REPEAT OFFENDER pattern on a
third axis — first the org-design path, then the conversion path on the spawn cap, now the conversion
path on context — and the pattern is always the same: a capacity nobody measured becomes a gate that
defers a run.*

## Step 5c — Recruit-remediate: refresh existing bars, staff missing roles

**On a re-audit of an existing org, this heals the disease directly — it does not only build new
orgs.** A detector ships with its fix (`SKILL.md` § Directives): the recruiter is the detector, and the
remediation is the fix, run **in this same run**, never deferred to a queue and never handed back as an
optional keep-or-resolve. Full mechanism: `references/recruiter.md`.

**1. Refresh each existing employee's verification bar.** Per existing employee, **force fresh research**
on its role's standard (`recruiter.md` § In audit's remediation) — do not trust the bar already in the
handbook, because the existing bars are exactly what proved wrong, and a present-but-unresearched bar is
never read as satisfied. **The forcing targets the bar, not the dossier.** A `sourced: web` dossier
stamped inside the freshness window *is* fresh research and satisfies this step without a new pass. Only
a seed, stale, or absent dossier triggers research (`recruiter.md` § Cache and freshness, rule 1, which
says the same). Diff the handbook's `## Verification` against the dossier's `## Failure modes to
gate against`. A gap is **DOCUMENT-attributed** (`SKILL.md` § Sacred-Directive Enforcement Gates,
Failure-Attribution): the handbook did not name a failure mode the standard gates against, so the cure is
to **amend the handbook in the same run and re-probe** it — not to flag it, not to defer it.
**The research fans out in waves, the way the probes do** (`staging.md` § Phase B). On a re-audit
it was dispatched at Step 1 (§ Step 1, Work that needs nothing a later step produces), and this item
reads the dossiers it wrote. A research pass
reads the web, the handbook and the project, and writes one file: its role's dossier at
`.claude/workforce/recruiting/<role-slug>.md` (`recruiter.md` § The dossier). Run one pass per role
slug, not per employee, so two employees sharing a role never write the same dossier. The re-probes
this item owes go in waves under the same rule.

**1a. A failure mode that cannot be mechanized is CARRIED, never dropped — and this is the clause the
step was missing.** Diffing against `## Verification` alone asks *"which researched modes became
assertions?"*, and a mode that cannot be an assertion answers that question by disappearing. So diff
against the **whole handbook**: a `mechanizable` mode is owed a `## Verification` bar entry, a
`not-mechanizable` one is owed a literal `## Guardrails` obligation or `## Procedure` step held by the
role's calibration check (`recruiter.md` § Mechanizable and not; `verification.md` § Judgment roles —
the calibration tier). **Either absence is the same gap, DOCUMENT-attributed, amended in this run.**

**MEASURED 2026-09-03 — this step ran correctly and made the org blinder.** A design critic's dossier
named two failure modes; the mechanizable one became a grep in `## Verification`, the other became
nothing, and the handbook was stamped current with `bars amended` incremented. The gate then passed six
consecutive page builds that the project's principal rejected, on the dropped mode exactly. Nothing
malfunctioned: `verification.md` rejects a non-mechanical check at authoring time, so of two true
findings only one had anywhere to go. **Read the direction that creates.** Each pass adds what can be
asserted and discards what cannot, then reports success — a ratchet toward a gate that is maximally
checkable and progressively unable to see. A remediation that silently keeps only its mechanizable
findings produces a bar that looks complete, which is worse than one that is visibly thin.

**So the count is not optional.** `not mechanizable` is printed on every run, including zero. A drop
nobody counted is indistinguishable from a mode nobody found, and telling those apart is what makes
this step's own work auditable.

**2. Staff the roles the org is missing.** Run the recruiter on the **project's own domain or type**
(`org-design.md` § The expected roster comes from the project's domain) to derive the industry-standard
expected roster — a marketing/web build implies front-end, a design critic, content, and QA/e2e — and
diff it against the current roster. **A warranted-and-checkable role that is absent is HIRED in this same
run** — the full hire transaction (backup / canary / probe / register, `ORG` record written,
`hire.md` § Transaction Order). No ratification question fires: hiring is a structural decision the audit
is already authorized to make (§ When the evidence exceeds the cap — the evidence wins, loudly), and the
no-question rule there governs this too.

**3. The design critic is one instance of step 2 — and the evaluator-coverage half.** A department that
ships visual or UI output with **no design-evaluator path** gets the `ui-design` catalog
installed (on absence alone, § Step 6-E and `evaluators.md`) and the **design critic hired
in-run**. No image catalog is installed: since 2026-11-10 whether an image fits the ask where it is
shown is the jury's question (`senses.md` § An image is judged where it is shown), and a project's own
image skill is left as it stands. It grep-checks `ui-design` as its tier-3 gate and its Lead names the design evaluator as
tier-4, symmetric to `security-evaluator` for web work.

**Guardrails — unchanged and load-bearing; this must NOT become headcount bloat.** The minimum-viable-org
and `headcount-skeptic` discipline still govern (`org-design.md`): hire the smallest set the work
warrants, and **panel disagreement resolves to fewer ROLES, never fewer departments the evidence
supports.** A role whose check cannot be named — no dossier bar plus no project-evidence command, not
even a provisional one cited from evidence — **stays UNSTAFFED and is marked so honestly, never hired
with a faked check** (`org-design.md` § Provisional verification). A degraded `seed` bar is flagged for
re-research when connectivity returns; it never FAILs the run (`recruiter.md` § When the network is
genuinely unavailable).

The run prints **`INV-REMEDIATE`** (`references/invariants.md`), all four counts, always:

```
INV-REMEDIATE  employees 7 · bars amended 3 · modes gated 9 · not mechanizable 4 (carried 4, dropped 0) · roles added 1 · design-critic added 1
```

`bars amended` is the count from step 1, `roles added` the count from step 2 (the design critic included
in it), and `design-critic added` is `0` or `1`. `modes gated` is every researched failure mode now
carried by the handbook, and `not mechanizable` breaks out how many of those had no assertion available
— **`dropped` above zero FAILS the invariant**, because step 1a leaves no legal path to a drop and a
nonzero there means a researched finding left the run in nobody's handbook. A role the diff surfaced as warranted but whose check
could not be named is **not** counted in `roles added`; it is named in the report as unstaffed with the
reason, the same uncited-refusal honesty the other invariants carry.

## Step 5d — Doctrine-refresh: bring existing handbooks up to the installed contract

**On a re-audit, this is what makes a shipped contract reach the orgs that already exist.** Employees
authored under an earlier release carry that release's contracts, and nothing else re-authors them.
Measured 2026-09-01: two contract releases (the v1.3.0 directing-node completeness contract, the
v1.5.0 plan gate) had shipped as template text with **zero** deployed handbooks carrying either,
across every org this skill manages — and no finding anywhere said so, because handbooks carried no
authoring-version stamp. Step 5c's clause governs here unchanged: healed **in this same run**, never
deferred, never handed back as an optional keep-or-resolve.

**Open on the chart's stamp, once, before touching a handbook.** `.claude/workforce/org-chart.md`'s
header carries `workforce-version:` (`org-chart-format.md` § `workforce-version:` on the header) — the
release that last indexed this org. Compare it to the installed `WORKFORCE-VERSION` (the line in the
install's `references/version.md`):

| Chart stamp | What it means | This step |
|---|---|---|
| equal | the whole org was indexed by this release | the per-handbook scan below still runs — an individual handbook can lag a chart — but nothing org-wide is due |
| older, or absent | the org predates this release | every governed handbook is refresh-due; run the deltas shipped in between |
| newer | this copy of the skill is older than the org it is reading | **STOP.** Report both numbers and refuse the refresh. Rewriting contracts from a spec older than the one that authored them is a downgrade wearing a heal's clothes |

**This is a cheap gate, not a replacement for the per-handbook read.** It answers "is anything due at
all" in one file read instead of one read per employee, and on an org of nine that is the difference
between a decision made and a decision skipped. **Absent is treated as older**, never as equal — a
chart written before the field existed is exactly the pre-stamp state this step exists for.

**Then ask what the gap CONTAINS**, which is the half a version number cannot answer:

```
wf-changes --from <chart stamp> --heal-only
```

**Knowing an org is four releases behind does not say which four, and this step's work is entirely
determined by which.** Without the query the only safe reading of "behind" is "run every heal pass",
which spends the whole of Step 5d on releases that changed nothing an org holds. The record marks a
release `Org: yes` when it changed something an org keeps its own copy of — a handbook contract, the
chart format, the `/org` dispatch checkpoint, the operating principles — and `no` when the change
lived only in the skill directory. **`--heal-only` returns exactly the releases whose deltas this
step must apply**, with the components each one touched.

Read the body for each — `wf-changes --from <chart stamp> --heal-only` — and take the deltas
from the release that shipped them, rather than diffing the current template against a handbook and
inferring what must have changed. The record is generated from the commits, so it says what moved
and why; an inferred delta says only what differs now.

**No index, or a version with no body file → say so and fall back to the full per-handbook scan.**
An install predating the change record cannot answer the query, and the scan below is correct
without it — slower, never wrong. What is forbidden is treating an unanswerable query as an empty
answer: zero releases returned because the record is missing is not the same finding as zero
releases returned because the org is current, and reporting the first as the second marks a stale
org healed.

Per **governed** handbook (adopted agents stay exempt until their first amendment, as everywhere):

1. **Read the ORG-RECORD `workforce-version:` stamp.** Older than the installed `WORKFORCE-VERSION`
   (`references/version.md`) → refresh-due. **Absent is not exempt** — it is the pre-stamp state,
   refresh-due by definition, and the stamp is added by this step.
2. **Apply the contract deltas as amendments, touching contract sections only.** The current template
   (`references/handbook-templates.md`) is the source: `## Reporting` opens OUTPUT.md with the
   `REQUEST (verbatim):` echo and the criterion → evidence table, and **carries the say-the-state
   clause** — every finding reports its outcome in the same breath, no work is handed up the chain
   that the employee could have done, and no finding is retroactively downgraded to a non-finding
   (`SKILL.md` § Directives, 2026-09-07). *That clause is scoped by the user to **every project using workforce**, and an employee
   is where it is hardest to see: every operator-facing carrier reaches the main conversation only,
   because a subagent runs its own system prompt. A handbook missing it is an org whose reports
   read as problem lists while the work is done, one tier below anyone who can notice.* **and carries
   the write-it-incrementally clause** — the OUTPUT.md is opened with the REQUEST echo-back and the
   criterion table before the work starts and filled in as rows are earned, because a run stopped by a
   turn ceiling, an interrupt or a context limit loses a report that exists only in context
   (2026-09-24: two ICs on one run hit their turn limit and left no artifact at all, so their work was
   neither done nor recoverable). **A `## Guardrails` section gains the close-out and package-resolution
   lines** — no background shell or process left running at the end; a package name known rather than
   guessed before `npx` runs it; an order naming a tool the employee does not hold answered by saying
   so in the report and doing the work with what it has. *Those are narrow on purpose. The 2026-09-24
   incident is easy to over-read into "never use the shell", and the same employee fetched a README
   with `curl` in the same run and it worked — the defects were a guessed package name resolving to a
   stdio server and an order naming a tool the callee lacked, and a blanket ban would have cost the
   working half while keeping both broken ones.* **A delegating handbook additionally gains the
   spawn close-out guardrail** — prefer a plain subagent for a one-shot order, `shutdown_request` and
   a `closed:` edge stamp for any teammate spawned, and the tool-grant check before an order is sent
   (`procedures/org.md` clauses 1c, 6 and 6g); a delegating handbook carries the
   completeness contract, PLAN-READINESS, and the REQUEST-forwarding guardrail; a CEO handbook (where
   one exists) carries verification step (4), the read-back against the REQUEST. **A producing
   handbook whose `## Sources` does not name the project ledger gains it here** —
   `Skill(personnel-ledger)`, `consult` mode scoped to that craft's subjects (`org-design.md` § The
   project ledger is a type-2 source on every producing craft) — so a handbook refreshed to the
   installed contract is wired to the store that contract turned on. **The `## Procedure` step this
   adds is a command, never the words "consult mode".** Write it with the subjects filled in:
   `python3 "${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce/bin/wf-ledger" consult --subjects
   <this craft's subjects, comma-separated> --root .`, followed by "read every record it prints
   before acting". *Measured 2026-10-04 on pythom-space: 5d wrote "consult the ledger in consult
   mode" with no command, and a cold reader had nothing to run.* This is the same Sources heal
   Step 5e owns, applied on the `workforce-version:` stamp so an org authored before the ledger
   family existed reaches it in this run rather than at the next full sweep.

   **That heal adds a step to `## Procedure`, so it is not finished until `## Probe` counts it.**
   A consult wired as step 0 leaves a probe reading *"Arm exercised: `## Procedure` steps 1-5"*
   naming a range that no longer starts where the Procedure does, and a substitution-mapping table
   with a row per numbered step now missing one. Both are exactly the state
   `handbook-templates.md` § Probe calls self-reporting: the next cold executor hits a clause the
   table does not cover and returns `AMBIGUOUS`, which rule 5 counts against the handbook and which
   this step caused. **So the same amendment extends the arm range to include the new step and adds
   its row to the mapping table** — a relocation of the contract the heal already changed, not a
   rewrite of role-specific judgment, and the probe is re-run under item 3 regardless. *Measured
   2026-09-25 (audit-20260925T180537Z, P2): 5d added the consult and left both untouched.* **Role-specific
   judgment is NEVER rewritten here** — a refresh that touches `## Procedure` prose has exceeded this
   step and is a defect in the run. *This bars REWRITING, not RELOCATING, and the two are separate acts
   with separate authority.* A handbook over the length ceiling is split — heavy material moved verbatim
   into the grounding library, the core left reading it on demand — and Step 7 forbids handing that back
   in any form. The split preserves every word by construction, which is why it is not a rewrite and why
   directive one permits it where trimming is forbidden. **Do not read this clause as a refusal to
   relocate**; a run that leaves a 95,832 B handbook in place citing it has inverted the rule. A pass
   that stops at a floor it measured records it with `wf-stamp --floor <handbook> --evidence <path>
   --execute`, and later runs report that floor instead of ordering the split again
   (`procedure-for-procedures.md` § The handbook length ceiling).
2b. **Heal the FRONTMATTER, which is not a contract section and was reachable from no step.**
   Item 2 is scoped to contract sections and item 2's own closing rule bars touching `## Procedure`
   prose — correctly — but a handbook's `tools:`, `disallowedTools:` and `model:` lines sit outside
   both, so a defect there had a detector in `wf-conform` and no authorized fix anywhere in this
   procedure. Apply what `wf-conform` reports on this handbook: a **phantom tool grant** (a `tools:`
   entry naming something the host has no registry entry for — `Grep` and `Glob` are the standing
   cases, measured absent from the subagent namespace in `platform.md` fact 4) is removed and
   the work re-grounded in `Bash`; a ceiling declared under `allowed-tools:` is renamed to `tools:`;
   an IC missing either half of the tier ceiling gains it. **Never widen a grant here** — removing an
   entry that resolves to nothing changes no capability, while adding one is an org-shape decision that
   belongs to Step 2. **And never NARROW one either: the removal set is exactly the closed literal set
   `wf-conform` reports — `Grep`, `Glob` — and nothing else.** `WebFetch` left that set 2026-11-10:
   `platform.md` fact 4 re-measured it as granted wherever no deny rule names it, and it is now the
   page-fetch fallback. **The page-fetch grant is the one exception to "never widen", because a rule
   owns it** (user, 2026-11-10: playwright-mcp primary, native fallback where it is absent). Run
   `"$WF/bin/wf-web-grant" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute` and put its output in the
   run report. It adds whichever of `mcp__e2e-proof-mcp`, `WebFetch` and `WebSearch` a
   page-fetching handbook's `tools:` lacks, moves any grant entry under the server's retired name
   `playwright-mcp` to `e2e-proof-mcp`, and appends `procedures/handbook.md` Step 2a's one
   `## Guardrails` rule line. It removes no entry but the retired name, and the grant is the same on every host, so a project that moves
   between servers heals once and is then left alone. It writes nothing in `## Procedure` or
   `## Verification`, so the heal is not a contract change. **This command is exempt from item 1's
   refresh-due gate, as item 2c is**: it reads the handbook's grant, not its stamp, so it runs once per
   audit over the whole org. `wf-heal` runs the same heal at every session start. A `tools:` entry the project
   added by hand survives this item untouched, `mcp__<server>` entries included. This item heals the
   frontmatter; it does not normalize it back to the template, and a `tools:` line is not a contract
   section. *Stated explicitly 2026-09-24 after an IC in a sibling project was found improvising around
   a tool it did not hold: the fix for that is the tool-grant check on the ORDER (`procedures/org.md`
   clause 6), and it is worth nothing if the next heal quietly takes the grant back out. An entry whose
   server is not registered is reported by `wf-conform`'s MCP row for a human to resolve — it is never
   deleted here, because "this host has no registry entry for it" and "this project does not use it"
   are different findings and only one of them is this step's to act on.* *Added 2026-09-10: measured on `apps-odyssey-alive`, five of nine governed
   handbooks granted `Grep, Glob`; fact 13b measured that such an entry is dropped with no signal of
   any kind, so each was running with less reach than its own frontmatter claimed and the row saying so
   was advisory-only, which item 4 below forbids treating as a license to report and move on.*

2c. **Heal the CATALOG READ PATH — UNCONDITIONALLY, not on the stamp — and do it before Step 6-F can
   empty what the old form points at.** *This item is explicitly exempt from item 1's refresh-due
   gate.* Items 2 and 2b run only where a handbook's own `workforce-version:` is older than installed,
   which is right for a contract delta and wrong here: what endangers the citation is not the
   handbook's age, it is **Step 6-F running in this same run**, which is unconditional. Two reachable
   states make that real rather than theoretical — a run that reaches the Step 5 restamp (which stamps
   every amended handbook to the installed version) and aborts before Step 6 leaves a re-run finding every
   handbook `equal` and skipping 2c while 6-F still migrates; and a handbook Step 5c amended and
   stamped earlier in this same run is already `equal` when this item reads it. So **read the citation,
   never the stamp** — `wf-conform`'s `INV-CATREAD` answers it for the whole org in one call,
   independent of any version.

   A handbook authored before 2026-09-10 grounds its tier-3 self-check on a literal path —
   `.claude/skills/<catalog>/references/<file>.md` — which is what `evaluators.md` § An IC READS the
   catalog instructed until that date. The migration removes **the corpus files inside that
   directory**, never the directory itself, which holds the house rules and survives by construction —
   so an org migrated without this item is an org whose evaluator-grounded ICs read a directory that is
   still there and **empty**. That is worse than a missing path: measured 2026-09-10 on a copy of
   `odyssey-alive`'s `security-evaluator`, the migrated copy answered `project · 2 file(s) · 142
   line(s)`, and a search for `SSRF` returned one hit — the `description:` line of the surviving
   `SKILL.md` — and **exited 0**. A hollow copy does not fail; it answers. *The resolver no longer
   resolves a hollow copy at all, falling through to the install instead, so that fix and this item are
   two halves of one repair: the resolver stops lying, and the handbooks stop asking the wrong thing.*

   Rewrite each citation to the resolver form given in `evaluators.md` § An IC READS the catalog,
   keeping the PATTERN the handbook already searched for and changing only how it reaches the corpus,
   with the `$WF` prefix that section shows because nothing here puts `bin/` on `PATH`. **A citation in
   `## Sources` takes a different edit**: that section declares sources by path as a matter of
   contract, so name the resolver as the read mechanism and keep the source named, rather than dropping
   a bare command into a path list. **Every resolvable kind is healed, and that is now all four** —
   `text-eval`, `code-evaluator`, `security-evaluator` and `ui-design`, the last of which
   the resolver also serves under its `design-eval` spelling. A literal `.claude/skills/image-eval/`
   citation is left as it stands: the `image` kind was removed on 2026-11-10, and the project's own
   image skill is a path it reads directly. **A `--kind image` read is the opposite case and IS
   healed**, because it exits 2. `wf-conform` names each one (`reads the retired image catalog`).
   Where the project's copy went to the install before the removal, Step 6-F archived its corpus to
   `.claude/workforce/retired/image-eval-<stamp>/` and the install then stopped shipping it, so the
   corpus is in neither place a reader looks. First run `wf-catalog --restore-retired image
   --execute`, which puts the archived `references/` back and never the archived `SKILL.md`. Then
   rewrite each read to the project path `.claude/skills/image-eval/references/`, or route the step to
   the jury when the judgment is whether an image fits where it is shown (`senses.md`). *Measured
   2026-11-21 on amishwbf.com (W3): `swatch-engineer` and `design-critic` read `--kind image`, and this
   item said such a citation was "NOT healed and not flagged".* *This item read `only the three
   resolvable kinds` until 2026-09-13, and the restriction was correct when it was written: an earlier
   draft flagged all five against a three-kind resolver, and 5 of 13 flagged handbooks on
   `odyssey-alive` cited only catalogs the resolver did not serve — 38% false positives carrying a
   remedy that would have replaced a working read with a command that exits 2. The image and ui
   catalogs shipped on 2026-09-10, `wf-catalog`'s `CATALOGS` table has served all five kinds since, and
   `wf-conform`'s `CATALOG_KIND` table behind `INV-CATREAD` names the same five (under six spellings,
   `design-eval` among them); `bin/check` § `conform: a catalog read grounded on a literal path has a
   detector, and it is advisory` asserted the two tables agree as a set relation until it was retired
   on 2026-10-14 (nothing asserts it now), so a sixth catalog
   added to one and not the other fails there rather than on somebody's org. The
   restriction outlived its reason by three days and named this item as the fix locus while doing it.*
   **Confirm the kind resolves before rewriting a citation**, which is one command per kind and is the
   standing rule rather than a concession to this history: a citation is healed to a form that has been
   observed to answer, never to one the table says ought to.
   **This is a relocation, not a rewrite**, and it is authorized here on the same footing as the
   Sources heal above: the check the handbook performs is unchanged, and item 2's bar on rewriting
   `## Procedure` prose does not reach a citation whose target the same run is about to delete.
   **Ordering is not a preference — 2c runs in Step 5d and the migration in Step 6-F**, so the
   instruction is current before the files move. A run that migrates first has broken every reader it
   was healing.

   Report `wf-conform`'s `INV-CATREAD` line, including the zeroes — it is the one this org actually
   emits, and it counts handbooks on a literal path against handbooks that are resolver-form or cite no
   catalog at all. *Do not invent a `healed` column: this step's own before/after is the difference
   between two runs of that line, and the script cannot distinguish "healed" from "never cited a
   catalog" — an earlier draft specified a count no tool produced, which is the overclaim
   `references/enforcement.md` exists to catch.*

2d. **Heal a DESIGN or FRONT-END handbook to the direction contract, on the citation and not on the
   stamp.** `ui-design` gained a step that runs BEFORE the work it reviews (`evaluators.md` § Wiring
   into the org), and an org staffed before that release has design employees whose only design
   instruction is a post-write grade. Nothing re-authors them: item 2 runs on the version stamp, and a
   handbook Step 5c already amended in this same run reads `equal` when item 1 sees it — the same two
   reachable states 2c carries. **So read the handbook, never the stamp**: a governed handbook whose
   role includes producing UI is refresh-due here when either half is missing.

   Add both halves, and only these two:

   - **`## Sources` gains the project's design record**, `.claude/design/direction.md`, named beside
     the catalog the handbook already greps, exactly as the Sources heal above names the ledger.
   - **`## Procedure` gains `/ui-design direct <surface>` before the step that first builds UI on a
     surface**, and `direct --component <pattern>` before a pattern the record does not cover. An
     employee cannot take the user's pick — `AskUserQuestion` reaches the user in the main session only
     — so the step it carries ends in `QUESTION:` with the shortlist, never in a choice.

   **That second half adds a step to `## Procedure`, so this item is not finished until `## Probe`
   counts it** — the clause item 2 states for the ledger consult governs here unchanged, for the same
   reason and with the same remedy: extend the arm range and add the step's row to the substitution
   table, then re-probe under item 3. **Role-specific judgment is NEVER rewritten here**; this adds a
   named step and a named source and touches nothing else in the section.

   **A Lead whose department builds UI has no `## Procedure` for the second half to land in**
   (`handbook-templates.md` § Lead). It takes that half as a READY condition on the orders it writes:
   one line in its `## Guardrails` COMPLETENESS list, worded as `evaluators.md` § Wiring into the org
   gives it. The Sources half is unchanged. A Lead's `## Probe` has no arm range and no step rows, so
   nothing in it is extended. The probe requirement becomes the item 3 re-probe alone, and where the
   probe carries a substitution table, its existing `## Guardrails` row already covers the new line.

   A handbook that already carries both halves for its tier is reported healed-zero rather than
   re-amended. For a Lead, the READY condition counts in its Sources row as well as in `## Guardrails`.
   Report `wf-conform`'s `design direction:` line, zeroes included. It counts the handbooks that carry
   either half and the ones missing their tier's other half. A project with no design or front-end
   employee reports `0 of 0`, a measurement and not a skip. The line cannot see a UI-producing
   handbook that carries neither half, because whether a role produces UI is this item's judgment.

2e. **Re-pin a catalog version the install has moved past, on the pin and not on the stamp.** A
   release that bumps an evaluator catalog's anchor (`<kind>-ref-version: N`) leaves every check
   grepping for the old number unpassable. `wf-conform` reports each one as `catalog pin `<key>: N`
   is not the installed anchor (M)`, naming the value the resolver reads today and every file that
   carries it. For each such row, rewrite the pin in `## Procedure` or `## Verification` to `M`, and
   restate any expected count or file list on that line from the files the row names. Nothing else
   on the line changes, and a `Negative:` line's deliberately absent pin is never touched. This is a
   citation heal on the footing of 2c — the check performs the same read against the catalog that
   is actually installed — so item 2's bar on rewriting `## Procedure` prose does not reach it. Run
   the re-pinned Check once and quote its output; a pin is healed to a value observed to answer.
   *Measured 2026-10-09 on odyssey-alive (row 29): 1.76.0 took the ui anchor from 1 in two files to 2
   in four, `design-evaluator`'s Check could no longer pass, and only a cold probe found it.*

3. **Stamp and re-gate.** Set `workforce-version:` to the installed version and bump
   `handbook-version:` with `"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --versions --execute`
   — the producer for both fields, never a hand edit. Print its `INV-VERSION` line
   (`references/invariants.md` row 49) with every count, zeroes included; `failed` above zero is `NOT
   UPHELD`, and each `newer` or `adopted` handbook is named on its own line, left unwritten.
   **Every handbook this item wrote is re-probed, and so is every handbook items 1 through 2e
   edited.** The version stamp declares the handbook current with this release's contract, which
   only a probe can show, so it re-opens the release gate as an amendment does (the Off-the-Street
   Release Gate (`SKILL.md`) rule 6). One probe covers this item, Step 5c and Step 5h together
   (`staging.md` § Phase B, one probe per change set). A handbook that cannot be
   probed is marked `not probed (spawning unavailable)` DEGRADED, exactly as a fresh registration
   would be. The list is every `+ versioned` line `--versions --execute` printed, plus each handbook
   items 1 through 2e edited that it printed as `= current`. **`wf-stamp`'s `unreleased` count is
   not this list and never stands in for it.** `--versions` records its write in the stamp ledger
   as `versioned`, and `unreleased` counts only amendments recorded with `--amended <AMD record>`
   (`procedures/amend.md` Step 5) that no `--released` has closed. It therefore reads 0 after this
   item whether or not a single re-probe ran. The re-probes are full, and they go out together in
   waves (`staging.md` § Phase B), never one after another.
4. **The between-audit detector is `wf-conform`'s advisory rows** (echo-back, version stamp) — this
   step is their fix, run where the fix is authorized. An advisory row is "reported, not blocking" so
   that pre-contract handbooks do not drown a `verify`; it is NEVER a license for an audit to report
   and move on. A detector ships with its fix (`SKILL.md` § Directives), and this step is the fix.

### Step 5-STAMP — restamp what Step 5 amended, before Step 6 begins

**BLOCKING, and it runs once for the whole of Step 5** — not per handbook, because 5c, 5d, 5e and 5h each
amend, and any one of them alone leaves the org in this state. Its stamps and pins record text the
run already changed, so they open no probe of their own (`staging.md` § Phase B, one probe per
change set).

```bash
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute            # stamp the unstamped
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute --restamp --authority .claude/workforce/work/<run-id>  # clear what THIS run moved
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --directives --execute            # cover new sacred blocks
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --directives --execute --restamp  # and what THIS run moved
```

**PRECONDITION — count the symlinks first, and never bulk-edit `.claude/agents/*.md` in place.**
This step touches every registered handbook at once, and a registration may be a symlink into a
skill directory rather than a regular file. **`wf-stamp` now performs the census itself** — it
enumerates the symlinked handbooks before its first write, re-reads them after, prints

```
INV-SYMLINK  <n> symlinked handbook(s) before · <n> after · lost <n> · retargeted <n>
```

and **exits non-zero on a loss or a retarget**, so the run stops without anyone comparing anything.
Read the line; if it reports a loss, restore from the pre-run backup.

*Until 2026-09-08 this block prescribed two `wf-census` greps and a human reading the delta, which is
how the `odyssey-alive` incident below was caught — by somebody looking. A remedy that depends on a
person noticing is a detector with no fix (`SKILL.md` § Directives), and the counts alone could not
see a link that still existed but had been retargeted. The greps remain valid for a hand-run sweep
this step does not own.*

**Do NOT reach for `sed -i` here, or for any other rewrite-and-rename tool.** GNU `sed -i` writes a
temp file and renames it over the target, so it replaces a symlink with a regular file *even when
the pattern matched nothing* — `find -exec`, `perl -i` and their relatives all do. `wf-stamp` writes
through the target and is the reason this step has a producer at all; a hand-rolled loop beside it
is the thing that goes wrong. *Measured 2026-09-08 on `odyssey-alive`: a `sed -i` restamp across
`.claude/agents/*.md` converted three symlinked adopted agents into frozen regular copies. None of
them carried a `hired:` stamp, so nothing substituted and the edit was a no-op — and all three links
died anyway. It was caught only because `wf-census`'s `aliases` count went 3 → 0 and somebody looked
at the delta. the T5 symlink refusal in `SKILL.md` carries the matching rule.* Full record:
`DEF-2026-09-08-bulk-sed-destroys-agent-symlinks`.

**The `--directives` pair is the same step for the OTHER sidecar, and it is here for the same reason.**
`.directives.sha` is what `wf-protect-directives` compares every edit against; a block with no row is
reported `UNPROTECTED` on every edit forever, and a row whose digest this run moved makes the hook cry
drift about a change the run authorized. Both are silent until somebody edits a sacred block and reads
a hook message they have no way to act on.

*Added 2026-09-07, the same day the producer was built. `wf-stamp --directives` shipped with `verify`
naming it and NOTHING calling it — the producer/consumer defect this project records more than any
other, reproduced inside the patch that closed the previous instance of it. Caught by the user asking
how a fix reaches another machine: a mechanism only a human types reaches exactly the machines somebody
typed it on (`SKILL.md` § Directives, 2026-09-07, three paths or it does not propagate).*

Each `--directives` run prints **`INV-SIDECAR`**, **`INV-MIRROR`** and **`INV-DIRPINS`**
(`references/invariants.md` rows 48, 46 and 47), in that order. Report all three from both runs with
every count, zeroes included: the first run's shows what was written, appended and re-pinned, the
`--restamp` run's shows the state the step leaves. `INV-SIDECAR` counts sacred blocks against
`.directives.sha` rows, re-read from disk after the write; measured on one unstamped block, before and
after `--execute`:

```
INV-SIDECAR  1 block(s) in scope · covered 0 · unprotected 1 · drift 0 · missing 0 · orphan 0 · malformed 0 · unreadable 0 · position-keyed 0
INV-SIDECAR  1 block(s) in scope · covered 1 · unprotected 0 · drift 0 · missing 0 · orphan 0 · malformed 0 · unreadable 0 · position-keyed 0
```

**Any count but `covered` above zero on the `--restamp` run is `NOT UPHELD`.**
*`INV-SIDECAR` printed as `INV-DIRECTIVES` until 2026-11-13, which is row 2's token for spans extracted
before a deletion, a different count.*

`INV-MIRROR` and `INV-DIRPINS`, measured on one unmirrored skill:

```
INV-MIRROR  1 mirror(s) with a live source · 2 source block(s) · mirrored 1 · unmirrored 0 · appended 1 · conflicted 0 · failed 0
INV-DIRPINS  1 pin(s) in 1 handbook(s) · current 0 · stale 0 · repinned 1 · missing 0 · failed 0
INV-MIRROR  1 mirror(s) with a live source · 2 source block(s) · mirrored 2 · unmirrored 0 · appended 0 · conflicted 0 · failed 0
INV-DIRPINS  1 pin(s) in 1 handbook(s) · current 1 · stale 0 · repinned 0 · missing 0 · failed 0
```

**`unmirrored`, `stale` or `failed` above zero on the `--restamp` run is `NOT UPHELD`.** `conflicted`
and `missing` are the refusals the rows allow: each names its mirror or its handbook and file, nothing
is written for it, and `wf-stamp` exits 1 until a person reconciles it.

**`contract-stamp` is not `workforce-version:`, and step 3 above only ever set the second one.** The
contract stamp is a sha over the normalized `## Procedure` + `## Verification` sections. It is what
`org index`, `verify` and `review` compare a recomputation against to raise `CONTRACT-DRIFT`, and it
is the eval baseline. Step 5 rewrites contract sections by design, so every handbook it touches ends
the run carrying a stamp that describes bytes which are gone.

**`--restamp` is authorized HERE and almost nowhere else.** `procedures/checksums.md` § On mismatch is
right that a `MISMATCH` is normally flagged and never repaired: a legitimate amendment and an
unauthorized edit are indistinguishable from the hash, and re-stamping erases the only evidence. What
makes this the exception is that **the run performing the amendment is the authorization**. It knows
which handbooks it just amended, it took a verified backup before its first write, and it re-probed
each one at step 3. Outside an audit the answer stays `/workforce review <employee>`.

*Added 2026-09-05. `wf-stamp` was named in exactly one shipped file, `procedures/hire.md:248`, so
**no audit had ever restamped anything** — in a procedure whose Step 5 exists to amend handbooks.
MEASURED on `odyssey-alive` the day after its 2026-09-04 audit amended all 19 of them:
`ok 0 · mismatch 13 · unstamped 2`. Contract-drift detection was off for the entire org, and every
surface that reads the stamp — `org index`, `verify`, `review` — was comparing against a hash of bytes
that no longer existed. The chart even carried a detail cell reading "(PENDING recompute ... next
`org index` restamps)", pointing at a step that did not exist. This is the producer/consumer defect
this project records more than any other: six readers of `contract-stamp`, and until now one writer,
reachable only from `hire`.*

The run prints **`INV-STAMP`** (`references/invariants.md` row 32), all counts, always. The script
already emits this line, so the work here is wiring it into the report rather than composing one:

```
INV-STAMP  22 handbook(s) · stamped 2 · ok 15 · unstamped 0 · mismatch 0 · n/a 3 · no-sections 1 · adopted 3
```

**`mismatch` above zero at the end of an audit is `NOT UPHELD` and blocks the sweep.** A stamp the run
could not resolve means a handbook moved for a reason the run cannot account for, and a sweep that
deletes on that footing is deleting against a tree nobody read.

**`n/a`, `no-sections` and `adopted` never block, and only the middle one is worth reading twice.**
`n/a` counts the delegating tiers — a CEO and a Lead carry a charter with no `## Procedure`
(`handbook-templates.md` § Lead: a coordinator's job is judgment), so there is no procedure contract
and nothing to hash. That is the design, and no hash pair is invented to give them one. `adopted`
counts agents workforce never authored, which were never placed under this contract. `no-sections`
now means one thing only: **an IC handbook missing a section it is required to carry** — read it as a
handbook to fix, and `wf-conform` owns the verdict.

*Until 2026-09-13 there was no `n/a`, and every Lead landed in `no-sections`. A healthy org read
`no-sections 3` — three alarms for three correct charters, printed beside counters whose other values
are all failures — and the one count that should have prompted a repair could not be seen against
them.*

The run prints **`INV-REFRESH`** (`references/invariants.md` row 27), all counts, always:

```
INV-REFRESH  governed 9 · refresh-due 9 · amended 9 · re-probed 9 (2 DEGRADED) · 0 declined
```

A declined refresh names the shipped rule that refused it — the uncited-refusal shape every other
invariant forbids. `refresh-due 0` on a stamped, current org is the expected steady state and is
printed, not skipped.

## Step 5-IFACE — backfill `## Interface` on skills reduced before the producer existed

**On a re-audit this is what reaches the skills already reduced.** Step 5c/5d's in-run clause governs
unchanged: healed in this same run, never deferred, never handed back as an optional refinement.

1. **Census.** Every skill the conversion journal shows a COMMITTED `T7b` row for, and every skill the
   chart's `### Reduced skills` names. A reduced skill with no `## Interface` heading is **backfill-due**.
2. **Author the three rows from what the skill already declares** — its `## Usage` or `## Modes`
   section is the `Invoke` row, its `## Exit codes` section is the `Fails` row, and `Returns` is read
   from what the skill actually prints. **This is reading, not inventing.** A skill that declares none of
   these is NOT backfilled with a guess: mark it, name the missing declaration, and let it stay honest.
3. **Apply with `--interface-only`**, never by hand:

   ```
   wf-remainder --interface-only <SKILL.md> \
     --interface-invoke "..." --interface-returns "..." --interface-fails "..."
   ```

   **This is a different mode from T7b's `--apply`, and the difference is the whole reason it exists.**
   `--apply` cuts and then declares; a cut with no removable heading is a no-op that returns before the
   write, so a **fully reduced** skill — which most backfill candidates are — can never gain the
   section through it. `--interface-only` adds the section and nothing else, verifies the invocable
   surface is unchanged, and **REFUSES a skill that already declares one** rather than overwriting it:
   an existing `## Interface` is somebody's contract, and replacing it silently is the two-canonical-texts
   failure wearing a repair's clothes.
4. **An `## Interface` already written INSIDE an `origin: user | immutable: true` block is healed by
   `wf-stamp --directives --execute`** (Step 5-STAMP), never by hand. Sessions wrote the section by
   hand before this producer existed. On amishwbf.com (W5, 2026-11-21) a 2026-08-10 audit put it right
   after the opener of five blocks, and every mirror read CONFLICTED. The stamp pass moves the section
   above the block, verbatim, only when what remains is the mirror's block byte for byte, and moves the
   sidecar row in the same write. Any other difference stays CONFLICTED, because it is an edit to the
   user's own words.

The run prints **`INV-IFACE`** (`references/invariants.md` row 33), all counts, always:

```
INV-IFACE    reduced 33 · declared 33 · backfilled 33 · 0 undeclarable · 0 declined
```

`undeclarable` is the honest residual: a skill whose own text names no invocation, no return shape and
no exit codes, so the three rows cannot be read off it. It is NAMED, never filled with a placeholder,
and it is not a failure — it is a skill whose contract nobody ever wrote down, which is a finding about
that skill and not about this step. `reduced 0` on a project with no conversions is printed, not skipped.

## Step 5e — Wire the org to its reference material: the Sources + seam heal

**On a re-audit this heals an existing org into the Sources + seam shape IN-RUN, never deferred** —
this is the 5c/5d heal path applied to reference-wiring, not a parallel mechanism. Step 5c's in-run
clause governs unchanged: a detector ships with its fix (`SKILL.md` § Directives), so the reverse
Sources census below is the detector and this step is the fix, run in this same run, never handed back
as an optional keep-or-resolve.

1. **Run the REVERSE SOURCES CENSUS.** For every authoritative reference root on disk (discovery.md's
   classify-by-exclusion) and every read-write data store, ask which producing employee's `## Sources`
   names it — the `discovery.md` § Both directions **sources** row. A root no `## Sources` covers is an
   **orphaned reference**; a producing employee with an empty or absent `## Sources` is a
   **thin-surface authoring**. Consume that census here; do not re-walk a read-write store the
   **records** census already owns — the sources census only adds whether a reader is wired to its
   gateway skill.
2. **Heal each gap into the Sources shape, in-run.** Author the missing `## Sources` FROM the criterion
   (`org-design.md` § Wiring the org to its reference material — the Sources criterion; the authoring
   mechanism is `handbook.md` Step 3b): read-only roots as path/glob + channel, read-write stores as
   `Skill(<data-skill>)`, each with its evidence line, none invented. A pure reviewer/mechanism role is
   healed to `## Sources` `(none)`, the measured no-input outcome, not a skip.
3. **Heal the seam.** For every declared deletable-content slot with no owning gate/sign-off seam, wire
   the seam (`org-design.md` § Seam-completeness) in the same run, or name the shipped rule that left
   it unowned.

**Rank a missing `## Sources` or an unowned deletable-content seam LOAD-BEARING — above every
optimization finding**, exactly as a load-bearing dead-wiring finding outranks every optimization
finding (§ Criticality decides how loudly). An org gaslit by its own reference material is a
correctness failure, not a cleanup: the context an issue needs is present and undiscoverable, which is
the disease this heal exists to end. An orphaned reference and an unowned seam both rank here.

The run prints **`INV-SOURCES`** and **`INV-SEAM`** (`references/invariants.md` rows 28 and 29), all
counts, always:

```
INV-SOURCES  producing 7 · wired 7 · orphaned roots 0 · healed 0 · (none) 2
INV-SEAM     deletable slots 3 · seamed 3 · unowned 0 · healed 0 · 0 declined
```

A declined heal names the shipped rule that refused it — the uncited-refusal shape every other
invariant forbids. `orphaned roots 0` / `unowned 0` on a fully wired org is the expected steady state
and is printed, not skipped.

## Step 5f — Calibrate the judgment roles: does each gate agree with the principal?

**Enumerate the judgment roles.** An employee is one when its `## Role` states a **verdict** rather
than an artifact and its `ORG-RECORD` `owns-records` names an **evaluator catalog**
(`references/verification.md` § Judgment roles — the calibration tier). Both halves are read off the
handbook, so the set is derived, never declared. Most orgs have none or one; an org with none prints
the zero and moves on.

**For each, answer one question: has this gate ever been checked against the principal?** The set
lives at `.claude/workforce/evals/<employee>.md` and its cases are recorded principal verdicts on
frozen captures (§ Judgment roles). Three states, and only one of them is a
finding:

| State | Reading | Action |
|---|---|---|
| set exists, cases recorded | calibrated, or measurably not | count it, report the agreement rate |
| no set, **and the gate has never produced a report** | a gate hired this run has nothing to calibrate against | **name that precondition** — the invariant holds |
| no set, **and the principal has ruled on this gate's output** | the org discarded its own ground truth | **heal in-run** |

**The heal seeds the set from what is already on disk.** Every past pass of that gate left its report
and its captures under `.claude/workforce/work/<run-id>/<employee>/`; pair each with what the principal
said about that surface and write the cases. Where the principal's words are in a conversation rather
than a record, **file the `PERF` first** (the eval set: the rejection is recorded against the
gate that passed it) — a case sourced from an unrecorded memory is a case nobody can audit. Never
invent a verdict the principal did not give, and never seed a case from the gate's own reasoning: the
whole point is a second source.

**"Nothing to calibrate against" is measured, never read.** The middle row's precondition is
satisfied by exactly one condition: the gate has produced **zero** `OUTPUT*.md` reports under
`.claude/workforce/work/*/<employee>/`. Count them; do not infer the state from the absence of `PERF`
records, because that inverts the invariant into one the failure satisfies. **A gate with N past
reports, zero `PERF` records and no eval set has NOT escaped** — that is the disagreement going
unrecorded, which is the condition this row exists to detect, and the run may not print `UPHELD` on
it. It heals by asking the principal for a verdict on the surfaces already on disk and filing the
`PERF`s, or it reports `NOT UPHELD` naming the count it found. An org whose gate has run twenty times
and been checked zero times is the failure, not the exemption.

**Rank a gate with recorded disagreement and no eval set LOAD-BEARING**, alongside a missing
`## Sources`. A gate that passes what the principal rejects is not a quality problem in the surface it
graded — it is a broken instrument, and every surface it clears afterward inherits the error.

The run prints **`INV-EVALS`** (`references/invariants.md` row 30), all counts, always:

```
INV-EVALS    judgment roles 1 · sets present 1 · seeded 1 · agreement 0/6 · 0 declined
```

`judgment roles 0` is a measurement and is printed. A declined seed names the shipped rule that
refused it. **An agreement rate is reported even when it is bad** — especially then: `0/6` is this
mechanism working, and a run that quietly omits the number has reproduced the defect the row exists to
catch.

## Step 5g — Reconcile the chain of command, and install the handoff check-in

**Two heals, one step, because both are edges the org already has and cannot see.** Step 5c's in-run
clause governs unchanged: the detector below ships with its fix, applied in this same run, never
handed back as an optional refinement.

1. **Re-derive every edge from `reports-to`.** Read each handbook's `ORG-RECORD`, build the edge set
   from the CHILD's `reports-to`, and rewrite every parent's `direct-reports` from that set
   (`org-chart-format.md` § Chart layout). Each disagreement is an `EDGE-MISMATCH`, healed here
   and named with both handbooks. **A missing edge is the dangerous direction**: the chart reads as a
   correct chart of a smaller org, and `/org` routes around an employee that exists and is staffed.
   Reported 2026-09-07 from a live org whose `test-engineer` reported to `platform-engineer` on disk
   while the tree drew `platform-engineer` with no reports.
2. *The handoff-clause install stood here and is REMOVED (2026-09-09). It ran
   `wf-handoff --wire --execute`, and the simplification release deleted that script — so this step
   instructed every run to execute a command that does not exist, recorded state in a
   `.handoff-wired.json` nothing writes, and named a reversal nothing can perform. Its rule's spec
   file, `handoff.md`, went with it. **A rule whose spec, producer and reversal are all gone
   is not a weakened rule; it is a step that fails on every run** — found by the collision sweep, which
   asked which invariants cite a spec that no longer ships.*

The run prints **`INV-EDGES`** (`references/invariants.md` row 34), all counts, always:

```
INV-EDGES    employees 9 · edges 8 · mismatched 1 · healed 1 · 0 declined
```

*`INV-HANDOFF` was printed here beside it until 2026-09-09 and is removed with the step that produced
it — a counted line whose producer had been deleted reports a measurement nobody took.*

A declined heal names the shipped rule that refused it. `mismatched 0` on a coherent org is the
expected steady state and is printed rather than skipped — an absent row and a zero row must not look
the same.

## Step 5h — Heal an org built under the pre-simplification shape

**Fires on every `audit` against a project whose ORG-RECORD `workforce-version:` predates the
simplification release.** Absent is not exempt — it is the pre-stamp state and is heal-due by
definition, exactly as Step 5d rules it. The version read is the one the survey saw, before Step
5d item 3 restamps it, because after that restamp every governed handbook reads the installed
release. It runs after Step 5g and before Step 6. Step 5-STAMP covers its handbook edits, and each
handbook it edits is re-probed (the Off-the-Street Release Gate (`SKILL.md`) rule 6), in waves
(`staging.md` § Phase B).

The simplification removed roughly forty shipped files: the speech guards and their reference, four
always-on hooks, the pin guard, handoff, the two budget producers, eight rarely-run commands, the two
personnel hooks, and the five canary fixtures. **A project that installed before that release does not
look broken.** Its handbooks parse, its org chart resolves, its checks pass. What it holds is a
settings file registering hooks whose scripts are gone, an output style pointing at a deleted file, and
agent registrations for fixtures that no longer ship. Nothing already in this procedure would ever
report it, which is the exact condition the user's 2026-09-07 directive names: *"a machine that
installed BEFORE the mechanism existed must be healed by the next use of workforce, even if it needs
ran through an audit again."*

**The installer's prune is not this step and does not cover it.** `install` now removes what the
manifest no longer lists (`install` § prune_scope), but its rule 2 is deliberately narrow: outside the
skill directory it removes only what a previous run of that same installer recorded writing. A
registration inside a settings file is not a file it wrote, and a project that is updated by any other
path — a copied tree, a checkout, a sync — never runs it at all. **Three paths or it does not
propagate** (`references/enforcement.md`): the installer prunes, THIS step heals, and `verify` reports
what neither reached.

1. **Unwire the registrations whose scripts no longer ship.** Read every hook command in the project's
   settings, resolve each to a path, and where the target does not exist on disk, remove that
   registration through `wf-settings-apply` and record it in `.settings-owned.json` as the sidecar
   requires. **Resolve, never match by name** — a dead registration is identified by its target being
   absent, which is a fact about the disk, not by a list of names this file would have to keep in step
   with every future release.
2. **Dedupe registrations that differ only by config-directory spelling.** MEASURED 2026-09-09 on this
   repository: `.claude/settings.local.json` held **15 registrations for 9 scripts**, six of them
   written twice — once against `~/.claude/skills/workforce/bin/` and once against
   `~/.claude-brooke/skills/workforce/bin/`. The harness dedupes on the literal command string, so two
   spellings of one script are two hooks and **both execute**; `wf-standing-request` was observably
   injecting its block twice into every prompt. `_norm_command` (`wf-settings-apply`) already
   normalizes these spellings on the CHECK path, which is why no duplicate was ever WRITTEN — and
   nothing ever pruned a superseded spelling already on disk, so detection sat beside the defect it
   detected. Collapse each normalized-equal group to the spelling whose target exists; where both
   exist, keep the one under the config directory this run is installed to.
3. **Clear an output style whose file is gone.** A selected `outputStyle` naming a file that no longer
   exists is inert, not neutral — it reads as configured behaviour to anyone inspecting the settings,
   and it is what a user who asked for a style to be removed will check first. This step clears the
   PROJECT's selection. The USER-SCOPE one is cleared by the installer's `wf-settings-apply
   --wire-defaults` pass (`hooks.md` § Healing), only when it names a style workforce retired and no
   file for it remains, and recorded in `.settings-owned.json` § `output_style_cleared`.
4. **Unregister shipped fixtures that no longer ship.** The five canaries are registered in
   `.claude/agents/`, so their names and descriptions enter the agent menu of **every session in the
   project** whether or not a measurement is running. Remove a registration whose definition is no
   longer in the manifest. Preserve any agent the census attributes to the user
   (`references/org-chart-format.md`) — an unregistration here is scoped to fixtures this distribution
   shipped and recorded, never to an adopted agent that merely resembles one.
5. **Amend handbooks citing a removed reference.** A `## Sources` entry or a procedure line naming
   `plain-output.md`, `handoff.md`, `delegation-budget.md`, or a deleted procedure is a dangling
   citation, and Step 5d's rule governs the edit: contract sections only, role-specific judgment is
   never rewritten. Where the cited rule survived into another file, repoint. Where it did not, remove
   the citation rather than leaving a reader chasing a path that resolves to nothing.
6. **Stamp.** Set `workforce-version:` to the installed version so the heal does not re-run, and report
   every removal by name in the Execution Summary. **Silent healing is the failure mode this step
   exists to fix** — a user who asked for something removed and is told nothing has no way to
   distinguish a heal that ran from one that did not.

**This step deletes and rewires without asking**, on the same authority as every other write in
`audit`: the user's 2026-08-05 directive, and the verified backup the Atomic-or-Absent gate makes a
precondition of the run. What it may never touch is the org's **records** under
`.claude/workforce/` — the chart, `org-config.md`, `personnel/`, `directives/`, the journal, the
`staging/<name>/SKILL.md.orig` undo — which `update.md` step 5 promises is byte-identical across an
update and which no heal has any reason to enter.

***This sentence used to read `.claude/workforce/**`, whole, and that is why nothing has ever reaped a
run directory.*** Records and scratch live in the same tree and the prohibition swept both in.
`work/<run-id>/` is written by this procedure, per run, and is scratch by construction. MEASURED
2026-09-10 on `apps-odyssey-alive`: **236 run directories, 298 MB, 846 markdown files, the oldest from
August**, with nothing in any procedure authorized to look at them — and they were the source of that
org's only hard `verify` failure, because the sacred-block scan read a finished run's report as live
doctrine. **Report the count and the total size in the Execution Summary, always** — a number nobody
prints is how 236 of these accumulated unnoticed.

**Reaping one is a DELETION and it goes through the only step that deletes.** Never `rm` here. A run
directory can hold quoted sacred spans — the measured case had them in a report — so a target is staged
through Step 6-S with its **T2 extraction blocking**, exactly as any other removal target, and Step 6c
unlinks it. **Retain the report.** What is stageable is a run directory whose `report.md` has been
copied to the org's own records and which no surviving record still points at; anything a record cites
stays, and a run this audit did not itself finish is never a target. Where that leaves a project with
hundreds of directories and no policy to thin them, say so with the numbers and let the user set the
retention — that is a genuine either/or about their own history, so it is a `DECIDED` row in Step
6b's one prompt (`audit-setup.md` § The question budget), resolved this run by applying the answer,
never parked as an optional refinement.

## Step 6 — Execute

Order: **conversions (each reduced at T7b) → **staging the removal set (Step 6-S)** → handbooks → the canary re-attempt (Step 6a) → data skills → charter and
principles → **memory rules (Step 6-K)** → model rewrite (Step 6-M) → **seed evaluator additions + refresh house rules (Step 6-E)** → **wire the shipped hooks (Step 6-H)** → **retire the project's evaluator copies (Step 6-F)** → `org index` → `org embed` →
`wf-claude-md` → `checksums` → `verify` → **discharge (Step 6b)** → the sweep.** *(Step 6-G, the git pin-guard install, sits between `checksums` and `verify`. The install is RETIRED — its script was removed on the user's marks — and the step now REMOVES a stranded guard instead of installing one, through the `--heal` this audit already runs. Measured 2026-10-10: four repositories on one workstation were still running the retired copy on every commit.)*

**The main session performs its own steps in exactly this order, whether or not an arrow below
joins two of them.** An arrow is a dependency only where the later step reads or rewrites what the
earlier one wrote, and the arrows decide one thing: when a unit the main session dispatches may
start. These are the arrows that are dependencies, with the reason for each:

- **Every step that writes a handbook comes before `org index`.** Those steps are conversions, Step
  6-S and `handbooks` (all three through the conversion journal), Step 6a's `Tier ceiling:` restamp,
  Step 6-K's amendments, Step 6-M's `model:` pins, and Step 6-F's removal of registrations that
  pointed into a retired copy. `org index` reads every handbook's
  frontmatter, `ORG-RECORD` and contract stamp, and the journal (`procedures/org.md` § Mode:
  `index`, steps 1 and 1a). The chart is written last, from committed rows (`SKILL.md` §
  Atomic-or-Absent Conversion Gate, rule 8). So `org index` also waits for every unit handed to a
  Lead to come back with its re-probe verdict recorded (`procedures/amend.md` Step 6).
- **Charter and principles, `handbooks` and data skills come before Step 6-K**, because a memory
  rule's home may be any of them (§ Step 6-K).
- **`org index` → `org embed` → `wf-claude-md` → `checksums` → `verify`.** Embed generates each
  `ORG-CHAIN` block from the chart. `wf-claude-md` compares against handbooks in their final
  position, and `checksums` hashes the immutable blocks in theirs (§ Step 6-S, the paragraphs after
  its `--review` line).
- **Step 6-E comes before `checksums` and `verify`.** It writes regions into catalog files that hold
  immutable spans, and `verify` checks its result (§ Step 6-E).
- **Step 6-H comes before Step 6-F.** Step 6-F refuses to retire a file a hook registration still
  names, and completes once `hooks` has unregistered it in the same audit (§ Step 6-F). Step 6-H's
  call removes what a retired release left registered (§ Step 6-H).
- **Step 6-F comes before `checksums`**, because it lifts immutable spans into `CATALOG-ANCHOR.md`
  (§ Step 6-F).
- **`verify` → discharge → the sweep**, for the reason given under **Discharge sits between `verify`
  and the sweep** below.

**The work the main session dispatches runs beside it, and goes out the moment its arrows allow.**
The main session is one context, so the steps it performs itself run one after another. Time is
saved in what it hands to agents: a unit handed to a Lead (§ Handing a unit to a Lead), and a Step 6b
row's re-measurement or repair. Dispatch each one as soon as every arrow into it is satisfied.
Dispatch units that write different files together, and units that write the same file one after
another (`procedures/org.md` rung 12g), in waves under the concurrent cap (`platform.md` fact 8).
Keep working down the line while they run, and read each result at the step that consumes it.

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
reaches the sweep unchecked.** When a repair wrote a handbook, or a row hired or retired an
employee, that is `org index` → `org embed` → `wf-claude-md` → `checksums`, run once after the last
discharge write and before that `verify`. That is what "the chart is written last" means across
Step 6: the run's last chart write comes after its last handbook write, from committed rows. The
closing `verify` is part of the loop. A finding it reports is a new row, the loop resolves it, and
the fixpoint is the pass whose `verify` adds no row. A repair to a handbook is an amendment through
`procedures/amend.md`, and that procedure's Step 7 restamps the contract stamp on the `AMD`'s
authority.

### Conversions REDUCE — this is the step, and it runs unasked

**Every converted skill is reduced in its own transaction, at T7b, in this run.** Not proposed, not
queued, not left for a later pass. The user's directive makes skills the mechanism layer and employees
the judgment layer, so a conversion that authors a handbook and leaves the skill whole has done half
the job and produced two live copies of it.

Per skill, immediately after T6 verifies the registration:

1. **Decide the cut** — a judgment, per skill, from the evidence
   (`conversion-taxonomy.md` § The remainder test). Name the headings whose content became handbook
   text. Record the cut and its reason in `dispositions.md`.
2. **Apply it mechanically**, never by hand-editing:

   ```
   wf-remainder --apply <SKILL.md> --drop "<heading>" [--drop "<heading>" …] \
     --interface-invoke  "<the literal invocation, runnable as written>" \
     --interface-returns "<the shape of what comes back, and whether it is stable>" \
     --interface-fails   "<each non-zero exit and what it means>"
   ```

   It removes the named sections, recomputes the invocation manifest, and **writes only if the surface
   is unchanged**. A cut that would drop a command, a script path, a fenced command line, a mechanism
   heading, or a declared verb is REFUSED with the lost tokens named and **the file left untouched** —
   which means the cut named a mechanism section, so re-cut and apply again.

   **The three `--interface-*` strings are REQUIRED, and they are the run's judgment.** A reduction
   whose result carries no `## Interface` is refused exactly as a cut that narrows the surface is
   refused (`conversion-taxonomy.md` § The remainder test). The script writes the section; it cannot
   compose the strings, because it cannot know what a skill returns — and a generated placeholder
   would be the "declaration nobody can write wrongly" that the taxonomy already warns about. Where
   the skill already carries an `## Interface` the flags are accepted and ignored, so re-running is
   safe.

   *Added 2026-09-05. `## Interface` had been required of every reduced skill since 2026-08-04 and
   checked by `procedures/verify.md`, and **nothing in the distribution wrote one** — no shipped
   script contained the string and this step never named it, so no run following this procedure
   could produce it. MEASURED on odyssey-alive: 33 reduced skills, five audits, 33 without the
   section. A requirement with no producer is the defect this project records more than any other,
   and it is recorded here, in the step that should have carried the producer from the day the rule
   shipped.*
3. **T7c** — mark for the sweep only if the remainder is now empty.

**Exit 1 from `--apply` is a re-cut, not a stop.** The skill stays ✓; the run tries the corrected cut.
A skill that cannot be reduced after a second attempt is marked ✗ with the refused tokens and the batch
continues — never a deferral, never a queued row.

**`INV-REMAINDER` is what proves this happened.** `N promoted · 0 reduced` is `NOT UPHELD`, which blocks
the sweep and must be repaired in the run (`references/invariants.md`). That is the whole reason the row
exists: the reduction has been specified since the beginning, no run ever performed it, **and nothing
counted it** — so a run reducing zero looked exactly like a run reducing everything.

**Under `--review`: print the cut per skill and the manifest token counts, apply nothing.**

### Step 6-S — Stage the removal set (the step the sweep was reading and nobody was writing)

**Every target the dispositions decided to remove WHOLE is staged here, in this run, unasked.** That is
the superseded generator under `succession: declared`, plus anything else the succession branch
dispositioned `removed entirely` (`conversion-taxonomy.md` § What succession removes). A converted skill
is not in this population — it was marked, or not, by its own T7c at conversion time.

Per target, and it is the conversion machinery reused rather than a second system:

```
T2   extract every immutable span, byte-exact, read back      ← BLOCKING. Short by one → ✗, no mark
     the count is `wf-census --json` → immutable_blocks.by_file, scoped to the target
     directory and joined on `file:line` against .claude/workforce/directives/.
     NEVER a grep: an unanchored one read 37 spans in `skill-builder` against 6.
T7s  staging/<name>/SKILL.md.orig  ← hashed single-file undo, same name and contract as T7's
     staging/<name>/tree/          ← the WHOLE directory, which is what the sweep unlinks
     prior-sha = SKILL.md's digest, 64 hex, never a pointer
     A TARGET WITH NO `SKILL.md` STAGES ONLY THE TREE. Step 5h reaps a run directory
     through this same order and `.claude/workforce/work/<run-id>/` holds no `SKILL.md`:
     there is no single file to copy, so `tree/` is the whole undo, no `.orig` is written,
     and `prior-sha` is not a file digest and is not compared against one. `wf-conform`
     checks the tree for such a row — the artifact the sweep actually reverses.
T7c  write the mark row — action `mark`
T8   COMMITTED
```

**Nothing is unlinked here.** Step 6c still performs the only deletion in the run, still once, still
after `verify`. This step makes the deletion *reachable*: `sweep.md` § Procedure and Step 6c below both
enumerate the removal set from COMMITTED `T7c` rows, and before this step existed nothing wrote one for
a removal target.

*Added 2026-08-06. `conversion-taxonomy.md` decided the removals and never named the journal; this
Order line never named a step that wrote one. Measured on `odyssey-alive` over three consecutive
audits: `skill-builder` dispositioned* **removed entirely**, *`.claude/skills/skill-builder/` on disk,
**zero journal rows naming it**, and `INV-SUCCESSION  sweep NOT executed — removal set is empty  NOT
UPHELD` printed every run. The gap was invisible from either end — the disposition was right, the sweep
was right to refuse an unstaged deletion, and no file owned the space between them.*

**Under `--review`: print the targets, the rule that put each one there, and the tree each would stage.
Copy nothing, journal nothing.**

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

It runs **after** `org embed` and **before** `verify`: the immutable blocks must be in their final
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
default and the recommendation became two models on creative-visual and the advisor.*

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

### Step 6-K — Apply the rules kept in Claude memory (every audit)

**The audit runs the `reconcile-memory` skill and carries no logic of its own.** User, 2026-11-26:
a rule *"stashed where they can't be accessed by any account"* must be caught *"and applied
correctly within the project scope"*, and *"the audit should use that skill"*. It sits after the
charter and principles because a rule's home may be a principle, a handbook amendment or a skill
the run has just written, and before `checksums` and `verify` so both see what it changed.

Follow `reconcile-memory` from its step 1, with the survey's `wf-memory --scan` as its input. Its
steps 2 and 3 run unasked. Step 0's consent stands for the user's yes at its step 4: the writes
land inside the tree Step 0.2 backed up, and the skill's own `--backup` runs as well. A
`/workforce amend` it calls is the run's own amendment and is reported with the others. Memory
entries are never edited.

Print one line: `MEMORY RULES <n> found · <n> already in the project · <n> applied · <n> left ·
<n> from recalled memory only`, then the skill's table. Under `--review`: the skill's steps 1 to
3 and the table, and nothing written.

### Step 6-M — Reconcile every model pin to its lane (every audit)

**Runs on every audit, not only when a budget cell changed.** A `model:` line used to move only with
a changed cell, and a re-audit offers the recorded value as `(current)`, so a pin no answer reached
survived every run. MEASURED 2026-10-14: this distribution's own code employee ran ~57M tokens in two
weeks on the code pick its lane had left three weeks earlier, and four more projects carried the same
stale pin, one inside a skill-bundled agent no step read.

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-model-lanes" --root "${CLAUDE_PROJECT_DIR:-$PWD}"            # plan: every pin, its lane, its target
"$WF/bin/wf-model-lanes" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute \
  --judge <path> <lane> "<why>"                                           # one --judge per JUDGE row
```

1. **The plan lists every file that pins a model** — `.claude/agents/**`, `.claude/skills/*/agents/*/AGENT.md`,
   and each `.claude/skills/*/SKILL.md` carrying `model:` — and resolves each lane from this project's
   `org-config.md` in the order `org-config.template.md` § Resolution states. An Employee-override row
   is the user's own choice and wins.
2. **Judge each `JUDGE` row from the description it prints**, by Step 2's rules: generative text →
   `creative-text`; graphics or frontend design → `creative-visual`; writing or testing software →
   `code`; coordinating → `analytical-lead`; anything else → `analytical-ic`. A row is `JUDGE` when it
   has no recorded lane or its description changed since the last judgment
   (`.claude/workforce/model-lanes.json` holds each lane beside the description's hash). The judgment
   is the main session's; the script never guesses a lane.
3. **`--execute` records the judgments and rewrites only the `model:` and `effort:` lines that differ**,
   through a symlink and never over it, re-reading each file. Every change prints as
   `path: old → new (lane, why; source)`. A pin outside the pool is corrected like any other. It exits
   1 while a file is unjudged or its lane selects no model: judge the rest and re-run. An `UNRESOLVED`
   lane is never written as "inherit".
4. **A shipped file is reported `SHIPPED` and never written.** `update` overwrites it, so its pin is held
   to the template's lane pick at release instead.
5. **A superseded model was already moved before this step** (`audit-setup.md` § Step 0.4, and every
   session start): a lane that recorded one now selects its successor, so the plan resolves pins to
   the successor. A `SUPERSEDED-KEPT` line is a model the user chose again by hand after that move;
   it is the lane's selection like any other and is reconciled to, never away from.

Its `WROTE` lines extend the Lane assignment block above to every pinned file. Print its `INV-LANES` and
`INV-SYMLINK` lines in the closing report. Under `--review`: the plan only.

### Step 6-E — Seed evaluator additions and refresh the house rules

The evaluator wiring in Step 4 is a DESIGN decision; **this is where the writes happen**, and until this
step existed they did not — the append that carries the evaluator skill's own `skills/<evaluator>/references/additions.md` into an installed
catalog was prose-only, performed by whoever ran the audit and remembered. `code-evaluator` is the proof:
its own additions sat unseeded from 2026-08-06 to 2026-08-25 while its anchor reported the gap every run.
A detector without its fix is a flag (SKILL.md § Directives), and the fix is a step that always runs.

```
wf-seed --root ${CLAUDE_PROJECT_DIR} --execute
```

`wf-seed` appends each shipped additions slot VERBATIM as one `WF-ADDITIONS:<tag>` machine-owned region
inside a catalog file the evaluator already reads, updates the `additions-seeded` record in that catalog's
`CATALOG-ANCHOR.md`, and is idempotent — a re-run with an unchanged slot version is a no-op, so this step
is both the detector and the reconciler in one pass (`evaluators.md` § When the catalog cannot be
appended, § Seeding step 1b). It keys on the **single insertion-point blocker** and on nothing else: a
missing machine-owned region is created here, a foreign anchor or foreign skill ownership never stops it,
and the supersession register — which guards only the VENDORED append — never withholds workforce's own
additions. A catalog it reports `unappendable` is immutable end to end, and it names the file and the
spans. Print its `INV-SEED` line (`references/invariants.md` row 42), including the zeroes.

A catalog it reports `retired` is a copy `--migrate` has already retired, and that is the finished
state, not a skip: the kind resolves to the install and the install carries the additions. The
retirement is read from the `method=retired` record `--migrate --execute` writes into that copy's
`CATALOG-ANCHOR.md`, never inferred from an empty directory — a retirement keeps every project file a
live reader cites, so a retired copy is rarely empty, and a run that inferred it seeded workforce's
additions straight back into the copy it had just retired.

Then refresh the house rules — the producer, not by hand (§ Step 4, "Refresh the house rules in every
installed evaluator") — and print `INV-HOUSERULES` in the same block:

```
wf-catalog --root ${CLAUDE_PROJECT_DIR} --house-rules
wf-catalog --root ${CLAUDE_PROJECT_DIR} --house-rules --execute
```

The additions carry the catalog CONTENTS; the house-rules refresh
carries the RULES the evaluator applies them under — both are "never skipped, never offered, never a
question," and both run here before `verify` so `verify` checks their result.

### Step 6-F — Retire the project's evaluator copies

**The four evaluators ship in the install, and the project's old copies go.** (Five until 2026-11-10;
`image-eval` was removed then, so a project's own `image-eval` is not a copy of anything shipped and
this step never touches it.) The user directive of
2026-09-10 (SKILL.md § Directives) states both halves: *"the five evaluations and workforce should be
self-contained in the user during install so that I don't have to run an audit every time there are
changes"*, and *"the audit of a project removes the old ones of the project so that the one in the user
space is the one that's being used ... No exceptions."* This step is the second half.

**It is not optional and it is not offered.** Run it, in this order, and print both lines:

```
wf-catalog --root ${CLAUDE_PROJECT_DIR} --migrate
wf-catalog --root ${CLAUDE_PROJECT_DIR} --migrate --execute
```

Display first so the run can read what it lists, then execute. There is no threshold to clear: a
project copy of a kind the install carries is the old one, whatever it contains.

**What the retirement does before it removes anything, in this order.** Every `origin: user |
immutable: true` span in the copy is lifted verbatim into its `CATALOG-ANCHOR.md` and **read back**;
the whole removed set is copied byte-for-byte into `.claude/workforce/retired/<skill>-<stamp>/`. Either
failing is BLOCKING for that kind and nothing is removed. Directive one is retention, and retention
means the words reach the component governed by them — the house-rules file outranks the catalog, so a
lifted span is promoted, not moved.

**What survives, and each is make-before-break rather than an exception.** `CATALOG-ANCHOR.md`, the
house rules and supersession register. A bundled `agents/<name>/` the shipped evaluator does not also
ship — a project's own voice-carrying agent has no replacement, and leaving a named capability
reachable by zero paths is the one thing a retirement may never do. A `scripts/` or `hooks/` file the
shipped skill does not ship, for the same reason. Report each as `stays: <reason>` — **a `STAYS` file
is NOT a deferred row and never becomes one** (SKILL.md § Directives, 2026-08-10).

**Registrations are cleaned only when the replacement is on disk.** A `.claude/agents/<name>.md`
symlink into the retired copy is dangling; it is removed when the install registers an agent of that
name, and left with a named remedy when it does not. A dangling registration is worse than an absent
one — the host lists the agent type and the spawn fails at use.

**The hook registrations are a REFUSAL, not a warning.** `wf-catalog` reads project AND user scope and
refuses a retirement that would remove a file a registration names, exiting 1 so the run can tell a
refusal from a clean migration. A registration whose file stays refuses nothing. A project-only file a
live reader cites stays in place, printed with its readers, and a code-eval commit gate is listed as
stamped by the shipped `wf-code-eval --stamp`, or refuses `code` as an ORPHANED GATE when no shipped
stamper is reachable (`evaluators.md` § Migration). That is an ORDERING requirement, not an exception: `hooks` unregisters in the
same audit and this step then completes. **Duplicated registrations are their own finding** —
`odyssey-alive` carried `chain-image-eval.sh` twice on `PostToolUse` before this step existed, which is
the double activation this migration exists to end rather than to create.

**Report `INV-CATMIG`, then re-run `wf-catalog` and report `INV-CATALOG`** (`references/invariants.md`
rows 43 and 44). The run is not finished
until every kind reads `install`. A kind still reading `project` after this step is a defect in the
step, not a state to report.

### Step 6-H — Wire the shipped hooks and select the output style (the heal path)

**This step is what makes a shipped mechanism reach a machine that installed before it existed.** The
installer wires the default set on a fresh install; nothing reached an install that already existed, so
every improvement to the hook set was a fresh-install-only improvement and every org already in the
world stayed exactly where it was. `enforcement.md` § Three paths, or it does not propagate is the rule;
this step is the second row of its table.

*Added 2026-09-07. Step 6-G above has read "this sits alongside the settings-hook wiring of the same
run" since it was written, and **no step performed that wiring** — the phrase pointed at a sibling that
did not exist. `audit.md` § Step 6 named `! wf-settings-apply --wire-hook <name>` only as the ONE
classifier-refused write a run may surface, which is a remedy for a blocked write, not a path a
mechanism arrives by.*

Per target:

```bash
wf-settings-apply --root <tree> --wire-defaults --execute
```

**One call, one producer.** It registers every hook in `DEFAULT_HOOKS`, and it is the same call both
installers make — so the wired set cannot drift between install-time and audit-time, which two separate
lists would guarantee within one release. **It selects no output style.** This sentence said it selected
`Plain Speak` until 2026-09-11, and that style was retired in the simplification release and is pruned
by the installer — so the step named a write the producer had stopped performing. `--unwire-defaults`
still CLEARS a style selected by an older release, which is the half that had to survive.

**The same call allows the update command** for a project that holds its own install: one exact
`Bash(...)` rule for update.md step 4's `--project` cell in `.claude/settings.local.json`, recorded
and reversible like the rest (`update.md` § What the installer does besides fetching). A project
with no `.claude/skills/workforce` gets none.

**The same call removes what a retired release left behind, first.** Before it wires anything it runs
`heal` over the project's settings files: a workforce row whose script the distribution retired, whose
file is missing and whose install is present and whole, is removed and recorded in
`.settings-owned.json` § `hooks_removed`. A live row and a user's own row are never touched. Every
session start runs the same function (`hooks.md` § Healing), so on most trees this finds nothing.

**Project scope never receives a path under a personal config root.** The project file is shared by
every account and machine that opens the tree, so it gets the project install's
`${CLAUDE_PROJECT_DIR}` path, or, when the only install is personal and user scope does not already carry
the hook, the per-session form `${CLAUDE_CONFIG_DIR:-$HOME/.claude}/…`, which each session's shell
resolves to its own install.

**Every write is idempotent and reversible.** A hook already registered is a reported NOOP. Each write records itself in `.claude/workforce/.settings-owned.json`,
so `disband` and `/workforce hooks --remove` reverse exactly these and nothing else.

**`OPT_IN_HOOKS` is never wired here.** It has been empty since the simplification release removed
`wf-loop-guard`; a hook named in it reaches a settings file only when a human types `--wire-hook <name>`. A heal step that quietly widened the set
would be a decision the user never made, arriving through a command they ran for a different reason.

**The classifier may refuse this write, and that is the one legitimate hand-back.** When it does, surface
the single `!` command at Step 0.05 exactly as § Step 6 requires, and never as a closing to-do list.
`INV-BUDGET` counts it as a hand-back (`audit-setup.md` § The question budget).

**Under `--review`: print what would be wired and what the output style would become, and write
nothing.**

### Step 6-G — RETIRED, and the retirement is now PERFORMED (the git pre-commit pin guard)

**This step no longer installs anything, and it is no longer a no-op.** It wired a commit-time
pin-and-dependabot guard by registering `core.hooksPath`, and it did that by running `wf-pin-check
--install-hook`. That script was removed on the user's explicit marks in the simplification release
(`changes/1.30.2.md`), and `hooks.md` no longer carries the § The git pre-commit pin guard section this
step and `invariants.md` row 21 (`INV-PINS`) both pointed at. Row 21 is held RETIRED, owed by this step.

**Removing the script stopped new installs and removed the guard from no project that already had
one.** MEASURED 2026-10-10 across one workstation's projects: four repositories still had
`core.hooksPath = .claude/workforce/git-hooks` and a frozen 48 KB copy of the retired script running on
every commit — in one of them rewriting manifests inside gitignored directories and re-adding an npm
entry to `.github/dependabot.yml` each time the user removed it. A retirement nothing performs is a
record of an intention.

**What runs here now is the removal, through the heal this audit already runs** —
`wf-settings-apply --root <project> --heal`, as its own call. It shows the plan first, then runs
`--execute` under the run's own consent: running `/workforce audit` is the consent, and nothing is
asked. It is not a confirmation of Step 6-H. Step 6-H's `--wire-defaults` removes retired hook rows
from the settings file it wires, and only `--heal` runs the git half (`heal_git_hooks`):

```bash
wf-settings-apply --root <project> --heal            # DISPLAY: names what it would unwire
wf-settings-apply --root <project> --heal --execute   # the consent
```

`--heal`'s git half (`heal_git_hooks`) acts only when `core.hooksPath` is EXACTLY
`.claude/workforce/git-hooks`, which is the only value `--install-hook` ever set. A project pointing it
anywhere else — including a `.claude/workforce/maintainers/git-hooks` the project itself owns — is
never touched. Every hook that lived only in the guard directory is copied into the repository's real
hooks directory BEFORE the config is restored, so nothing stops running; the guard copy goes only when
it carries the header the removed `wf-pin-check` wrote, and any other copy goes only when it is
byte-identical to the one already in place. **It never commits.** Report the unstaged deletion to the user: until it is committed,
only this clone is healed.

**Nothing here needs typing in the ordinary case.** The same function runs at SessionStart from
`wf-heal`, so a project heals the first time anybody opens it after the scripts land (the
2026-09-07 directive, "the next use of workforce will heal the situation"). This step is where an audit
confirms it happened and reports what is still unstaged.

**The step is kept at its number rather than renumbered** so that Step 6-H and Step 6a keep the
positions every other file cites, and so a reader who finds the guard described in an older org's
records can see here what happened to it.

*Found 2026-09-09 by `wf-live`, which reads the tree and reports where a live procedure names something
that is not there. The simplification release reported healing 171 dangling references across 31 files
and missed four, of which this was one: an audit step that would have told every host to run a command
that does not exist.*

## Step 6a — Canary re-attempt (the step that keeps DEGRADED from leaving the run)

**Runs only when Step 4b returned `UNAVAILABLE`.** On `PASS`, `PASS (on record)`, or `FAIL`, the
question is already settled and this step is a no-op that prints why.

Run Step 4b's command again. Nothing is rewritten: this is the *identical* measurement, taken later,
because the causes that clear with time — a rate limit, a slow network, a busy host — are the ones the
authoring wave has given room to clear.

| Result | What this step does |
|---|---|
| `PASS` | **the `--execute` form has recorded `platform-local.md` already; restamp every handbook's `Tier ceiling:` line in place, and queue NOTHING.** The run is no longer degraded |
| `UNAVAILABLE` again | stay DEGRADED, keep the marks, and queue the rows at Step 6b, which writes `deferred.md` — **now with every attempt recorded, not one** |
| `FAIL` | the ceiling is measurably broken. Report it against every registered handbook and queue the remediation at Step 6b |

**The restamp is this run's own write, executed here rather than asked for.** It rewrites one
`Tier ceiling:` record line in place and changes no instruction in the handbook, so it is not an
amendment. It owes no second key, no re-probe and no doctrine audit, and the main session performs
it. The closing report counts the handbooks it touched. **A run that can clear its own marks and instead asks the user to clear them has
deferred a run** (`conversion-taxonomy.md` § What succession does not do).

**Print every attempt, always** — a single-attempt line and a multi-attempt line must never read the same:

```
INV-CANARY   Step 4b: attempt 1 UNAVAILABLE (timed out after 180s) · attempt 2 UNAVAILABLE (timed out after 180s)
             Step 6a: attempt 1 PASS · platform-local.md written · 13 handbooks restamped
```

**Under `--review`: attempt the measurement without `--execute`, print the outcome, write nothing** — no
`platform-local.md`, no restamp. The measurement is read-only; only its consequences write.

*Added 2026-08-04. Step 4b ran the canary at the one moment it could not succeed, and Step 7 queued
three rows — `verify`, the fixture sweep, and `amend` — asking the user to finish in another session
what a second attempt would have closed here. The record of that decision is directly overhead at Step 7:
"Found 2026-08-03 by being asked whether one audit run does all of this in one session." **It was asked,
and the answer was to queue the rows more carefully rather than to attempt the measurement again.**
Rows 1, 2, and 3 of `odyssey-alive`'s `deferred.md` are all this one gap.*

## Step 6b — Discharge the queue (before the sweep, because it is what unblocks it)

**Run `/workforce discharge --execute` (`references/procedures/discharge.md`) against the queue this
run is about to close with.** Every OPEN row is classified into exactly three outcomes — DISCHARGED,
DECIDED, or QUEUED — and a refusal that cites no shipped rule at `path:line` is not a refusal.

**Discharge drains to FIXPOINT here, and "a refinement kept for later" is not one of its outcomes.**
The loop resolves each row, re-scans for the rows its own repairs surfaced, resolves those too, and
terminates only when the queue is EMPTY but for the two survivor categories — a fix in another
repository, or a measured host limit with its attempt count. **There is no keep-the-stable-state
disposition.** A close that hands the user a menu of "optional refinements" to keep or resolve —
*"you chose to keep the stable state"* — has parked the project's own work as a standing choice,
which is the deferment queue wearing a friendlier label. A refinement this run can perform is
DISCHARGED; a preference it cannot settle is DECIDED and applied; both land in this run, and nothing
about the project's own work is carried to the next.

**It runs HERE, not at close, and the placement is the whole mechanism.** A `NOT UPHELD` invariant
aborts the sweep, and discharge is what repairs one. Placed after Step 6c it would be repairing a gate
that had already refused, which is the defect `references/invariants.md` records about itself — *"the
block was specified to print at close, the only deletion happens before close,"* a gate firing strictly
after the thing it was meant to stop. Same shape, one step later.

This is the existing split, applied to findings rather than counts: **computed and acted on before the
sweep, printed at close.** Step 7 prints the drained queue; it does not decide it.

**Every surviving `REPORT` pass finding becomes a queue row here.** An `AUTO` pass has already fixed
its findings in Step 1b, so it contributes nothing; a `REPORT` pass contributes each finding **with the
measured precision that made it REPORT** as the row's reason. Without this the finding reaches the
closing report and stops there, which is `INV-CLOSE`'s exact shape — *"a proposal narrated in the
closing report was never a row, so the queue arithmetic balances while the run hands back work in
prose."* A pass finding is a proposal about the project's own shape, and it is classified like every
other one: DISCHARGED, DECIDED, or QUEUED, with no fourth disposition.

*Added 2026-08-05. The pass catalog shipped with detection wired into Step 1b and nothing consuming it
at 6b — findings printed and stopped. That is the same handing-back the queue exists to make visible,
arriving through a new door.*

**Findings Step 7 would otherwise compute at print time are computed here instead** — the `STALE`
`CLAUDE.md` class, the permission deltas, the hook census. They are findings about a tree that this
step can still change, and a finding first computed inside the report is one nothing can act on.

**Under `--review`: classify and print, discharge nothing.** The run changed nothing to drain.

**Discharge's measurements fan out. Its writes and `org index` never overlap.**

- **Each row is re-measured by its own agent** (`procedures/discharge.md` § How the work is
  dispatched). Every re-measurement the queue owes goes out at once, in waves under the concurrent
  cap (`platform.md` fact 8), never one row after another inside one agent. A re-measurement re-runs
  the row's reproduction against the installed release and writes only
  `<run-dir>/discharge-<row-id>/OUTPUT.md`. A row carried in from an earlier run whose reproduction
  reads only the installed release and a scratch copy it makes itself needs nothing this run
  produces, so it was dispatched at Step 1 (§ Step 1, Work that needs nothing a later step
  produces). Every other row is dispatched here: one whose reproduction reads the project tree,
  because Steps 2 through 6 change that tree, and every row this run added, whatever its
  reproduction reads.
- **Each repair is its own unit.** Repairs that write different files go together, and repairs that
  write the same file go one after another (`procedures/org.md` rung 12g). A repair that amends an
  IC is handed to that IC's Lead (§ Handing a unit to a Lead).
- **The main session alone classifies the rows and writes `deferred.md`, here at Step 6b.** A
  re-measurement that returned earlier waits in its `OUTPUT.md` until then.
- **Those writes and `org index` run one after the other, never at the same time.** `org index`
  rewrites the chart, its `## Roster` included, and `/org` (`procedures/org.md` § Mode: `index`).
  Discharge writes `deferred.md` plus whatever its rows repair, and a row that hires or retires
  reaches the chart too (`hire.md`, `retire.md`). Two writers of one chart in parallel leave
  whichever finished last. A re-measurement writes neither, so it may run while `org index` does.

## Step 6c — The sweep (the only step that deletes)

**A deferred sweep is completed by `/workforce sweep`, not by re-running this command.** When a
precondition here refuses — and refusing is the gate working — everything above it succeeded and must
not be discarded to retry one step. `procedures/sweep.md` re-asserts every precondition against the
tree as it stands *then*, and finishes the one act. Queue `DEF-Q` rows against `/workforce sweep`.

**BLOCKING — that sentence begins "when a precondition here refuses", and a row may be written for no
other reason.** A `DEF-Q` row naming `/workforce sweep` carries **the precondition that must change
first**, in the cell, or it is malformed: this command's own gates and that command's are the same
gates, so a row with nothing to change names a re-run that will refuse identically
(`references/deferred.md` § Location and shape — *a row may never be discharged by re-running the
command that wrote it*, whose measured note lists `/workforce sweep` by name among five malformed
dischargers). **IF every
precondition below passes, there is no row to write — there is a deletion to perform**, and this step
performs it.

**And the ask that started this run does not scope what it must finish** — the ask scopes what a run
STARTS (`references/invariants.md` § When they are computed). A run invoked for a subset — "the
conversions and the evacuation" — that reaches this step with a marked target has *created* the
intermediate state, and finishing it is inside the ask that created it. **"You asked for something
narrower" is not a precondition and never becomes one.**

**Print `INV-SWEPT  staged N · removed N · refused N · K uncited refusals`** (`invariants.md` row 20,
specified at `procedures/sweep.md` § Reporting). It is owed on **every** run that reaches this step,
including the ones that delete nothing, and **`K > 0` is `NOT UPHELD` — which is a failure to repair in
this run, never a legitimate exit.**

*Added 2026-08-07. This step was gated at both ends and counted at neither: row 19 proved the removal
set got written, the preconditions below proved a deletion would be safe, and **nothing counted whether
one happened.** Measured that day — a run staged the superseded generator, hashed its undo, wrote "the
sweep is now unblocked", and stopped, citing the invocation's wording. Every invariant it printed was
UPHELD.*

**The removal set is every COMMITTED `T7c` row and nothing else** (`procedures/hire.md` § The journal).
A conversion wrote one only if its remainder came out empty (T7c); a removal target got one from
Step 6-S. Nothing has been unlinked. This step does it, once, after the whole org has verified.

**Print `dispositioned N · staged N · marked N` and refuse the sweep when they do not balance.** A
target the dispositions named and Step 6-S did not stage is reported by name with the step it is
missing — never folded into an empty set, and never swept on the strength of the disposition alone.

**Compute every Run Invariant FIRST** (`references/invariants.md` — that file owns the count; it is not
restated here, which is how this line came to say "ten" while the table held twelve). Every row,
including the zeroes.
**Any row that computes to `NOT UPHELD` aborts the sweep** — that is the whole reason they are computed
here rather than at close, where they are merely printed. `INV-VERIFY` (the org verified),
`INV-CENSUS` (residual zero), and `INV-HOOKS` (no dead wiring) are computed at this point and gate here.

**Then four preconditions, all asserted, any failure aborts the sweep and leaves the tree in its
two-paths-live state** — which is degraded but correct, and reversible by `disband`:

1. **`verify` passed for the whole org this run.** Not per skill — the whole org. A sweep is authorized
   by a working replacement, and "working" is an org-level property.
2. **Extraction is complete — BOTH populations.** `N of N` immutable spans **and** `M of M` embedded
   user quotes, each extracted and read back byte-exact (`conversion-taxonomy.md` § What succession
   removes). **A single short extraction in either population blocks the entire sweep**, not just that
   skill's removal.

   **A short count is not a `NOT UPHELD` row and the invariants gate will not catch it.** `INV-EMBEDDED`
   printing `40 of 96` is a *computed* count — the run measured successfully and the answer was bad.
   That is why this is a named precondition and not left to the invariants block: without it, a run
   prints an honest number directly above the deletion that number was measuring, and proceeds.

2b. **Unpaired files are excluded.** `INV-MARKERS` names the files whose markers do not balance
   (`legacy-markers.md` § Pairing is verified). **The sweep may not touch them**, and re-deriving what to
   remove from marker matches at this step would silently re-include them — an orphan opener runs a span
   to the next closer and takes the content between two blocks with it.
3. **The backup exists and verified.**
**The canary is deliberately NOT in this list, and `sweep.md`'s is not wrong for having it.** Step 4b
already gated on it *before any registration*: a `FAIL` aborted the run and never reached here, and an
`UNAVAILABLE` registered DEGRADED with every handbook marked. By this point the canary's verdict has
already decided what exists to sweep. **Standalone `/workforce sweep` must re-check it** because it runs
later — possibly days later, possibly on an upgraded harness — and its own § 4 says every precondition
is a claim about the tree *right now*.

So an `UNAVAILABLE` canary does **not** block the sweep here. That is correct rather than lax: the
canary establishes the **tier ceiling**, which governs whether an IC can spawn. **It says nothing about
whether a deletion is recoverable**, and deletion safety rests entirely on preconditions 2, 3, and 4 —
extraction complete, backup verified, `.orig` on disk and hash-matched.

*Stated 2026-08-03. The two lists differed with no explanation, and `verify.md` § Detection vs treatment
already warns what that produces: "five surfaces each carrying their own copy of the same rule is five
copies that drift apart." A reader comparing them could only conclude one was missing a check.*

4. **Every marked skill's `.orig` EXISTS ON DISK and hashes to its recorded `prior-sha`** — checked
   against the filesystem by `wf-conform`, never against the journal alone. **"Marked" is the `T7c`
   row; the `.orig` it is checked against comes from that target's `T7` (a conversion) or `T7s` (a
   removal), and for a `T7s` target the staged artifact is the whole directory.**

   *This read "recorded and hashed **in the journal**" until 2026-08-03, which is a gate reading the
   journal to check a claim the journal makes about itself. Measured the same day on
   `apps-odyssey-alive`: row 101 marked `skill-builder` at T7, status COMMITTED, `prior-sha` reading
   `see .orig`, and **zero `.orig` files on disk**. A pointer is not a hash and cannot be compared
   against anything. **The sweep is the only command that deletes and `.orig` is its only single-file
   undo**, so the one precondition standing between a deletion and an unrecoverable one could not tell
   an undo that existed from a sentence saying one did.*

   **A `prior-sha` that is not 64 hex characters fails this precondition** regardless of what the file
   on disk looks like. An aggregate row that marks a class of edits rather than one skill — a path cell
   naming no skill directory — is exempt and says so: its undo is the backup.

Then, in order:

| | Removed | Kept |
|---|---|---|
| marked skills | **only the blocks that moved** — every `RULE` and `DIRECTIVE-STATEMENT` span now living in a handbook | the `SKILL.md` itself, carrying its `MECHANISM` blocks; plus `references/`, `scripts/`, `hooks/`, and every dataset — **untouched, paths unchanged** |
| predecessor scaffolding | marker-matched embeds, annotations, gates, sidecars, sentinels | anything matching no marker → **quarantined to the report** |
| the superseded generator | itself — **staged at Step 6-S, marked at T7c, or it is not in this table at runtime** | the working machinery it wrote, relocated first (`sweep.md` § Procedure step 5) |

**The sweep REDUCES a converted skill; it deletes one only when nothing invocable remains**
(`conversion-taxonomy.md` § The remainder test). Removing the `SKILL.md` wholesale destroys the one-off
entry point for that capability and takes the employees' own access with it, since an employee reaches a
capability by invoking the skill.

**Reduction is subtractive and it happens HERE, not later.** The blocks that became handbook text are
deleted in this step. A skill left holding a workflow an employee now owns is two live copies of one
job, and they drift on the first amendment.

**Delete the `SKILL.md` only when the remainder is a pointer** — no command, no script call, no dataset
access, nothing but a redirect to the employee. That is a stub, and § Nothing is left behind forbids it.

**A skill directory that still holds datasets, scripts, or hooks is never removed.** The directory
continues to exist as the data skill's home, and its `SKILL.md` is the only sanctioned path to that data
(`data-skills.md` § The gateway survives every optimisation). Removing a directory because its
instruction file left would take the data with it, which is the one outcome the whole design is built to
prevent — and removing the gateway while keeping the files is the quieter version of the same failure.

### After the sweep

- **Rewrite dangling references — and this is a procedure, not a sentence.** Any surviving skill that
  named a removed command gets that reference stripped. A gate telling a reader to invoke something
  deleted is worse than no gate.

  **Count the survivors with the detector, on every audit that reaches Step 6c, including one that swept
  nothing this run:**

  ```
  wf-remainder --root ${CLAUDE_PROJECT_DIR} --swept-refs
  ```

  The swept set comes from every COMMITTED `T8` sweep row in the conversion journal, not only this run's.
  That is what lets a re-audit heal residue an earlier sweep left behind. The scan covers `.claude/`
  skills, agents, hooks and scripts. It looks for the swept skill's command (`/<name>`) and for its
  directory path (`.claude/skills/<name>/…`) where that path no longer exists. Each row names its
  disposition. `LIVE` is rewritten by the table below. `USER-SPAN` is reported and never edited.
  `SHIPPED` is the distribution's own file, which `update` would overwrite, so it is reported for the
  maintainer and not edited here. `RECORD` is history inside a data skill's record, and a record body
  is never edited, so it is reported and left. Run it before the rewrite and again after. Its `swept refs` line is
  the before-and-after count this section requires, and **the step is not finished while it exits 1**,
  which it does on any `LIVE` row.

  *Added 2026-09-14. A peer host swept `skill-builder` on 2026-08-10, and four audits later seven live
  instructions still named it: two hook messages, three paths into its deleted `references/`, and a
  `SKILL.md` naming one of its commands. This section already required the rewrite, but nothing counted
  what survived, and `--dead-scripts` and `wf-conform` read clean on every run.*

  **A REDUCED skill points at its own moved sections, and this case is new.** Under the old rule the
  whole `SKILL.md` was deleted, so an intra-skill dangling reference could not exist; reduction creates
  it. Measured on a sandbox reduction of `invest`, 2026-08-01: the reduced skill kept
  *"See § News Gather"* — a section that had just become handbook content, in a paragraph that itself
  correctly stayed as `MECHANISM`.

  So the sweep rewrites **two** populations, not one: references to removed *commands*, and references
  to *sections that moved into a handbook*. The second resolves to the employee that now owns it —
  "see § News Gather" becomes "the news-gather step is owned by `<employee>`" — never to a heading that
  is no longer there. **A reduced skill whose cross-references still point at its own deleted sections
  reads as corrupt to the next person who opens it**, and it is the most likely first impression of the
  whole design.

  **Measured on the first sweep ever run: removing ONE `SKILL.md` left 16 surviving files naming the
  removed command.** At that scale "stripped" has to say what it removes, because the choices are not
  equivalent:

  | The reference sits in | Strip |
  |---|---|
  | a machine-owned marker block whose whole purpose was that command | **the whole block**, markers included |
  | a sentence inside otherwise-live prose | **the clause**, leaving the sentence grammatical — never the paragraph |
  | an immutable user span | **nothing.** Report it; the user's words are not edited to tidy up after a sweep |
  | a `references/` file the sweep kept | same rules — kept files are not exempt, and they are where most of the 16 were |

  **Report the count before and after.** A sweep that removed one file and left sixteen dangling
  pointers has produced exactly the residue the no-residue directive forbids, and the only way that is
  visible is a number.
- **Re-run the hook census** and print **`INV-HOOKS`**. Dead wiring must be **zero**; a nonzero count means a relocation in Step 6
  did not rewrite its registration.
- **Report as counts**: skills swept, scaffolding blocks removed by marker class, blocks extracted
  against blocks censused, quarantined items. **Never a bare "clean"** — a sweep that cannot state its
  coverage is not evidence that anything was swept.

## Step 6d — Reap this run's own teammates (hygiene, NEVER a gate)

**Once their results are committed to disk, the run `TaskStop`s the teammates IT spawned this
run** — the org-design panel, the handbook authors, and the cold-read probes — so it does not
leave a roster of idle-but-addressable agents behind. Results first, teardown second: a panel
brief on disk, a handbook returned and registered, a probe verdict written under
`.claude/workforce/work/<run-id>/` — then, and only then, the spawn that produced it is reaped.

**This is CLEANUP, and it is NEVER a gate, a precondition, or a blocking step. A run that
cannot reap still succeeds.** A `TaskStop` that fails or is unavailable is reported and stepped
past; nothing about the audit's outcome depends on it. IF reaping is ever the stated reason a
run stops, defers, or reports DEGRADED → STOP: it is hygiene, and hygiene never blocks a run.

**Reap ONLY teammates THIS run spawned** — the ones this run recorded in its own spawn ledger,
the `.spawn` edge records written before every dispatch (`references/staging.md`). A pre-existing
or adopted agent belongs to the user and is NEVER reaped by an audit that merely ran alongside it.

**What it does NOT buy, stated so no later reader turns it into a landmine:**

- **It does not refund the session cap.** `platform.md` fact 8 counts a subagent at creation;
  reaping a completed one refunds nothing against the session's subagent total. Fact 8 is a
  `REPEAT OFFENDER` that has twice become a blocking check, so this step MUST NEVER be wired to
  a cap count — it frees no budget.
- **It does not free a concurrent slot.** Whether a COMPLETED teammate still holds a concurrent
  slot after finishing is UNMEASURED, and this step claims nothing about it. Never justify the
  teardown by a slot it may not free.

**The justification is exactly two things and no more:** removing idle-teammate clutter from
the user's roster, and removing the ambiguity that produced the false-death misread § Step 5
guards against — **a run that reaps its own teammates deliberately means a LATER empty listing
is the EXPECTED consequence of teardown, not evidence that a mid-flight teammate died**
(`references/staging.md` § Liveness is confirmed by the artifact).

## Step 7 — Close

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

**`INV-DEFERRED` is among them** (`references/deferred.md`): rows carried in, discharged, added, and
AGED, with the arithmetic balanced against the queue on disk. An audit that adds work to a backlog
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
| **DECIDED** | it turns on a preference no evidence in the project can settle — put in the **one consolidated prompt**, then **applied in this run**. Never printed as a question the user must come back to |
| **QUEUED** | **only** another repository, or a **measured host limit with its attempt count** — and a settings/frontmatter write the self-modification classifier refused is NOT a host limit (`deferred.md`): it is DISCHARGED by the emitted `! wf-settings-apply` command, never queued |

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
is about to name a command for the user to run → STOP and run it**, unless a precondition refused, a
row is `NOT UPHELD`, or this is `--review`. The ask scopes what a run STARTS, never what it finishes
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
  § Evacuation). The only thing that may remain for the human is the ONE classifier-refused write, as a
  single `!` command **surfaced at Step 0.05**, not deferred to the close.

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
the rows printed here are the residue: a fix in another repository, or a measured host limit with its
attempt count. Two categories, and `deferred.md` owns the list — it is not restated here.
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
`.claude/workforce/telemetry/<run-id>.jsonl`, in the schema `procedures/org.md`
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

---

## `--quick`

Frontmatter validity, chart-vs-disk drift, budget arithmetic, restated-constant scan. No questions,
no conversions, no panels. Mechanical findings are fixed; anything requiring judgment is reported.

Where these overlap `verify`, **`verify.md` is the definition** — `--quick` runs a subset of it and does
not maintain its own copy of the rules.

## `--review` — report, then offer to apply

`--review` writes nothing. That is the point, and it is also where it ends short: a plan the user agrees
with still leaves them to re-run the whole audit to get it.

**Close a `--review` run by naming the one command that applies exactly what was just shown**, and state
plainly what would change. `/doctor` reports and then offers "press `f` to have Claude fix reported
issues" — diagnosis and remedy in one surface, with the gesture separate from the diagnosis so consent
stays explicit.

This is the middle setting the command surface was missing. `audit` auto-executes; `--review` writes
nothing at all. Between them belongs *show me, then do it* — and it costs no question, because the
offer comes after the work is displayed rather than before it is done.
