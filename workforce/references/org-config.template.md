# Org Config

<!-- SHIPPED TEMPLATE. `audit` instantiates this once into
     ${CLAUDE_PROJECT_DIR}/.claude/workforce/org-config.md and NEVER clobbers that copy.
     This template is refreshed on every `/workforce update`; your project copy is not.
     Reason it is not a `keep`-flagged file inside the skill: the skill may be installed at user
     scope, where one in-skill config would be shared by every project on the machine. See
     references/scopes.md. -->

This is **your** file. Edit it freely — model IDs, department names, caps. The audit reads it and
writes back only the values you chose in its setup questions. Those values are the Budget Receipt, the
lane assignments, and the caps — never the **statics pool**, which the audit reads only from § Model
statics of the shipped template. A project's `org-config.md` never defines the pool; a legacy `## Model
statics` section left inside one by an older instantiation is reported as stale and read past, with the
pool taken from the template regardless (§ Model statics).

---

<!-- origin: user | modifiable: true | user-editable mapping -->
## Model statics — the pool the model budget proposes from

**These are the only IDs `audit` and `model-map` may propose.** Anything else reaches a config by the
user typing it into the budget's "Other" field. Refreshed on every release (`version.md` step 2) — they
go stale between releases, and there is no discovery ladder.

**The statics pool lives only here, in the shipped template.** `audit` and `model-map` read the four
statics from this section and from nowhere else; a project's instantiated `org-config.md` records chosen
values, not the pool, and carries no `## Model statics` section of its own. If a project's `org-config.md`
still carries a `## Model statics` heading — a legacy artifact from an older instantiation that copied the
pool in — the pool is **read from this template, never from that stale copy**, and the run reports the
embedded section as a stale legacy artifact. The never-clobber rule holds: the stale section is reported,
never rewritten or deleted, because the project file is the user's. Reading the pool from a co-located
stale copy is exactly how a re-audited project once proposed the pre-`claude-sonnet-5` four.

| # | Model ID | Context | Max output | Notes |
|---|---|---|---|---|
| 1 | `claude-fable-5-2` | 1M | 128K | the most capable model, priced above the Opus tier ($8/$40). The session advisor's pick (§ Session advisor), its shipped default as well as its recommendation. Recommended for no lane |
| 2 | `claude-opus-4-8` | 1M | 128K | an earlier Opus ($5/$25). Recommended for no lane: it stays in the pool because projects audited from 2026-09-09 to 2026-12-21 recorded it for both analytical tiers |
| 3 | `claude-opus-5-6` | 1M | 128K | the current Opus ($4/$20); commits and drives, and sees what it judges. **Recommended for code** and **Recommended for creative-visual** (graphics & frontend design) |
| 4 | `claude-sonnet-5-6` | 1M | 128K | the current Sonnet, and the cheapest row in this pool ($2/$10). **Recommended for analytical Lead** (agents that coordinate), **Recommended for analytical IC** (agents that do the work) and **Recommended for creative-text** (writing & copy) |

**One row may be recommended for several lanes.** Row 4 (`claude-sonnet-5-6`) carries three `Recommended for`
annotations — both analytical tiers and creative-text — and row 3 (`claude-opus-5-6`) carries two, code
and creative-visual. Both budget emitters read every annotation a row carries; a lane is never
recommended twice, but a model may be recommended for as many lanes as its Notes cell names.

**No recommendation currently sits outside the pool, and the path that allows one still works.** An
out-of-pool recommendation is a `Recommended for <lane>` annotation on a PROSE line of this section,
beside a backticked ID that is not a table row, which the budget call offers as that lane's LEADING
first-class option, never relegated to the hand-typed "Other" field. To fit the four-option cap it drops
the cheapest pool model from that lane's slate only, positionally from the cheap end and never by ID. It
was last exercised before 2026-09-02, when the creative-visual pick was priced above every pool row; the
frontier model now heads the table, so nothing needs the path today. The mechanism stays, and
`creative-visual` remains the one lane sanctioned to use it, for the next frontier model that outprices
the pool. Such an annotation lives HERE,
in § Model statics: the picker is derived from this section and from nowhere the question cannot see,
so the budget and this table can never drift.

**Ordered by cost, most expensive first, and presented in that order every time** (`claude-fable-5-2`
is the `$8/$40` tier and sits first; `claude-opus-4-8` is `$5/$25`; `claude-opus-5-6` is `$4/$20`;
`claude-sonnet-5-6` is `$2/$10` and is the cheapest row, so it sits last). **The 2026-09-22 and
2026-12-21 revisions both reordered this table** — read the order, not the row number, when you need
to know what a lane costs. The blank "Other" field
accepts any model ID typed by hand — this is how a project reaches a model not in the four, e.g.
`claude-haiku-4-5` for high-volume mechanical ICs ($1/$5, 200K/64K, **and note it does not accept an
effort setting**), `claude-opus-5-5` ($4/$20), the code pick between 2026-09-22 and 2026-12-21,
`claude-opus-4-6` ($5/$25), the creative-text pick until 2026-12-21, `claude-opus-5` ($5/$25), the
code pick this pool carried between 2026-09-05 and 2026-09-22, or `claude-fable-5-1` ($10/$50), the
row-1 frontier model between 2026-09-02 and 2026-11-09, now a legacy model the API still serves.

**A recommendation is a label, never a position.** Mark the recommended model where the cost order
already puts it; it is never promoted to the top of the list. This deliberately overrides the host
convention that a recommended option leads the list, because here the order carries information of its
own: a reader pricing a choice needs the list ranked by cost and by nothing else. Promoting one option
to surface it destroys that ranking for every object that shares the pool — and the pool is shared by
all the lane objects (the `workforce-advisor` agent's cell takes the pick row 1 names for it, § Session
advisor, and no question offers it).

