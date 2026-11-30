# audit — Step 1: survey the project, and Step 1a: the mode fork

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** the project: `CLAUDE.md`, the repository shape, the package manifests, the build and
  test tooling, git history, the README and docs, `.claude/skills/*/SKILL.md`,
  `.claude/agents/**/*.md`, any chart and personnel ledger, `.censusignore`, `deferred.md`, and the
  recruiting dossiers under `.claude/workforce/recruiting/`. It reads them
  through `wf-census`, `wf-context`, `wf-claude-md` and `wf-memory --scan`. It also reads Step 0's
  outcome lines.
- **Writes:** nothing in the project, except `.claude/workforce/charter.md` on a CHARTER-FIRST run
  (Step 1a item 2). Each early dispatch below writes one file of its own, and the main session
  writes its `.spawn` edge just before its spawn.
- **Waits for:** Steps 0 through 0.9 (`step-0-setup-gates.md`).
- **Runs beside it:** the work dispatched under "Work that needs nothing a later step produces". On
  a re-audit that is the Step 5c research, one pass per role slug, each writing
  `.claude/workforce/recruiting/<role-slug>.md`. It is also each carried-in `deferred.md` row whose
  reproduction reads only the installed release and a scratch copy it makes itself, each writing
  `<run-dir>/discharge-<row-id>/OUTPUT.md`. Those run beside Steps 1a through 5. Step 5c and Step
  6b read their results, and each waits there for one still out.
- **Asks the user:** the charter question, on a CHARTER-FIRST project only. It counts as the
  seventh setup question (`audit-setup.md` § The question budget). Nothing else.
- **Owes the release gate:** nothing.
- **Settled here:** every carried-in row whose reproduction reads only the installed release and its
  own scratch copy is dispatched here. None has its answer in hand at Step 1, because a carried-in
  row closes only on a re-measurement against the installed release (`procedures/discharge.md`
  § How the work is dispatched defines "in hand").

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

**Work that reads only what exists before Step 1 is dispatched right after the survey's Gather
list completes, and runs beside Steps 1a through 5.** The main session dispatches each item as a plain subagent
that writes only its own file, each with its `.spawn` edge (`procedures/org.md` rung 1a), in waves under the concurrent cap (`platform.md` fact 8), which every
other wave in flight shares:

- **On a re-audit, the Step 5c research.** It needs each existing employee's role slug and that
  role's dossier at `.claude/workforce/recruiting/<role-slug>.md`, and both exist before the run.
  Dispatch one pass per role slug whose dossier is seed, stale or absent (`recruiter.md` § Cache and
  freshness), under Step 5c's rules. A role that Step 2 adds or renames is researched when Step 2
  settles it.
- **The re-measurement of each `deferred.md` row carried in from an earlier run whose reproduction
  reads only the installed release and a scratch copy it makes itself** (`step-6b-discharge.md`).

Each edge closes when its subagent returns (`procedures/org.md` clause 6g), not at the step that
consumes the result. The step that consumes a result reads it when the run gets there, and waits
there for one still out.
Under `--review` none of this is dispatched, because `--review` writes nothing (`modes.md`): Step 6b
prints `would re-measure` for those rows instead (`step-6b-discharge.md`, Settled here).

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