**A recommendation is not a default either.** The DEFAULT is the model a lane runs before anyone has
answered the budget: the cell in § The four lanes (the advisor's in § Session advisor). It is what a
project that has never been audited runs on, what `wf-model-lanes --lineup` reports to anyone writing an
agent or skill there, and what the budget marks `(default)` on a first run. The RECOMMENDATION is the
Notes-column label above. **Since 2026-12-21 the two name the same model on every lane and on the
session advisor**, so a first run marks each object's one model `(recommended)` and nothing reads
`(default)`. The two stay separate concepts, and the two-label rendering for an object whose default
and recommendation differ (`audit-setup.md` § What "pre-selected" means on screen) is kept for a
template that separates them again; as shipped it is not exercised.

*User decision, 2026-11-05, superseded for the advisor on 2026-12-21 (creative-visual no longer uses
Fable at all): "not everybody is going to have an Anthropic Ultra account. So I can't have
Fable as a default for the Workforce system, but I still want it to be the default recommended for the
advisor and visual work … for the default models used for any project that hasn't been audited I would
change in that default model from Fable to Opus 5.5." And: "This would allow the proper model selections
to happen for people building skills and agents prior to even running an audit."* The second half
still holds: the shipped defaults are what `--lineup` shows before any audit.

*User decision, 2026-12-21, which supersedes it: "please make the current changes, all these models
should be the default and recommended option: Agents that coordinate: claude-sonnet-5-6, Agents that do
the work: claude-sonnet-5-6, Code: claude-opus-5-6, Writing & Copy: claude-sonnet-5-6, Graphics &
Frontend: claude-opus-5-6, Advisor: claude-fable-5-2".* The advisor therefore ships on Fable, as the
`workforce-advisor` agent's pin. No release writes a model into anyone's `advisorModel` settings key:
since 1.118.0 no question sets it, and workforce removes it once that agent is installed (§ Session
advisor).

*The per-lane recommendations were reviewed against published third-party benchmarks (SWE-bench,
Terminal-Bench, and the Anthropic model reference) on 2026-08-17, and again against the Anthropic model
reference on 2026-09-02, when `claude-fable-5-1` shipped. That review moved **creative-visual** and the
**session advisor** onto `claude-fable-5-1` (the most capable widely released model, and the one whose
lower effort rungs are documented to match or beat prior models' higher ones). Both recommendations
stayed on Fable when it moved from 5.1 to `claude-fable-5-2` on 2026-11-09 (the revision recorded
below). From 2026-11-05 to 2026-12-21 neither was the shipped default. Since 2026-12-21 creative-visual
is recommended `claude-opus-5-6`, the advisor's Fable recommendation is also its shipped default, and
creative-text moved from `claude-opus-4-6` to `claude-sonnet-5-6` (the 2026-12-21 revision, below).*

***The 2026-09-05 revision is a user decision, not a benchmark re-read, and is recorded as one.** It set
three picks by directive — advisor `claude-fable-5-1`, code `claude-opus-5`, analytical Lead
`claude-opus-5` — which returned `claude-opus-5` to the pool in place of `claude-opus-4-8` and moved
**code** off the frontier model. The pool's cost order did not move: the two Opus rows are the same
`$5/$25` tier, so the swap is row-for-row and price-neutral, and only the pricier `claude-fable-5-1`
losing the code lane changes what a code employee costs. What WAS verified against the Anthropic model
reference that day (the `claude-api` skill, cached 2026-06-24) is the arithmetic the rest of this section
depends on: `claude-opus-5` at $5/$25 with the full five-rung ladder, and `claude-sonnet-5` at $2/$10 —
the latter correcting a stale `$3/$15` this file had carried, which understated the IC lane's saving as
~40% when it is ~60%. The analytical lane's tier split outlived this revision by four days: **since
2026-09-09 both tiers run one model** (`claude-opus-4-8` until 2026-12-21, `claude-sonnet-5-6` since)
and the split is carried by `effort` alone — `high` for
the **Lead**, whose mistakes are inherited by every IC beneath it, `medium` for the **IC**, the wide
fan-out wave. **The arithmetic above is the record of what
was verified that day and is deliberately left standing; the ~60% IC-over-Lead saving it describes is
gone.** Both tiers run one model, so they are price-neutral and effort is the only lever between them
(§ Analytical). A directive is not a measurement of THIS project's work either — treat the picks
as the user's defaults, not a certificate. Edit the Notes column when that changes; the budget question
reads these cells and has no other source.*

***The 2026-09-22 revision is also a user decision.** It moved the Opus row and the **code** lane to
`claude-opus-5-5`, replacing `claude-opus-5`, which left the pool and is now reachable only by hand
through "Other". **Unlike the swap above, this one is not price-neutral, and it reordered the table.**
Verified that day against the Anthropic model reference (the `claude-api` skill, cached 2026-06-24):
`claude-opus-5-5` is **$4/$20**, 1M context, 128K max output, and accepts all five effort rungs `low`
through `max`. At $4/$20 against `claude-opus-5`'s $5/$25 it is the cheapest row in the pool, so the
Opus row fell from 2 to 4 — below both `$5/$25` rows — and a code employee costs about 20% less per
token than it did. **One behavior does not carry over: this model's effort default is `medium`, not
`high`** (`references/platform.md` fact 12c, read 2026-09-22). The `high` this file recommends for
`code` is unchanged, but it is now a deliberate raise rather than a restatement of the API default —
§ Effort statics carries that distinction.*

***The 2026-11-09 revision is a user decision.** User request (`/workforce dev`): *"I'd like to change
all Fable 5.1 references in model selection to Fable 5.2"*. Row 1 and both recommendations it carries,
creative-visual and the session advisor, moved from `claude-fable-5-1` to `claude-fable-5-2`. The
shipped defaults did not move that day: they stayed `claude-opus-5-5`. Verified that day against the Anthropic
models overview and the Fable 5.2 model page: `claude-fable-5-2` is **$8/$40**, 1M context, 128K max
output, adaptive thinking always on, API effort default `high`, and it needs 30-day retention (no
ZDR). The docs now list `claude-fable-5-1` under legacy models that are still available. At $8/$40 the
row still costs more than every other row in the pool, so the cost order did not change. A project
that recorded `claude-fable-5-1` is moved to `claude-fable-5-2` once, at its next session, and told so
(§ Superseded models, below). User decision, 2026-11-09: *"Move them to 5.2 … Their next workforce
session moves every 5.1 choice to 5.2 and says so, with no audit needed. Fable 5.2 is cheaper and
newer, and a project can still pick 5.1 by hand afterward."**

***The 2026-12-21 revision is a user decision.** It makes every shipped default its recommendation*
(the quote is under *A recommendation is not a default either*, above): analytical Lead and IC
`claude-sonnet-5-6`, code `claude-opus-5-6`, creative-text `claude-sonnet-5-6`, creative-visual
`claude-opus-5-6`, the session advisor `claude-fable-5-2`. The effort rungs did not move: Lead `high`,
IC `medium`, creative-text `medium`, creative-visual `medium`, code `high`, and the advisor has none.
*The pool went from Fable 5.2, Opus 4.8, Opus 4.6 and Opus 5.5 to Fable 5.2, Opus 4.8, Opus 5.6 and
Sonnet 5.6, in cost order. `claude-opus-4-8` stays, recommended for nothing, because it is what projects
audited before this date recorded for both analytical tiers. `claude-opus-4-6` and `claude-opus-5-5`
left the pool and stay reachable through "Other". **No row was added to § Superseded models:** the
request named new defaults, not a move of what projects had already chosen, so a project that recorded
`claude-opus-4-6` or `claude-opus-5-5` keeps it, and its next budget shows it `(current — not in the
pool)`, one click to keep (`audit-setup.md` § What "pre-selected" means on screen). Read that day from
the Anthropic models overview (https://platform.claude.com/docs/en/models/overview) and effort page
(https://platform.claude.com/docs/en/build-with-claude/effort), **DOCUMENTED and not measured on this
host**: `claude-opus-5-6` is **$4/$20**, `claude-sonnet-5-6` is **$2/$10**; both have 1M context,
128K max output, all five effort rungs, API effort default `medium`, and adaptive thinking always on
(`references/platform.md` facts 12c and 12d). The effort page says Opus 5.6's levels are calibrated
differently from Opus 5.5's, so the rungs this file kept were not re-measured on the new models, and
the overview says to check data retention requirements before choosing Opus 5.6 or Fable 5.2 under
zero data retention. What a lane costs per token: both analytical tiers and creative-text fell from
$5/$25 to $2/$10; code and creative-visual stay $4/$20 (creative-visual's recommendation fell from
Fable's $8/$40); the advisor's shipped default rose from $4/$20 to $8/$40.*

### Superseded models — the map a recorded choice is moved by

**One row per model the pool replaced with a successor.** It is not part of the pool: no ID here is
offered by any budget question, and the pool's `#` table above is the only list of what is offered.
A project that recorded a superseded ID is moved to its successor once, and is told so in one line per
moved value. A row is added when a release decides that recorded choices of a retired pool row move to
its successor; that is the whole procedure, and no script needs editing. A pool row retired without
that decision adds no row, and projects keep what they recorded (the 2026-12-21 revision, above).

| Superseded | Successor | Since | Why |
|---|---|---|---|
| `claude-fable-5-1` | `claude-fable-5-2` | 2026-11-09 | row 1 moved to Fable 5.2; 5.1 is a legacy model the API still serves |

**What is moved.** Everywhere a project records a model choice: every table row and every
`advisorModel:` line of `.claude/workforce/org-config.md` (never prose, never a section whose heading
names `statics`, never a fenced block); and the `model:` line of every model-pinned file
`wf-model-lanes` enumerates (`.claude/agents/**`, a symlinked one written through its link,
`.claude/skills/*/agents/*/AGENT.md`, `.claude/skills/*/SKILL.md`). **The settings key `advisorModel` is
not moved**, at project or user scope: since 1.118.0 it is removed once `workforce-advisor` is installed
(§ Session advisor), and a second mechanism moving it would race that one. A shipped file, a file that
resolves outside the project, and a project whose `.claude` is the personal config root are never
written by the project heal. History is not a choice and is not moved: personnel records, work directories,
and staged drafts keep the ID they recorded. `org-chart.md` is a rendering of the frontmatter, and the
next `org index` re-renders it.

**Once per project, so a hand re-pick stands.** `.claude/workforce/.models-superseded.json` records each
superseded ID this project has been moved off, and the date. An ID recorded there is never moved again
in this project, so a user who picks `claude-fable-5-1` by hand afterward keeps it. The ID is recorded
only when every value it was found in moved and re-read correctly; a refused or failed write leaves it
unrecorded, so the next session tries again and says so. Only a project with a `.claude/workforce/`
directory is moved, because only an org has recorded a choice.

**Three paths, no command typed** (SKILL.md § Directives, 2026-09-07): `wf-heal` at every session start;
`audit` before its first budget question (`audit-setup.md` § Step 0.4); and `wf-settings-apply --heal`,
which `verify` § Hook wiring and `audit` Step 6-G already run. `wf-model-lanes --check` (`verify`
§ MODEL-DRIFT) reports a superseded ID still recorded: `SUPERSEDED` (not yet moved, exit 1) or
`SUPERSEDED-KEPT` (picked again by hand after the move, reported, not a failure). `wf-model-lanes
--heal-superseded [--execute]` is the producer every path calls.

Use the full official model ID. Never an alias, never a date suffix on the IDs above.

### Short names — what the Agent tool's `model` argument accepts

**The one place a full ID is not used.** A spawn's own `model` argument takes only these four short
names; a full ID there is refused by the host's schema check (`references/platform.md` fact 12e). The
spawn hook (`procedures/hooks.md` § Models at the spawn) reads this table to turn a lane's model into
the name it may set. **A short name runs one model and no other**, so a lane recorded on an ID that is
not in the `Runs` column, such as `claude-opus-4-8`, has no short name and its spawns are left alone:
`opus` would run Opus 5.6 there. Re-measure every row when the pool changes.

| Short name | Runs | Measured |
|---|---|---|
| `sonnet` | `claude-sonnet-5-6` | 2026-12-21, Claude Code 2.1.354 |
| `opus` | `claude-opus-5-6` | 2026-12-21, Claude Code 2.1.354 |
| `fable` | `claude-fable-5-2` | 2026-12-21, Claude Code 2.1.354 |
| `haiku` | `claude-haiku-5-5` | 2026-12-21, Claude Code 2.1.354 |

### Shipped agents — each one's lane

**Every shipped agent that pins a model, and the lane its pin follows** (`advisor` is the seat in
§ Session advisor). The `workforce-*` agents are
the generic employee for a lane in a project that has not hired one: `install` and `update` register
them in the `agents/` directory of the scope they install to, so a personal install puts them in every
project with no audit. A project's own employee wins wherever its description fits. The pins are full
IDs in each file's frontmatter, and `wf-model-lanes --shipped-pins` exits 1 when one differs from its
lane above, when a file is missing, or when a shipped agent pins a model and has no row here
(`version.md` § Release checklist).

**Two kinds of file are never written over.** An agent of the same name that the installer did not
write stays as it is. And deleting a `workforce-*` agent file declines that agent: the install record
still names it, so `update` leaves it deleted. To take one back, create an empty file of that name
(`touch ~/.claude/agents/workforce-designer.md`) and run `/workforce update`.

| Agent | Lane | Definition |
|---|---|---|
| `workforce-lead` | analytical-lead | `agents/workforce-lead/AGENT.md` |
| `workforce-worker` | analytical-ic | `agents/workforce-worker/AGENT.md` |
| `workforce-writer` | creative-text | `agents/workforce-writer/AGENT.md` |
| `workforce-designer` | creative-visual | `agents/workforce-designer/AGENT.md` |
| `workforce-coder` | code | `agents/workforce-coder/AGENT.md` |
| `workforce-advisor` | advisor | `agents/workforce-advisor/AGENT.md` |
| `code-design-advisor` | code | `skills/code-evaluator/agents/code-design-advisor/AGENT.md` |
| `deadcode-gardener` | code | `skills/code-evaluator/agents/deadcode-gardener/AGENT.md` |

## Effort statics — the ladder the effort budget proposes from

The rungs are `max`, `xhigh`, `high`, `medium`, `low` (`references/platform.md` fact 12b — DOCUMENTED
and unverified, and availability varies by model, so offer only rungs the selected model supports and
never invent one).

**Ordered by cost, most expensive first, and presented in that order every time** — the same rule as the
model pool, and for a sharper reason: the two budget questions render back to back, so a reader who has
just learned that the top of one list is the expensive end must not have to unlearn it one question
later. Two lists ordered by opposite conventions are worse than either convention chosen consistently.

**The label rule above applies here unchanged.** The recommended rung is marked where the ladder puts it
and is never promoted to the top.

There is no "Other" rung. The ladder is the whole set the harness accepts, so a hand-typed value could
only be a rung already offered or one that does not exist.

**The effort budget marks its recommended rung exactly as the model budget marks its recommended model** —
`(recommended)` appended to the lane's rung where the cost order puts it, never promoted to the top
(`references/audit-setup.md` § Step 0.4b). The recommendation per lane:

| Lane (canonical) | Recommended effort |
|---|---|
| `analytical · Lead` | `high` |
| `analytical · IC` | `medium` |
| `creative-text` | `medium` |
| `creative-visual` | `medium` |
| `code` | `high` |

**Both creative lanes recommend `medium` deliberately, so generative work does not start at high token
cost.** Because the recommended rung is the forced first-run default (INV-BUDGET), that recommendation is
the cost lever: `medium` is a deliberate floor a re-audit must not silently ratchet upward, and neither
creative lane is ever recommended `high`, `xhigh`, or `max`. For `creative-visual`, whose
`claude-opus-5-6` spans the full ladder (`platform.md` fact 12c), and `creative-text`, whose
`claude-sonnet-5-6` does too (fact 12d), the higher rungs are opt-in cost the user chooses, never the
starting point. `code` spans the same full ladder on `claude-opus-5-6` (fact 12c again) and starts at
`high` for the reason § Code gives.

**Why these rungs are the cost-effective ones for this pool (the receipt).** Read 2026-09-02 from the
Anthropic model reference's measured effort curves (the `claude-api` skill, § Effort and budgets, cached
2026-06-24). On knowledge and generative work the curve is nearly flat: `medium` matched the default's
accuracy at 70–85% of its cost, and the default bought nothing measurable over `medium` on any benchmark
measured, so `creative-visual` and `creative-text` sit at `medium`. On long-horizon coding the curve is
steep: `medium` gave up about 2 points of pass rate for half the cost and `low` about 8 for a quarter, and
a weak patch ships a bug the check must then catch, so `code` sits at `high`, which is
the reference's own stated minimum for intelligence-sensitive work (`xhigh`/`max` only
where an eval shows a quality difference). **On `claude-opus-5-6` that `high` is a deliberate raise, not
a restatement of the platform.** This model's effort default is `medium` (`references/platform.md` fact
12c, read 2026-12-21), as was `claude-opus-5-5`'s, the pick from 2026-09-22 to 2026-12-21 — one rung
below the `claude-opus-5` this lane ran until 2026-09-22, whose default WAS `high`, which is why the
sentence above no longer calls `high` the API default. The rung the budget recommends did not move;
what moved is that leaving the field unset lands a rung lower. The same holds for the analytical
Lead's `high` on `claude-sonnet-5-6`, whose default is also `medium` (fact 12d). **These curves were
read for earlier models.** The effort page says Opus 5.6's levels are calibrated differently from
Opus 5.5's, and no curve has been read for Opus 5.6 or Sonnet 5.6, so the rungs kept on 2026-12-21
are carried over, not re-derived.
The Leads' `high` and the ICs' `medium` are the spawn-count argument in § The
four lanes. The advisor takes no budget rung: the `workforce-advisor` agent's effort is its own cell in
§ Session advisor, and no question sets it. Re-read the curves when the pool changes; they are per-model and per-workload.

**Availability is not uniform, and the budget offers only rungs the lane's selected model supports.**
Every model in this pool accepts all five rungs — `claude-sonnet-5-6` (both analytical tiers and
creative-text), `claude-opus-5-6` (code and creative-visual), `claude-opus-4-8`, and `claude-fable-5-2`
(the advisor, which no budget question offers) — so the budget offers the four nearest each lane's recommendation:
for a `medium` lane (analytical IC, creative-text, creative-visual) that is `xhigh`/`high`/`medium`/`low`,
dropping the far `max` end; for a `high` lane (analytical Lead, code) it is `max`/`xhigh`/`high`/`medium`,
dropping `low` (`references/platform.md` facts 12c and 12d, DOCUMENTED and unverified). Two that bite
off the pool, through "Other": `claude-opus-4-6`, the creative-text pick until 2026-12-21, has no
`xhigh` — its ladder is `max`/`high`/`medium`/`low`, offered whole; and
`claude-haiku-4-5` (a mechanical-IC override) **rejects the effort parameter entirely**, so an employee
pinned to it renders no effort object at all. **Named with the canonical categories** (§ The four lanes):
this section sets the order the choices are shown in and, apart from marking the recommendation, changes
none of them.

**Per-model rung availability is read from `references/platform.md` facts 12b, 12c and 12d and from
nowhere else.** The paragraph above is a reader's summary of those facts, not a second source: the run
reads the facts themselves, so a model that gains or loses a rung is one edit in `platform.md`. Every one
of them is DOCUMENTED and unverified — the ladder they produce is offered, never enforced.

## Budget question wording — the four calls, stated once

**The header and body of all four budget calls live here.** A caller reads the blocks below, prints
them above its option set, and renders the WHOLE call — header, body, objects, options — verbatim,
assembling no part of it by hand.

Wording rebuilt from procedure prose drifts exactly the way an option pool rebuilt from prose drifts.
The pool was mechanised first (§ Model statics) and the wording was not, so half of
each budget question was still hand-assembled; reported 2026-08-26, a session rebuilding the budget
questions reached for a project's instantiated `org-config.md` and reproduced the stale lane structure
it found there. A question the emitter cannot print is a question the next reader reconstructs.

`audit-setup.md` § How every question is worded still owns the plain-language rule and the banned-term
list. This section holds the text that rule produced, not the rule.

**Each block is one markdown blockquote. The first line is the question header; every line after it is
the body**, blank lines included. The `Wording:` headings are machine-read — keep the
`<budget> / CALL <letter>` shape.

### Wording: model / CALL A

> **Which model should each kind of agent use?**
> Different work needs different models, and each agent is pinned to one so you never get asked again.
> You can change any of these later with `/workforce model-map`.
>
> · **Agents that coordinate** — they hand work out and check what comes back
> · **Agents that do the work** — the ones actually editing files and running commands
> · **Code work**

### Wording: model / CALL B

> **Which model should the creative agents use?**
> These agents produce the finished work — the writing, and the visuals — so they are pinned separately.
> You can change either later with `/workforce model-map`.
>
> · **Writing & copy work**
> · **Graphics & frontend design work**

### Wording: effort / CALL A

> **How hard should each kind of agent think?**
> Higher settings are slower and cost more. The middle setting is right for most work; the agents that
> coordinate benefit most from a higher one, because they are deciding rather than executing.
>
> · **Agents that coordinate** · **Agents that do the work** · **Code work**

### Wording: effort / CALL B

> **How hard should the creative agents think?**
> Higher settings are slower and cost more. The middle setting is the deliberate default for creative
> work, so it does not start at high cost; you can raise it later if you want.
>
> · **Writing & copy work**
> · **Graphics & frontend design work**

## The four lanes — and the creative split that makes five

Work is budgeted by **what kind of work it is**, not only by where the employee sits.

**THE CANONICAL BUDGET CATEGORIES, stated once and owned here:**
`analytical · Lead`, `analytical · IC`, `creative-text`, `creative-visual`, `code`.

**Both budget questions offer exactly these categories, in this order** (`audit-setup.md` § Step 0.4).
A category added to one is added to both in the same change (`SKILL.md` Core Principle 7c). Neither
question keeps its own copy of the list. There are five employee-bearing lanes, and `AskUserQuestion`
accepts at most four objects per call — so neither budget can render all five in one call. Each splits
into two calls instead: a structural call (analytical Lead, analytical IC, code) and a creative call
(creative-text, creative-visual), the identical grouping on both budgets.

*Corrected 2026-08-04. The model budget carried a fifth object, the advisor, and the effort budget
carried four — so the two questions rendered with different categories back to back, which is how a user
noticed. The advisor is not a lane (see the table's own last row), has no effort object and never will,
and rode the backup call until 1.118.0, when the audit stopped asking about it (§ Session advisor).*

Five employee-bearing lanes plus the advisor, each addressed and managed separately:

| Lane | What it covers | Carries a tier split? |
|---|---|---|
| **Analytical** | the baseline — research, planning, review, ops, anything not creative or code | **yes** — it supplies the Lead and IC defaults |
| **Creative-text** | generative writing and copy (see the hard floor below) | no — one model for the lane |
| **Creative-visual** | graphics, visual design, and frontend design (see the hard floor below) | no — one model for the lane |
| **Code** | writing, testing, and refactoring software | no — one model for the lane |
| **Advisor** | the workforce-advisor agent the main session consults (no backticks here: a backticked cell in this row is read as its model). Not a lane employees run in — it reaches no employee | no |

### Analytical — the baseline  (EDIT THESE FREELY)

**The Lead and IC defaults are the analytical selection.** There is no separate "tier" question: an
employee with no lane override resolves to the analytical row for its tier. **Since 2026-09-09 the two
rows name one model and differ in effort alone** — the reasoning is under the table.

| Tier | Model | Effort |
|---|---|---|
| Lead (2) | `claude-sonnet-5-6` | high |
| IC (3) | `claude-sonnet-5-6` | medium |

**No CEO row.** The CEO is the main session — it runs on whatever model the user chose for their
Claude Code session, not a budget setting. (The recommendation for that seat is Opus — `claude-opus-5-6`
is the code-lane pick, while the Lead now takes `claude-sonnet-5-6` — but the CEO's is a `/model`
choice, never written here.)

A blank model cell means the employee inherits the session model.

**The two tiers differ deliberately, and the reason is spawn COUNT, not seniority** — and as of
2026-09-09 it drives **only the effort**. Both tiers run `claude-sonnet-5-6`, so the model is no longer a
lever at all and `effort` carries the entire difference between a Lead and the wave beneath it. `effort` is not a platform default this file is restating — absent the
field a subagent *inherits the session* (`references/platform.md` fact 12b, **DOCUMENTED, not measured**),
so every value here is a deliberate override of whatever the user is running.

- **IC `claude-sonnet-5-6` · `medium`.** ICs are the wide fan-out wave, and **only one lever points at
  cost now**: `medium` effort, because `high` across the wave is expensive and rarely changes mechanical
  output (`references/procedure-for-procedures.md`). The model does not — the Lead runs the **same**
  `claude-sonnet-5-6`, so an IC costs exactly what a Lead costs per token and only effort separates them.
  *Changed 2026-09-09 by user directive, in two steps: Sonnet was deprecated from the pool, then both
  tiers were set to `claude-opus-4-8`. The predecessor IC was `claude-sonnet-5` at `$2/$10` and its
  entire rationale was the price gap to the Lead — read any older text about "~60% lower cost" as
  describing a pool this one no longer has. Changed again 2026-12-21 by user request: both tiers moved to
  `claude-sonnet-5-6` (`$2/$10`). That lowered what both tiers cost and left them on one model, so the
  gap is still absent. **A tier table whose two rows name one model is not a mistake here**; it is
  the deliberate result of spending the model lever and keeping the effort one.* For the *most mechanical* ICs
  (pure classification, routing, lookups), pin `claude-haiku-4-5` per employee (§ Employee overrides) —
  it is cheaper still, though it takes no effort setting.
- **Lead `claude-sonnet-5-6` · `high`.** Leads are 2–4 in the whole org and spawn once per work order, so
  the wide-wave cost argument does not reach them. Their work — planning, dispatch, synthesis — is the
  judgment kind that model strength and effort actually move, and it is the tier whose mistakes are
  inherited by every IC beneath it. **A cheap Lead is the expensive place to save**, and the effort rung
  is where this row spends rather than the model. *This row read `claude-opus-4-8` until 2026-09-05,
  when a user directive moved it to `claude-opus-5`; the 2026-09-09 directive that set both tiers to
  `claude-opus-4-8` moved it back, and this bullet went on naming the superseded pick until 2026-09-13.
  The argument for `claude-opus-4-8` was steerability — a coordinating seat should stay a
  thought-partner rather than commit to its own reading — which was a preference and never a
  measurement on this project's work. The user's 2026-12-21 request superseded it and moved the row to
  `claude-sonnet-5-6`, which cut what a Lead costs from `$5/$25` to `$2/$10`.* `claude-opus-4-8` stays
  row 2 of the pool, one click away for a project that wants the earlier Lead.

**The Lead default is conditional on the domain the Lead oversees.** The `analytical` seat is the
Lead default for a pure-orchestration seat: a routing Lead stays analytical because routing is the
work the seat is priced for. But a Lead whose handbook work is domain judgment — reviewing
rendered visual layout, or code architecture — needs to SEE what it judges, which the analytical
model reasons about but cannot do. For a **domain-overseeing Lead** the default is the analytical
seat PLUS a domain-model critic IC beneath it (option 2): the Lead keeps the analytical seat and
homes the seeing in a `creative-visual` or `code` critic. Only when the org is too
small to carry that critic is the Lead itself repinned onto the domain lane (option 1, the small-org
exception, recorded with its reason). **This does not claim a creative-visual model orchestrates as well as
the analytical seat — that is unmeasured;** the point is the reverse — that a routing Lead should
not be moved onto a producer model to buy a seeing ability it can delegate to a critic.

### Creative — two lanes, text and visual

The former single creative lane is split in two. Generative TEXT (prose, copy, docs, voice, translation)
runs on `creative-text`; graphics, visual design, frontend design, and image generation run on
`creative-visual`.

| Creative-text model | `claude-sonnet-5-6` |
|---|---|
| Creative-text effort | medium |
| Departments on creative-text | |

| Creative-visual model | `claude-opus-5-6` |
|---|---|
| Creative-visual effort | medium |
| Departments on creative-visual | |

Both creative lanes ship on the model they are recommended (§ Model statics, the sole home of the
annotation the budget question reads; user decision 2026-12-21): creative-text on `claude-sonnet-5-6`
and creative-visual on `claude-opus-5-6`, the cells above. A first run marks each lane's one model
`(recommended)` where the cost order puts it, and on a re-audit the mark sits beside whatever the
project recorded. *From 2026-11-05 to 2026-12-21 creative-visual shipped on `claude-opus-5-5` and was
recommended `claude-fable-5-2`, because the frontier model needs an account with access to it; the
2026-12-21 request took the lane off Fable altogether. creative-text ran `claude-opus-4-6` until that
day.* This lane's pick sat outside the pool until 2026-09-02 and led the slate as the one sanctioned
exception (§ Model statics); every pick is in the pool now, so the exception is unused.

**Generative work is ALWAYS creative — judged per employee, from its own handbook, not per department.**
That is a floor, not a default: any EMPLOYEE whose own work is generation or authorship — writing prose
or copy (`creative-text`), or generating images, producing visual design, layout, or frontend design
(`creative-visual`) — is assigned to the creative family wherever it sits, and the assignment is not
overridable by the classifier, by evidence, or by a quieter reading of what its department "mostly"
does. The floor exists to protect authorship from being cheapened, and that is a property of the WORK,
not the department label. Voice and translation are `creative-text` by default and may be reassigned
with a stated reason.

**The converse is the change that saves the tokens: a support role inside a creative department is
analytical, not creative.** An employee whose work is research, review, analysis, or ops — a researcher
gathering sources, a promoter formatting for channels, an evaluator scoring against a mechanical rubric —
resolves to the analytical lane (Lead or IC by tier) even when it sits in a content or visual department.
The old floor assigned whole DEPARTMENTS and swept these support roles onto the authorship model;
per-role assignment routes them to the analytical IC (`claude-sonnet-5-6`) where their work actually lives.
This is not a loophole in the floor — the floor never covered them, because their work is not generative.

**Ambiguity errs toward creative, and is reported, never silent.** When a handbook's role genuinely sits
between generation and support — an `evaluator` that may be applying a mechanical checklist OR exercising
visual taste — the classifier keeps it CREATIVE (the safe, non-cheapening side), erring toward
`creative-text` since text is the default generative medium, and the audit NAMES the employee, the
reading it chose, and why (`references/procedures/audit/step-2-design.md` Step 2), so the user can pin it down a tier
(§ Employee overrides) if the conservative call was wrong. **Never silently cheapen a role that might be
authorship.**

**Where generative work is homed under a non-creative department, the floor still wins and the audit
reports it.** A writer or illustrator sitting under an engineering department is creative, not code — the
run names the employee, the lane its work falls in, and the department it sits in. The fixes are to move
the employee (`transfer.md`) or to pin it below (§ Employee overrides).

### Code

| Code model | `claude-opus-5-6` |
|---|---|
| Code effort | high |
| Departments on code | |

A blank model cell falls to the analytical row for that employee's tier — the same meaning a blank has
everywhere else in this file. The shipped default and the recommendation are `claude-opus-5-6`, set
by the user's 2026-12-21 request: code output is executed rather than read, so this lane takes a model
that commits and drives, and at `$4/$20` it does so for half the frontier row's price. It replaced
`claude-opus-5-5`, the 2026-09-22 pick at the same `$4/$20`, which replaced `claude-opus-5` (`$5/$25`),
the 2026-09-05 pick; both now sit outside the pool. Between 2026-09-02 and the 2026-09-05 directive
this was `claude-fable-5-1`. Its successor `claude-fable-5-2` has been row 1 of the pool since
2026-11-09, one selection away for a project whose code work earns the frontier price.

**Code runs `high` regardless of tier.** It is the one lane whose output is executed rather than read:
a weak paragraph is edited, a weak patch ships a bug, and the check that catches it costs more than the
effort that would have prevented it. Measured on long-horizon coding, `medium` gives up about 2 points
of pass rate for half the cost (§ Effort statics, the receipt). That is a real tradeoff, and it is why this
lane does not take the creative lanes' floor. This is a lane setting, so it overrides the analytical tier row
for any employee on code — an IC on this lane runs `high`, not the IC row's `medium`.

### Session advisor

**The advisor is the shipped `workforce-advisor` agent** (user decision 2026-12-21): a read-only second
opinion the main session consults, which reaches no employee and so is not a lane. **Its model is the
cell below**, which is also the pool row whose Notes cell names the session advisor (§ Model statics,
row 1 as shipped: `claude-fable-5-2`, the one seat where the frontier model is recommended over the code
lane's `claude-opus-5-6`, because the advisor is a second opinion on the main session's own reasoning
and that is where capability pays). **Its effort is `high`** because it is called rarely and for
decisions where a shallow answer costs more than the thinking; `xhigh` and `max` are not used because
the user is waiting on the answer. The shipped agent's `model:` and `effort:` are held to these two
cells at release (`wf-model-lanes --shipped-pins`, § Shipped agents), and no budget question sets
them. To run it on another model, put a copy in the project's `.claude/agents/`, which the host prefers.
Deleting `workforce-advisor.md` declines it (§ Shipped agents).

| Advisor model | `claude-fable-5-2` |
|---|---|
| Advisor agent effort | high |

A session is told to consult it before a decision that is hard and costly to reverse, or when a problem
has beaten two attempts (`wf-task-tag` § `ADVISOR_LINE`). Two differences from the host's built-in
advisor: it sees only what its order carries, and the session has to choose to call it.

**The host's built-in advisor is removed, not offered** (user decision 2026-12-22: "we don't need two
advisors running", and "Workforce removes the old setting from a project once workforce-advisor is
installed, and the audit stops offering it. Applies to everyone who updates."). Claude Code's built-in
advisor is the top-level `advisorModel` settings key; Claude Code says it is deprecated and turns off on
January 5 (read on 2.1.354, 2026-12-21). Since 1.118.0:

- **No question asks about it or writes it** — not the audit's backup call, not `model-map`.
- **Workforce removes the key once `workforce-advisor.md` is installed** (`wf-task-tag`
  `agent_installed`): from the project's `.claude/settings.json` and `.claude/settings.local.json` when
  the project's agents folder or the user's has it, and from `<config root>/settings.json` when the
  user's has it, because a user-scope key reaches every project. Only that key goes; every other byte
  of the file stays. Each removal prints one line naming the file, the value and how to put it back.
- **Once per file.** The removal is recorded with the value it held in the scope's
  `.settings-owned.json` § `advisor_model_removed`, and a file named there is never acted on again, so a
  key put back by hand stays.
- **The settings write safeguards hold.** A project file that is a symlink, leads outside the project
  or has a second hard link is left alone, and that is said once. The user's own file is written where
  its name resolves, as every user-scope write here is. A file that is not strict JSON is left alone.
  Only a project with a `.claude/workforce/` folder is touched, and a project whose `.claude` is the
  personal config root is left to the user-scope pass. Nothing is committed.
- **Three paths, no command typed:** `wf-heal` at every session start; `wf-settings-apply
  --wire-defaults`, which every install and update runs at its scope; and `wf-settings-apply --heal`,
  which `verify` § Hook wiring and `audit` Step 6-G run (`retire_advisor_model`).

Someone who deleted the agent to decline it keeps their key until the host turns it off.

*Until 1.118.0 the backup call carried an "An advisor for you?" object, and `model-map` a fifth call,
that wrote or removed `advisorModel`, and an instantiated config's `Advisor model` cell recorded that
answer. A cell recorded then is still read by `wf-model-lanes --lineup`, and a superseded ID in it still
moves (§ Superseded models).*

### Lane assignment is total, and its residual is reported

**Every department lands in exactly one lane.** A department matching none falls to **analytical** —
the baseline — and is **named in the run report as unclassified**, never silently defaulted. This is
the census rule this project already uses everywhere: classify by exclusion, and report the residual
(`references/discovery.md`). A department budgeted by a default nobody chose looks identical to one
budgeted deliberately, and the report is the only thing that tells them apart.

## Employee overrides (rare — one employee whose work differs from its department's)

Pins one employee's model and effort regardless of which department it sits in. This is the escape hatch
for generative work the department budget forced into a non-creative department
(`references/procedures/audit/step-2-design.md` Step 2): rather than widening the org to give image work its own
department, pin the image employee.

| Employee | Model | Effort |
|---|---|---|

**`audit` never writes a row here.** It writes back only the values you chose in the model and effort
budgets, and this is not one of them — a per-employee question would scale with
headcount. The audit *proposes* rows in its report; you add them.

**An override PINS across departments.** `transfer` normally repins an employee's model as a side effect of
moving it; an employee listed here keeps its model through the move (`procedures/transfer.md`).

**Prefer moving the employee to pinning it.** A pin is a standing exception that no longer tracks the org —
if a whole department's worth of work needs one, the department was drawn wrong.

<!-- /origin -->

---

## Resolution

**Resolution order for any one employee: employee override → lane override → analytical tier default.**
Stated once, here; every procedure reads it from this file rather than restating it.

The lane override is the creative-text, creative-visual, or code row for the employee's department.
Analytical is not a level
in this order — it *is* the bottom of it, which is why an employee in the analytical lane and an
employee whose lane cell is blank resolve identically and the receipt must distinguish them by source.

A blank cell disables that level; a blank tier model means the employee inherits the session model. The
setup receipt names which level supplied each resolved value, so a pin and a tier default can never look
the same (`procedures/model-map.md` § The receipt).

<!-- origin: user | modifiable: true | user-editable mapping -->

## Departments

| Department | Lead | Headcount | Parallel cap |
|---|---|---|---|

## Caps

Defaults live in `references/procedure-for-procedures.md`. Override here only with a reason, and only
downward — raising a cap past the measured platform limits does not raise the limits.

| Setting | Value |
|---|---|
| Max departments | |
| Max direct reports per Lead | |
| Handbook length ceiling | |
<!-- /origin -->

---

## Per-project markers

Managed by `audit`. Hand-edit any of them; delete one to reset.

```
<!-- audit-disclaimer: unset -->
<!-- org-setup: unset -->
<!-- budget-setup: unset -->
<!-- succession: declared | from: skill-builder -->   (written only where the census DETECTED it; otherwise `none`)
```

| Marker | States | Meaning |
|---|---|---|
| `audit-disclaimer` | `unset` \| `accepted` | Set automatically on every interactive audit. Consumed only by headless runs: with no acceptance on record a headless audit refuses, because the budget questions cannot render headless |
| `org-setup` | `unset` \| `configured` \| `declined` | Whether this project uses a workforce org at all. `declined` silences audit entirely |
| `budget-setup` | `unset` \| `configured` | Whether the model and effort budgets have been answered once. **Never a suppression switch** — the budget questions render on every interactive audit; this only decides which option carries the default label: `unset` → the lane's recommended value, labelled `(recommended)`; `configured` → the recorded value, labelled `(current)` (`references/audit-setup.md` § Step 0.4a / § Step 0.4b) |
| `succession` | `none` \| `declared` | **`none` (default): coexistence.** Workforce lands beside the existing skill library and converts only the narrow cases — RETAIN rules 3 and 7 refuse hand-authored and foreign-generated skills. **`declared`: workforce is taking the library over.** Those two rules stand down and most one-actor workflows become eligible. Orchestrators, pure reference, `disable-model-invocation` skills, unparseable skills, **and skills whose
imperative content sits only inside an immutable span** still refuse (`references/conversion-taxonomy.md` § SUCCESSION) |

**The budget questions are never skipped.** Every full interactive audit renders every budget question,
with each current value the one-click `(current)` option (`references/audit-setup.md` § What
"pre-selected" means on screen) — answering costs one click when nothing changed. On a first run
(`budget-setup: unset`) the default is the lane's recommended value; once `configured` it
is the recorded value (`references/audit-setup.md` § Step 0.4a / § Step 0.4b). A marker may change
a default; it may never drop a question. The audit prints a **Budget Receipt** showing each resolved
value and where it came from (`asked this run` / `unchanged, pre-selected` / `config default`), so a
skipped question and an answered one can never look the same.

**Suppression:** headless, non-interactive, and `--quick` runs render no questions and write no
markers. They honor existing markers and install nothing that has not been explicitly authorized.

---

## Gate map

Per-project. Declares, for each work-product TYPE this project ships, the full set of gates it must
clear. `/workforce verify` § Gate wiring reads this and fails if a declared gate is not reachable in
that type's producing pipeline (the mechanism is generic; the map is yours to author). Empty is legal —
a project with only single-gate work-products declares nothing here.

```
work-product-type: [gate, gate, ...]
```

| Work-product type | Required gates |
|---|---|
| <e.g. presentation-surface> | <e.g. design-critic, content-gate> |

*(The raising case: a presentation surface routed through the design critic but never the content gate.
Declaring `presentation-surface: [design-critic, content-gate]` makes the missing wiring a verify
failure instead of a silent hole. WIRING only — verify proves the gate is reachable, never grades its
output.)*

## Coverage sets

Per-project. Names sets of surfaces/assets that must all stay on the current direction, so a left-behind
member (a page never rebuilt, an asset never regenerated) is a `/workforce verify` § Coverage failure
rather than something a human must spot. The mechanism is generic; the sets, the retired-markers, and
the required gates are yours to author. Empty is legal.

```
<set-name>:
  members:         <glob or explicit list of paths/routes>
  retired-markers: <strings whose PRESENCE means off-direction — e.g. retired hexes/vocabulary>
  gates:           <gate-pass records each member must carry>
```

*(Coverage proves COMPLETENESS, never quality: a member fails only on absence, on carrying a
retired-direction marker (a grep, like palette-drift), or on a missing gate-pass record — never on a
taste judgment about whether it "looks right". That judgment stays the critic's, and must not enter a
mechanical check.)*

### The Sources map is derived, never re-listed here (anti-drift, load-bearing)

**The handbook's `## Sources` is the ONE authored record of what each craft reads.** The reverse Sources
census (`discovery.md` § Both directions, always — the sources row), the `INV-SOURCES` count
(`invariants.md`), and the Sources `## Coverage set` check (`procedures/verify.md` § The Sources
coverage set) all DERIVE the reference roots by reading the handbooks plus the filesystem each run.
**The coverage check MUST NOT require the roots re-listed in `org-config.md`** — that re-listing is the
two-canonical-texts failure this project refuses, and a coverage set that duplicated the roots would
drift from the handbooks the instant either side changed. So the Sources coverage set names the
derivation, not a static member list: its members are computed from `## Sources` plus the inventory each
run, and `org-config.md` carries no second copy of them.
