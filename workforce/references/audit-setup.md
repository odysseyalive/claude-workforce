# audit setup — the question budget and the gates before the survey

<!-- Enforcement: HIGH — every gate here runs before `audit` may write anything. Split out of
     procedures/audit.md, which owns Steps 1 through 7 and is the only caller of the full sequence;
     `model-map.md` re-runs Step 0.4 standalone and `evaluators.md` reads Step 0.3. -->

Everything `audit` does before Step 1: backup, companion skills, model and effort setup, VCS, the
canary readiness check, and the ownership preflight. **These are gates, not steps** — each one's outcome
changes what the rest of the run is allowed to do.

**The backup precedes every gate that writes.** Step 0.2 takes it, and the ordering rule stated there is
not a matter of convenience.

---

## The question budget — one slot, and it is a ceiling

Companions are materialized from shipped doctrine on absence (never copied — the distribution ships no
companion directory; § Step 0.3). The org is designed from evidence and built. **The only questions are
consent, the backup, the model budget, and the effort budget** — whether to proceed, whether to
back up first, and which model and effort level each lane runs at. The model budget and the effort
budget each render as **two calls** (five lanes overflow one call), so the surface is six questions.

| # | Step | What happens | Calls | Objects |
|---|---|---|---|---|
| 1 | 0 | Consent — proceed with this audit, or stop | **1** | 1 |
| 2 | 0.2 | Backup — copy the project first · **and the session advisor** · **and your time zone** | **1** | 3 |
| — | 0.3 | Absent companions materialized from doctrine automatically | 0 | — |
| 3 | 0.4a | Model budget — Call A: analytical Lead/IC, code | **1** | 3 |
| 4 | 0.4b | Model budget — Call B: creative-text, creative-visual | **1** | 2 |
| 5 | 0.4c | Effort budget — Call A: analytical Lead/IC, code | **1** | 3 |
| 6 | 0.4d | Effort budget — Call B: creative-text, creative-visual | **1** | 2 |
| — | 5 | Org designed from evidence, built, and reported | 0 | — |

**Every ask an audit can make is counted here, and these are all of them:**

- **The six setup questions above**, on every interactive run.
- **The charter question**, a seventh setup question on a bare project and nowhere else (below).
- **Step 6b's one `DECIDED` prompt**, asked only when at least one row is `DECIDED`. It holds every
  row that no evidence in the project can settle (`procedures/discharge.md` § Classification). Among
  them are a question a Lead hands back that no step settles (`procedures/audit.md` § Handing a unit
  to a Lead). It is asked once the discharge loop holds
  nothing open but survivors and `DECIDED` rows (`procedures/discharge.md` § Classification), and
  its answers are applied before the loop's closing re-scan.
- **Step 6p's one prune call**, asked only when its plan has anything to drop or untrack: up to
  three objects in one `AskUserQuestion`: delete with one backup, untrack `work/` where git tracks
  it, and print the history rewrite (default no) (`procedures/audit/step-6p-prune.md`). Headless,
  `--review` and `--quick` print the plan and ask nothing.
- **The `!` hand-backs.** Step 0.05 hands over one `! wf-settings-apply …` command for each write
  the harness's classifier would refuse. Any later step whose settings write the classifier refuses
  surfaces the same command in Step 0.05's form: Step 1b, Step 5h, Step 6-H, Step 6-F and a Step 6b repair. A hand-back that surfaces while Step 6b applies the prompt's answers gets
  its own two-turn exchange in that fixpoint and is a hand-back, not a second prompt
  (`procedures/audit/step-6b-discharge.md`, Settled here). They are counted, not capped: each is a write the harness refuses from the
  session, and there is no other way to make it (§ Step 0.05).

`INV-BUDGET` prints all of them, for example `rendered 6 of 6 owed · decided prompt 1 (3 rows) ·
hand-backs 0`, with 7 owed on a bare project. `hand-backs N` counts emissions, one per distinct
refused write; Step 7 printing a held row's command as its carrier is not one. A resumed run asks only what its record holds no answer for, and the line adds `resumed: N answers
reused`. Under `--review` no
hand-back is emitted, so the last
field prints `would hand back N`, counting the remedies Step 0.05 printed and each hand-back Step
6b would emit, all printed as `would hand you:` (§ Step 0.05), and the decided-prompt field prints
`would ask N rows`. A headless run renders nothing and emits nothing: it prints `rendered 0 of N
owed · headless: N asks held as rows`, which is UPHELD, because each ask it owed is a held row. A setup question beyond those owed, a second
`DECIDED` prompt, or any other ask is `UPHELD=false`, and the line names it verbatim. A row that
needs the user after the prompt was asked is that second prompt: it is asked, and it is named.

Everything else is a panel or an automatic gate. **Every ask counted above is suppressed entirely in
headless, non-interactive and `--quick` runs:** those render nothing, write no markers, and install
nothing that was not already authorized. A `DECIDED` row or a hand-back such a run cannot ask is held
for the next full interactive audit (`procedures/audit/step-6b-discharge.md`, Settled here).

**The advisor is an object on the BACKUP call, not a question of its own and not a lane.** It is one of
the four things managed separately, but it is not one of the four *lanes* — `org-config.template.md`
§ The four lanes says so itself: *"Not a lane employees run in — it reaches no employee."* It rides an
existing call rather than taking one, because a fourth call asking one thing is a stop the user pays for
and learns nothing from.

*Moved off the model call 2026-08-04, for a hard reason and a soft one. **Hard: `AskUserQuestion`
accepts at most FOUR objects per call, and the model budget declared five.** It could not render as
specified, and what a user actually saw was a model budget shaped differently from the effort budget
beside it — which is how this was noticed. **Soft: the two budgets must offer the SAME categories.**
With the advisor among them they never could, because the advisor has no effort object and never will
(§ Step 0.4a). The same five lanes grouped identically across both budgets — a structural call of three
(analytical Lead, analytical IC, code) and a creative call of two (creative-text, creative-visual) — is
the only arrangement where the two questions agree about what a lane is.*

**Six questions is the whole setup surface, and it is a design constraint rather than a current
count.** The asks after setup are only those the list above counts.
Discoveries, repairs, classifications, and deferrals are handled by the run — not escalated. Two places
where a question is the obvious move and is refused:

- **Content whose ownership is unclear** goes to the Conversion Department
  (`conversion-department.md`), which resolves it on evidence and files a `DEC` for what it cannot.
  A record the user can overturn in one edit beats forty questions they must answer.
- **Department evidence exceeding the cap** resolves toward the evidence and reports the conflict
  loudly (`procedures/audit/step-2-design.md` § Step 2). `transfer` restructures later if the user disagrees.

The only sanctioned addition is **charter-first** (asked inline here, not by a command —
*there is no `procedures/charter.md` and this line cited one until 2026-09-10*): a bare directory has no
evidence to read, so the charter comes from the user. That is a seventh setup question on an empty project and
nowhere else. **The ordinal is not decoration** — it grew as consent and the backup became questions and
as the two budgets each split into two calls, and a stale ordinal here is how the ceiling quietly gains a
slot.

**Adding a question is a design change, not a convenience.** The failure it prevents is real: a run that
stops forty times is a run nobody finishes, and the work it was stopping for gets skipped by hand
instead.

### Rendering the calls — one per message, in the table's order

**BLOCKING — when more than one `AskUserQuestion` call is owed, each call is the ONLY tool call in its
message, and the next is issued only after the previous one is answered.** The table above is the
order: consent, then the backup, advisor and time zone, then model A, model B, effort A, effort B. This deliberately
overrides the general habit of batching independent tool calls into one message, because these calls are
**not** independent:

- **the backup (Step 0.2) is answered before any writing gate runs** — its answer decides whether the
  run is undoable, and every later gate reads that state;
- **the effort calls (0.4c, 0.4d) come after both model calls (0.4a, 0.4b)** — the rungs an effort
  object may offer depend on the model that lane was just given (`platform.md` fact 12c), so an effort
  call rendered before its model call is answered offers a ladder for a model nobody chose.

*Written 2026-09-15 from a customer audit (`audit-20260915T180847Z`, workforce 1.59.1, a cPanel host):
the run issued the calls in spec order but put backup, model A and model B in one message and the two
effort calls in another, and the answers came back last-first — model B, model A, backup, then effort
B, effort A. So the user walked the setup backwards. That the host presents one message's calls
newest-first is INFERRED from those answer timestamps, not seen on screen (`platform.md` fact 26).*

`references/procedures/model-map.md` renders the same budget calls standalone and follows this rule as
stated here.

### What "pre-selected" means on screen — a label, never a position

**`AskUserQuestion` has no default and no pre-select field.** Every place this file says an object's
value is *pre-selected*, it means the rendering below — nothing else — and it keeps two properties:
keeping the current value costs **one click**, and an in-pool current value **never moves**.

| The object's resolved default is… | Rendered as |
|---|---|
| a recorded value that is in the offered set (a re-audit) | that option, labelled `(current)`, **where the cost order already puts it** |
| the lane's shipped default, with nothing recorded (a first run), and it is also the recommendation | that option, labelled `(recommended)`, where the cost order puts it |
| the lane's shipped default, with nothing recorded (a first run), and the recommendation is another model (no object as shipped since 2026-12-21; kept for a template that separates them again) | two options: the default labelled `(default)` and the recommendation labelled `(recommended)`, each where the cost order puts it |
| a recorded value that is also the recommendation | one option, labelled `(current · recommended)` |
| a recorded value **outside** the pool (e.g. an advisor still on a model the pool has since replaced) | an extra option **placed LAST**, after the cost-ranked pool, labelled `(current — not in the pool)`; to fit the four-option cap, drop the cheapest pool row that is not the recommendation |

**The out-of-pool current goes last, not first.** Leading with it breaks the cost ranking every object
shares, which is exactly what `org-config.template.md` § Model statics forbids a recommendation to do;
last is where a hand-typed value would have arrived, and it is still one click. An out-of-pool
*recommendation* keeps its own sanctioned first position (§ Step 0.4a); a lane with both shows the
recommendation first and the current value last. *The case was left undecided until 2026-09-15, and the
customer run above improvised it: the advisor's recorded model, one the pool had since replaced, rendered FIRST
as `(current)` and the cheapest pool model was dropped.*

**THIS ROW HAS NEVER EXECUTED ON A REAL HOST, and since 2026-11-09 a retired row WITH a successor
does not reach it.** MEASURED 2026-09-17 by `nc-audit`: a full six-question setup returned
`INV-BUDGET rendered 6 of 6 owed · 6 messages · in order`. Every recorded value was IN the pool, so
each of the six rendered as `(current · recommended)` and this branch was never entered. **A recorded
model that left the pool with a successor is moved to that successor before the budget renders** —
at the project's first session after the release (`wf-heal`), and again at the top of § Step 0.4 —
once per project (`org-config.template.md` § Superseded models). So the 2026-11-09 retirement of
`claude-fable-5-1` arrives here as `claude-fable-5-2`, an in-pool value, not as this row. **The row
now fires in two cases only:** a pool row retired with no row in that map, and a superseded
model the user chose again by hand after the move — which the move deliberately leaves standing, so
the next budget shows it `(current — not in the pool)`, one click to keep. **Since 2026-12-21 the first
case is live on real projects:** `claude-opus-4-6` and `claude-opus-5-5` left the pool with no row in
that map, by the user's choice (`org-config.template.md` § Model statics, the 2026-12-21 revision), so
a project that recorded either sees it here at its next budget. The rendering is
executor-followed and has no producer to hold a fixture against, which is why the warning lives here.

---

## Step 0.01 — The RUN ORDER: capture the ask verbatim, resolve the root, echo both

**This runs before every other gate, and nothing writes until it has printed.**

`/workforce audit` is routinely invoked with direction attached — *"focus on the plugin and the
logs"*, *"don't run the e2e suite or touch the database"*. `procedures/intent-router.md` states that
**"Arguments are never interpreted here. Flags, modes, and dates go through verbatim"**, and until
2026-09-11 no gate received them. So the words landed in the run's own context as ambient
instruction, reached no sub-process, and were resolved by judgment with nothing carrying them
anywhere.

**Write the RUN ORDER to `${run-dir}/RUN-ORDER.md` — on disk, because shell state does not
survive.** Four fields, and the first is sacred:

```
REQUEST (verbatim):   <the user's invocation, quoted unedited — never summarized, never normalized>
Constraints:          <each prohibition or restriction, one per line, lifted from the REQUEST>
Root:                 <the resolved project root — an ABSOLUTE path>
Subject:              <what the run will read, when the REQUEST narrows it>
```

**`"$WF/bin/wf-audit" --root <root> start` mints the run id**, `audit-<UTC stamp>`, makes the run
directory `.claude/workforce/work/<run-id>/` (an `audit-*` name is what `wf-stamp --authority` and
`wf-upstream` look for) and writes the id to `.claude/workforce/.current-run`, the pointer `sweep` and
the shipped stamps read (DEF-Q-24 (c), `procedures/audit/step-6-execute.md` § Step 6). Under
`--review` it is `start --review --run-dir <a scratchpad directory>`, and no pointer is written
(`procedures/audit/modes.md`). The run directory and the pointer are not writes `INV-BACKUP` counts.

**`RESUMED`: this run is the stopped one** (`procedures/audit.md` § The run record). No question its
record answered is asked again; add the invocation to `RUN-ORDER.md` under `Resumed <UTC>:` and go on
at the step `wf-audit next` names. `HELD` stops with nothing written; `FRESH` says why.

**Then print it to the user before the first write.** A run that resolves a root the user did not
intend has spent their whole session before they can see it, and the resolved root is one line.

### The root is RESOLVED ONCE and never re-derived

**Resolve it here, write it into the RUN ORDER, and read it from there for the rest of the run.**
Every shipped block spells the root `${CLAUDE_PROJECT_DIR:-$PWD}`, `CLAUDE_PROJECT_DIR` is
**measured unset in the Bash tool** (`wf-conform`, measured 2026-08-04), and the Bash tool's working
directory is harness state that may persist between calls or reset — so each of those call sites is
a separate process asking *where am I* and getting an answer nobody in this procedure owns.

**STOP — the root is a directory that ALREADY EXISTS and that the user is in. It is never created.**
IF the run concludes the real subject lives elsewhere, it says so and asks; it does **not** write to
a third location it named itself. *MEASURED 2026-09-11: an audit invoked from a user's home with a
focus on two directories created `~/verify-leads-ops` — a directory holding nothing but `.claude` —
and wrote the entire company there. Neither focus directory was inside it. The org was correct,
complete, and reachable from nowhere the user worked. Nothing in the distribution sanctions creating
a project root; `references/scopes.md` says the opposite — "Always anchor project state to
`${CLAUDE_PROJECT_DIR}`" — and Core Principle 5 forbids inventing exactly this.*

### Constraints are FORWARDED, not merely honored here

**Every dispatch this run makes carries the `Constraints:` block, verbatim.** That is the
`REQUEST (verbatim)` rule the dispatch CHECKPOINT already imposes on every work order an org issues
(`procedures/org.md`), applied to the audit's own invocation — and the probe is the hop that needs it
most. The cold-read executor is spawned with `tools: Read, Write, Bash` and told to *follow the
handbook exactly*; a handbook whose `## Verification` names the project's e2e target is therefore an
instruction to run it, against whatever database that target writes to.

*MEASURED, reported by the user 2026-09-11: an audit ran their project's e2e suite and wrote junk
rows into a live database. The release gate fires before every registration and after every
amendment, so this is per employee and per edit, not occasional.* `references/staging.md` § Phase B
carries the forwarding.

**A constraint the run cannot honor is reported, never dropped.** Say which one, and why, in one
line — and finish everything the constraint does not block.

## Step 0 — Consent  (question 1 of 6)

**Ask before proceeding.** One object: proceed, or stop. A declined consent ends the run having
written nothing — not a partial run, not a half-built org.

**Use this wording** (§ How every question is worded):

> **Set this project up with a team of agents?**
> This will: back up your project (next question), add a couple of small helper skills if they're
> missing, look at what this project does, and write a set of agents to do it. Rules you set that
> Claude saved only to its memory are written into the project too, so every account follows them.
>
> Your existing skills are looked at one at a time, and **most of them stay**:
> · one that runs a command or a script **stays**, trimmed down to just that, so you can still run it
> yourself
> · one that looks after a file or a set of records **stays** — it is how anything reaches that data
> · one whose job is building or running other agents is **left alone**
> · one that is really just a single job becomes an agent, and only then is the old copy removed
>
> **Nothing is removed until its replacement has been checked and works.**
>
> **If this project was set up by `skill-builder`, it is being replaced.** Its skills become agents
> where they are one job, its records and scripts are kept and re-homed, and `skill-builder` itself is
> removed at the end. Nothing is removed until its replacement has been checked and works, and you get
> a full backup first.
>
> 1. **Go ahead** — Takes a few minutes. You'll see everything it plans before it writes anything.
> 2. **Stop here** — Nothing is written and nothing changes.

State what proceeding means in the question itself, because a consent nobody can price is not consent:
the run backs up (question 2), installs absent companions, designs and builds an org, and converts
eligible skills. Naming those is what makes "proceed" answerable.

*An earlier design made invocation the consent and asked nothing, on the reasoning that the command
name is unambiguous and the backup protects what a question would have protected. Superseded 2026-08-01
by user directive. The prior reasoning is recorded here rather than deleted, because the cost it names
is real and is now paid deliberately: two of the six questions are gates rather than settings.*

**Write the `audit-disclaimer` marker AFTER the backup**, not on entry. The marker lives in
`org-config.md`, inside the tree Step 0.2 archives — so writing it first makes `INV-BACKUP`'s counted
quantity 1 rather than 0, which is `NOT UPHELD`, which aborts the sweep on every run. It also puts this
run's own marker inside an archive claiming to be pre-audit state, the exact defect Step 0.2 exists to
close. Headless: the marker must already exist from a prior
interactive run — refuse without it, because the budget questions cannot render headless.

## Every writing gate declares its `--review` behavior

`--review` writes nothing **anywhere** (`procedures/audit/modes.md` § `--review`). Steps 1b and 3b carry that
carve-out explicitly, and a pass that found them fixed both — **in `audit.md`, while the writing gates
live here**, so Step 0.2 and Step 0.6 kept writing under a mode whose whole promise is that it does not.
Step 0.6 wrote agent fixtures into the user's `.claude/agents/` until 2026-09-15, which was the worst
version of it: a preview that registers files.

**So the rule is stated once, here, and every gate below carries it:** a gate that writes states what
it does under `--review`, in its own section. This is the same coupling the setup-gate list in
`procedures/audit.md` already declares in the other direction — *any gate added to `audit-setup.md`
must be added there too.* A gate is added to both, and it declares its `--review` behavior, or it is
not added.

## Step 0.05 — Settings preflight (runs before every writing gate)

**Runs right after the backup and before anything that writes** — before the ownership preflight (0.7), the permissions review (0.8), agent registration, and the model rewrite.
Its job is to find the settings that would refuse those writes *before* the run reaches them, so a
refusal is cleared in one gesture at setup rather than met at Step 6 and handed back as homework.

**Why it is first.** Every write the audit makes to `.claude/settings*.json`, `.claude/agents/**`, or a
hook registration can be refused by the auto-mode self-modification classifier, which sits above the
permissions layer (§ When a write is refused ABOVE the permissions layer). A `deny` rule, an `ask` rule,
or an intercepting `PreToolUse` hook can refuse the same writes even sooner. **None of these is visible
from inside the write that trips it** — the run learns about the block by being blocked, half-built. So
the run looks first.

**The mechanism, and the agent that reads it.** Spawn `wf-settings-scout` (a shipped agent), or where a
spawn is unavailable run its mechanism directly: `wf-preflight --root <absolute path> --json`, passing
`--needs <grant-set>` once the design panel has produced the org's required grants. `wf-preflight`
reads the four scopes and the wired hooks and returns each mission-blocker with the exact one-command
remedy. Never pass `--root "${CLAUDE_PROJECT_DIR}"` — unset in the Bash tool, the script exits 2.

**The same run also surfaces the model/effort environment overrides** — `CLAUDE_CODE_SUBAGENT_MODEL`
outranks every employee's frontmatter `model:` for the whole session (`platform.md` fact 12), so the
model budget this audit writes is not the model that runs, and nothing errors and nothing logs;
`CLAUDE_EFFORT` is reported PRESENT with its UNMEASURED caveat. These are advisory, never blockers —
they refuse no write (`procedures/preflight.md` § Procedure item 6).

**What the run does with the verdict:**

1. **A `deny` or `ask` row is the user's intent — reported, never cleared.** Name it, skip that tree's write and
   continue: the user's rule stands. Report it inline at the step and in the closing report's
   Execution Summary. The `verify` finding it causes is QUEUED, survivor 3, with the cell
   `audit, once the user lifts <rule> in <settings file>` (`deferred.md` § Location and shape),
   never repaired and never DECIDED. A rule the user wrote is evidence, not an obstacle to
   route around.
2. **A classifier-exposed or missing-grant row is DISCHARGED, not deferred.** Emit the single
   `! wf-settings-apply …` command the scout returned and **ask the human to run it inline** — one
   command, in their own shell, which the classifier does not gate. Where several rows share one refused
   act they collapse to ONE command. Then **re-read to confirm the block cleared and proceed.** Asking ends the
   turn: emit the command, ask the human to run it, and re-read when the human replies. **The run
   proceeds whatever the re-read shows.** A block still in place surfaces at Step 6b as a HELD row
   (`procedures/discharge.md` § Classification, survivor 4). **A tree gets one `!` command per
   distinct refused write per run.** The command is the refused write itself, so two different
   writes on one tree are two commands, and only rows that share one refused act collapse to one.
   Whichever step first emits a command (Step 0.05, Step 1b, Step 5h, Step 6-H, Step 6-F or Step 6b)
   owns it.
   A later step that meets that same write cites it and never emits it again. A row held on a
   refused write cites the command that would clear it: this step's `--automode` or `--grants`
   remedy wires no hook, so it never stands in for Step 6-H's `--wire-defaults` command. The run
   does not stop here, meaning the audit is not abandoned, and it does not hand the command to the
   closing report — it is surfaced and run at
   setup, which is the whole point of running first. **Every later step that
   hands back a refused write follows this item.** A repair inside Step 6b emits its command at
   Step 6b's ask, never at the repair (`procedures/audit/step-6b-discharge.md`, Settled here). A headless run emits no command and holds the
   write as it holds a `DECIDED` row (`procedures/audit/step-6b-discharge.md`, Settled here): its
   carrier is the line asking it at the next full interactive audit, never a command, and its
   `hand-backs` is 0. **The machine-level `--automode` grant is NOT
   re-offered here every run** — it is written once by the installer (§ recurrence is addressed at
   INSTALL); Step 0.05 surfaces it again only as a residual, when auto mode is measured active and a
   write is still refused, which is the signature of a host that treats self-modification as a hard block.
3. **`0 blockers` is a measurement, printed.** A clean tree says so; silence would read as unchecked.

**Under `--review`.** `wf-preflight` and `wf-settings-scout` only READ, so the preflight behaves
identically under `--review`. It reports the blockers and changes nothing. Each remedy prints
labelled `would hand you:`, never as a command to run, and the run asks nothing for it: the closing command is the only one a
`--review` run tells the user to run (`procedures/audit/modes.md`). This is the gate whose `--review` behavior is safest to state, because there is no
write to withhold.

**This gate is registered in `procedures/audit/step-0-setup-gates.md`'s setup-gate list, or it never runs** — the coupling
§ Every writing gate declares its `--review` behavior states in the other direction. Step 0.7 was absent
from that list for a full commit and no run ever executed it; this gate does not repeat that.

## How every question is worded — plain language, no exceptions

A reader at question 2 of 6 has installed a skill and typed one command. They have not read
`conversion-taxonomy.md`. They do not know what a sweep is. Say what happens to **their project**, in
words they already own.

*The banned-word list and the wider rule lived in `plain-output.md`, which the
simplification release deleted on 2026-09-09 along with the two guards that enforced it. What survives is the table
below and the paragraph above it: concrete, local to the six questions this file owns, and checkable
by reading them. The rule that governed every reply is gone by the user's own instruction — this is
the part that was never about a word list.*

| Instead of | Write |
|---|---|
| "Archive the tree before anything is written?" | "Back up your project first?" |
| "Proceed without an archive" | "Skip the backup" |
| "conversions downgrade to register-the-employee-and-leave-the-skill — two live paths for one job" | "your existing skills stay where they are, so some jobs will have two copies until you delete the old ones yourself" |
| "the sweep does not run" | "nothing gets deleted" |

**Name the file paths and the command — those are concrete and they help.** `/workforce restore`,
`.claude/`, `CLAUDE.md` are all fine: a reader can look at them. It is the *abstractions* that fail.

**Plain is not the same as loose, and the first draft of the consent question proved it.** It said
*"Where one of your existing skills is really just one job, it becomes an agent and the old skill is
removed"* — readable, and wrong about the common case. Most skills **survive**: one holding a command
or script is reduced to it, one fronting data is never deleted because that would strand the files,
and one that builds agents is untouched (`conversion-taxonomy.md` § The remainder test, § Skills are
the gateway). **A consent question that overstates what gets deleted asks the user to authorize
something broader than what happens**, which is the one kind of inaccuracy a consent question cannot
carry. Simplify the words; never the facts.

*Added 2026-08-03 after the first real run. The backup question rendered as **"Archive the tree before
anything is written?"** with an option reading **"Costs the sweep: conversions downgrade to
register-the-employee-and-leave-the-skill — two live paths for one job instead of one."** Every word of
that is accurate and it is unanswerable by the person being asked. **No question wording was specified
anywhere**, so each question was composed from procedure prose written for agents, and the register came
with it. Specifying the words is the fix; a rule about tone would not have been.*

---

## Step 0.2 — Backup  (question 2 of 6)

**Ask, then take the backup** (`procedures/backup.md`) — before any other gate writes anything.

**Use this wording.** It is not a suggestion to paraphrase — paraphrasing it is what produced the
defect above:

> **Back up your project first?**
> This copies `.claude/` and `CLAUDE.md` into a zip file. If you don't like what this run does, run
> `/workforce restore` and everything goes back exactly as it is now.
>
> 1. **Back up first** *(recommended)* — Takes a few seconds, and the whole run becomes undoable.
> 2. **Skip the backup** — The run still works and nothing is lost. But your existing skills stay
>    where they are instead of being cleaned up, so a few jobs will have two copies until you delete
>    the old ones yourself.

**Second object on this call — the session advisor**, its current `advisorModel` (Step 0.3) rendered as the
one-click `(current)` option (§ What "pre-selected" means on screen):

> **An advisor for you?**
> It runs alongside you, not inside any agent — a second opinion on what you are doing. Pick the blank
> field and type **none** if you do not want one.

It offers the same model pool as the model budget, in the same cost order, and **takes as its
recommendation the pool row whose Notes cell names the session advisor** (`org-config.template.md`
§ Model statics, row 1 as shipped, `claude-fable-5-2`), marked `(recommended)` in place. On a first run
its default is the shipped cell in `org-config.template.md` § Session advisor — `claude-fable-5-2` as
shipped since 2026-12-21, the recommendation itself, so it renders once as `(recommended)` (§ Step 0.4a;
§ What "pre-selected" means on screen); a
recorded `advisorModel` is the `(current)` option instead (Step 0.3), placed last
if the pool no longer carries it. Typing
**none** in the blank field removes the `advisorModel` key from settings
entirely (§ Step 0.4a; `org-config.template.md` § Session advisor) — it is never written as an empty or
sentinel value. It sits here rather than with the lanes because it is not a lane: it reaches no
employee, it has no effort setting, and putting it among the four made the two budgets offer different
categories — which is the mismatch this arrangement exists to remove.

**This object sets the host's built-in advisor, which Claude Code says is deprecated and turns off on
January 5** (read on 2.1.354, 2026-12-21). Until then the question and the key work as described. The
second opinion that does not depend on it is the shipped `workforce-advisor` agent
(`org-config.template.md` § Session advisor), which no question here sets.

**Third object on this call — your time zone.** It sets the zone Claude Code shows times in, such as
the `done 7:55 PM` at the end of a turn (`platform.md` § Fact 27). Like the advisor it is not a lane and
reaches no employee, so it rides this call rather than taking a seventh question. User request,
2026-10-20: *"could we add a timezone picker in the audit questions?"*

Before rendering, run the shipped script for its candidates:

```bash
TZB="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/timezone/bin/wf-timezone"; [ -x "$TZB" ] || TZB="${CLAUDE_PROJECT_DIR:-$PWD}/.claude/skills/timezone/bin/wf-timezone"
"$TZB" --root "${CLAUDE_PROJECT_DIR:-$PWD}" show --json
```

> **Which time zone should Claude Code show times in?**
> This sets the time Claude Code prints when it finishes a job, for every project on this machine.
> Type any zone name in the blank field, like `America/New_York`, or **none** to use this machine's
> clock.

One option per entry in `candidates`, in the order the script gives, at most four. The label is the
zone; a candidate with `current: true` is the `(current)` option and one with `recommended: true` is
`(recommended)` (§ What "pre-selected" means on screen). The description is `Now <now>` and the
candidate's `note`, which says when a zone is only a guess from the user's commit times. The script
decides the order and the labels, so no part of this list is assembled by hand.

**The answer is applied right after the backup is taken**, by the same script: a zone runs
`"$TZB" set <zone>`, **none** runs `"$TZB" clear`, and keeping the `(current)` option runs nothing. It
writes `env.TZ` into the USER settings file, outside the tree the backup archives, so `INV-BACKUP`'s
count of writes before it is unchanged. Under `--review` nothing is written and the receipt says
`would set`. If the classifier refuses the write, hand the user the one-line `! <set_command> <zone>`
built from the script's own output (`timezone` skill § When the write is refused). The Budget Receipt
reports the value the script printed after `verified on disk`, and says that Claude Code's own clock
follows it after a restart.

**Declining is answered, not refused.** `declined` is a fourth state beside the three below, and it
costs exactly what a `failed` backup costs: conversions downgrade to
**register-the-employee-and-leave-the-skill**, two live paths instead of one, and the sweep does not
run. Say that in the question. A user who declines having been told the cost has made a decision; one
who declines without being told has been allowed to make a mistake quietly.

*The backup is declinable by user directive (2026-08-01). The risk that it is declined on the run
that needed it is answered by pricing the decline in the question and degrading the run, never by
removing the choice.*

**A resumed run takes no new backup:** this archive is its undo, and `wf-audit start` starts fresh if
it is gone or changed. If files it covers changed while the run was stopped, `start` names them and
takes a second archive before any write, under the recorded answer and without asking (none after
`declined`). The second undoes only the resumed run's writes; the first, the whole audit and those
changes too.

**Under `--review`: skipped, and reported as `skipped (--review writes nothing)`.** Not "taken" and not
"failed" — a third state, because a review run has nothing to protect: it makes no change a backup would
roll back. `INV-BACKUP` still prints, with that state and `0 writes preceded it`, since a missing line
and an inapplicable gate must not look the same.

The run prints **`INV-BACKUP`** — taken, and the number of writes that preceded it, which must be zero
(`references/invariants.md`).

**The rule is "before the first write of the run", not "first in the execution phase".** An earlier
revision said the latter, and it was wrong: Step 0.6 then wrote canary fixtures into `.claude/agents/`,
and the execution phase is Step 6. A backup taken there captured a tree workforce had already modified,
so `restore` would have put that run's fixtures back as though the user had written them — the archive claims to
be pre-audit state and is not. Whatever the first writing gate becomes, the backup precedes it.

**Failed and empty are two different states.** Conflating them is how a run either blocks for no reason
or proceeds without the protection it thinks it has:

| State | Meaning | Consequence |
|---|---|---|
| `taken` | backup written and verified | proceed normally; full conversion available |
| `no-content` | nothing to archive — no `CLAUDE.md`, no `.claude/`; `zip` reports "Nothing to do" | **proceed normally.** Nothing exists to protect, and only creation follows |
| `failed` | content existed and the backup could not be written or verified | proceed; conversions downgrade to **register-the-employee-and-leave-the-skill** — two live paths instead of one. Degraded, safe, and reported |
| `declined` | the user answered question 2 with no | **the same downgrade as `failed`**, and reported as a choice rather than a fault. Never rendered as an error, and never retried by asking again mid-run |

A `failed` backup is never silently upgraded to "good enough". The report names the state, not just a
✗ — "backup failed (disk full); conversions restricted to non-destructive" is actionable, and a bare
✗ is not.

**`declined` and `failed` share a consequence and must not share a line.** One is a decision and the
other is a fault: reporting a declined backup as a failure tells the user something went wrong when
nothing did, and reporting a failure as a decline attributes a disk error to them. `INV-BACKUP` prints
the state by name for exactly this reason.

## Step 0.3 — Companion skills

**Six companions, owed in two scopes, and only the first group is this step's to write.** No question,
no checklist.

- **Core** — `org`, `operating-principles`, `personnel-ledger`
- **Evaluators** — `code-evaluator`, `text-eval`, `security-evaluator` (`references/evaluators.md`)

**The three Core companions are MATERIALIZED into the project from doctrine** — generated or written out
of a reference body, never copied from a shipped skill directory, because none of the three ships as
one. `org` is generated by `org index` (`procedures/org.md` step 2); `operating-principles` and
`personnel-ledger` are written from their reference bodies.

**The three evaluators are NOT materialized here. They ship in the user install** as complete sibling
skills beside `skills/workforce/` (`manifest.txt` § sibling; `update.md` § The four evaluators come with
it), under the user's 2026-09-10 directive that the evaluators and workforce are self-contained in the
user install and `update` is the whole propagation path. This step checks that each is REACHABLE, project
copy first, then the install; `audit` Step 6-F retires a project's own copy in the same run. An evaluator
reachable in no scope is a `/workforce update` remedy, reported by name, never written into the project.
*Corrected 2026-09-16: this step still listed the evaluators as written from `references/evaluators.md`
and said "there is no `workforce/skills/`", contradicting § `INV-COMPANIONS` below and Step 6-F since
1.52.0 (DEF-Q-18).*

**STOP — "nothing ships to copy" is NEVER a reason to skip a Core companion. Absence is not the absence
of a source — absence is the trigger to materialize it.** A literal run once reasoned *"the distribution
ships none → install none"* and skipped every companion, the mandatory `/org` among them. IF a run is
about to skip a Core companion because it found no shipped directory to copy → it has inverted the rule:
materialize it from the doctrine named above.

**`wf-companion` IS THE PRODUCER FOR AN ABSENT COMPANION. Run it; do not perform this by hand.**

```
"$WF/bin/wf-companion" --root "${CLAUDE_PROJECT_DIR:-$PWD}"            # report what is owed
"$WF/bin/wf-companion" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute  # materialize it
```

It creates each absent Core companion from shipped source — `/org` from `templates.md` § `/org` plus
the canonical dispatch CHECKPOINT copied byte-for-byte out of `procedures/org.md`, the other two from
their reference bodies — reads each one back, checks it opens with loadable frontmatter, and **exits
non-zero when a Core companion is absent, in report mode as well as under `--execute`.** Absence is a
FAIL per `invariants.md` row 23, and the mechanism has to agree with the rule.

*Added 2026-09-11, and it is the fix for the defect this whole gate was already written against. The
gate's prose was correct and complete; the two mechanisms that touched the path both declined the
absent case — `wf-companion` said "ABSENT is not this script's job to fix. Step 0.3 materializes
companions" and returned 0, and `wf-conform` only COUNTED. Step 0.3 is prose, so absence had ZERO
owners rather than the two the refusal was avoiding. **MEASURED on a remote host: a two-hour `audit`
on a fresh project finished with no `.claude/skills/org/SKILL.md` and nothing in the run said so.*

**`/org` is GENERATED, not a companion-copy.** Do not treat it as a copy-install that "ships none."
`wf-companion` materializes it here, and `org index` — which runs UNCONDITIONALLY at audit Step 6, in
every scope — refreshes its CHECKPOINT region at
`${CLAUDE_PROJECT_DIR}/.claude/skills/org/SKILL.md` (`references/scopes.md` § The `/org` receptionist is
project-local). **Both read the same span through the same function, so the created copy and the
refreshed copy cannot drift.** This gate never reports `/org` absent-and-skipped: it either
materializes it or fails.

**This gate fires in every mode — greenfield, charter-first, and brownfield alike**
(`procedures/audit/step-1-survey.md` § Step 1a). Creation and re-audit run the one materialization path, not two
(`SKILL.md` Core Principle 7c); a companion rule added here reaches both.

Absent → materialized and reported. **The gate never uninstalls** — removal is always a separate,
deliberate act.

**`INV-COMPANIONS` — the counted line this gate owes** (`references/invariants.md` row 23). Computed
before the sweep and printed at close. **The two groups are owed in two different SCOPES and the line
says which** — the three Core companions exist at
`${CLAUDE_PROJECT_DIR}/.claude/skills/<name>/SKILL.md` (`org`, materialized by `wf-companion` and
refreshed by `org index`; `operating-principles`; `personnel-ledger`), and the three evaluators are
**reachable in either scope, project first**, because they ship in the user install and Step 6-F
retires the project's copies in this same run. *Corrected 2026-09-11: this demanded all six
project-local, so a correctly-audited project failed the row naming three evaluators the same audit had
just removed — and a row red on every healthy tree is a row nobody reads, which is how an absent `/org`
arrived as a fourth name nobody looked at.* An
absence is a FAIL, never a report: a companion the run could not materialize names the precondition that
refused it, or the row is `NOT UPHELD` and blocks the sweep. `/org` specifically is generated by
`org index`; its absence after the run is a hard failure, not a shadowing-copy finding.

```
INV-COMPANIONS  6 of 6 · project-local 3/3: org (wf-companion) · operating-principles · personnel-ledger
                · install-scope 3/3: code-evaluator · text-eval · security-evaluator · 0 absent
```

### Three states, not two — and the third is the common one

*"All present → a one-line notice"* was the whole rule for a present companion, and it treats a
retargeted skill as if it were the shipped one. On the first real target every companion that existed
was **customized**: `text-eval` retargeted and carrying user spans, `image-eval` with its palette check
**inverted for that project** — *"flag drift rather than sameness"* — and two of its inherited
directives preserved verbatim as deliberately inert.

| State | Detection | Action |
|---|---|---|
| **ABSENT** | no directory | **materialize from doctrine, via the producer** — `wf-companion --execute` creates all three Core companions (`org`, `operating-principles`, `personnel-ledger`) from shipped source and reads each back; an evaluator unreachable in EVERY scope is a `/workforce update` remedy, not an audit one. Never "install the shipped version": nothing ships to copy |
| **PRESENT, UNMODIFIED** | every region carries a `workforce` marker, nothing outside them | maintain normally |
| **PRESENT, CUSTOMIZED** | *any* of: prose outside every managed marker · an `origin: user` span · another generator's marker · a dated superseding amendment | **converts. Never overwritten, never skipped** |

**A customized companion is a conversion input, not an obstacle.** It is the project's own adaptation of
a generic capability, and it usually encodes something the shipped version does not know — an inverted
rule, a retargeted vocabulary, a directive that supersedes a default *for this project only*. The
shipped version is the newcomer; **the customization is the requirement.**

**The forcible append respects this.** `evaluators.md` § Forcible propagation appends new shipped
entries into a machine-owned region unconditionally, and on a customized catalog that is how a shipped
rule lands beside the inverted rule that replaced it — two contradictory entries in one catalog, both
looking authoritative. Before appending, check whether the shipped entry is one the project has
**superseded**; a superseded entry is reported, never appended. `catalog-unappendable` already covers
the immutable case (Step 0.7); this covers the larger one.

**Report every customization found, by path and kind.** A companion converted without saying what was
preserved is indistinguishable from one that was overwritten.

**A customized data-skill companion gains the contract sections it lacks, and nothing else.**
`personnel-ledger` is a data skill, and `verify` fails any data skill missing a required section
(`data-skills.md` § Required sections). A customized copy is never overwritten, so `wf-companion
--execute` (Step 4) APPENDS each missing section from shipped source, below a note saying so, and
leaves every existing byte where it was. It prints `appended <section>` and counts it in `INV-CORE`. A
differently named section is not taken as the missing one. Measured 2026-09-15 on pythom-space:
`## Layout` stays as written, and `## Schema` is appended stating the flat layout.

**Evaluator catalogs install on ABSENCE ALONE — never gated on a declared department.** This is
claude-enforcer's `DEC-2026-06-12-install-on-absence`: an all-coding project got no text evaluator because
nothing declared a creative lane, and the audit *defended* the non-build. That defense was rejected.
Absence of the catalog is the trigger; nothing else.

**Present catalogs receive unconditional maintenance regardless of any checkbox — but the append
itself waits for Step 0.7.** The version comparison runs here; the *write* runs after the
`catalog-unappendable` state is known, because a catalog whose content sits inside an immutable span
may not be appended at all (`evaluators.md` § When the catalog cannot be appended). Appending at this
step would write into an immutable span before the gate that forbids it had run. The version comparison
and forcible append (`evaluators.md` § Forcible propagation) are maintenance of something already
installed, not a new install, so they run whether or not anything was checked. A growing catalog that does
not reach installed copies only ever helps new projects.

**Read the current `advisorModel` from the project's settings** (both `.claude/settings.json` and
`.claude/settings.local.json`). Its value is the advisor object's `(current)` option on the backup call (Step 0.2). The budget
decides what happens — not this gate.

## Step 0.4 — Model budget, effort budget

**Before the first budget call, move every recorded choice of a superseded model to its successor**
(`org-config.template.md` § Superseded models), so no budget object offers a value the pool replaced
as the project's `(current)` one:

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-model-lanes" --root <absolute project root> --heal-superseded --execute
```

Print every `MODEL MOVED` line it returns in the run report. It runs once per project: an ID the
project was already moved off is never moved again, so a value the user chose by hand afterward is
read as the `(current)` option like any other. Usually it prints nothing, because the session this
audit runs in moved it at session start. Under `--review`: the same command without `--execute`,
which prints `MODEL WOULD MOVE` and writes nothing.

Four `AskUserQuestion` calls in total: the model budget is two calls and the effort budget is two calls,
fixed regardless of headcount (`references/org-config.template.md` § The four lanes). `AskUserQuestion`
accepts **at most four** objects per call, and the five lanes overflow it, so each budget splits into two
calls — a structural call of three objects (analytical Lead, analytical IC, code) and a creative call of
two (creative-text, creative-visual).

**BLOCKING — both budgets offer the SAME five categories, grouped identically: `analytical · Lead`,
`analytical · IC`, `code` on Call A; `creative-text`, `creative-visual` on Call B.** One canonical set,
owned by `org-config.template.md` § The four lanes and restated in neither budget. A category added to
one is added to both in the same change, or the two budgets disagree about what a lane is
(`SKILL.md` Core Principle 7c). The grouping is identical for model and effort so the two budgets offer
the same categories in the same order.

**No call may carry more than four objects — `AskUserQuestion` accepts at most four.** The advisor was a
fifth object on the model call until 2026-08-04 and the call could not render; it is now an object on the
backup call (§ Step 0.2), where it belongs, because the advisor is not a lane. The creative lane split
took the lanes to five, which is itself over the cap — hence the two-call split for each budget.

**Every one of these four calls reads its header and body from `org-config.template.md` § Budget
question wording and from nowhere else** — exactly as each reads its lane list from § The four lanes
and its pool from § Model statics. The caller reads that header and body from the template
and renders them verbatim above its option set, assembling no part of the wording by hand. The sub-sections below name which wording block each call takes; none of them retypes it.
Restating the copy in a sub-section is the same drift as restating the pool, and § Budget question
wording is its one home.

### Step 0.4a — Model budget, Call A  (question 3 of 6 · 3 objects)

The structural call: the three non-creative lanes.

| Object | What it sets |
|---|---|
| analytical — Lead | the Lead default. **There is no separate tier question**: the analytical lane supplies it |
| analytical — IC | the IC default, same reason |
| code | one model for the whole code lane, no tier split |

Wording: this call takes **Wording: model / CALL A** (§ Step 0.4 sole-source rule above). Keeping the
internal lane names out of that question text is the object labels' business, and § How every
question is worded owns that rule.

### Step 0.4b — Model budget, Call B  (question 4 of 6 · 2 objects)

The creative call: the two generative lanes.

| Object | What it sets |
|---|---|
| creative-text | one model for generative writing and copy, no tier split |
| creative-visual | one model for graphics and frontend design, no tier split |

Wording: this call takes **Wording: model / CALL B** (§ Step 0.4 sole-source rule above).

Each model object offers the statics from `org-config.template.md` § Model statics, in the order listed
there, plus "Other" for a hand-typed model ID. A lane whose recommended model sits outside the pool
(creative-visual is the one lane sanctioned to, and none does in the template as shipped since 2026-09-02)
has it offered FIRST in that lane's options as a first-class `(recommended)` choice, with the cheapest
pool model dropped from that lane's slate to fit the four-option cap; "Other" reverts to a plain
hand-typed catch-all there (`org-config.template.md` § Model statics). **No CEO question** — the CEO
is the main session and runs on whatever model the user chose for their Claude Code session.

**Both model calls apply the rules below.** The pool statics are
read from the shipped template's § Model statics and from nowhere else — never from the project's
`org-config.md`, even when a legacy instantiation left a `## Model statics` section inside it. Such a
section is reported as a stale legacy artifact and read past, never clobbered (`org-config.template.md`
§ Model statics). Reading the pool from
a co-located stale copy is exactly how a re-audited project once proposed a stale pool and dropped the
lower-cost static the template had since added.

**This option set is DERIVED FROM ONE SOURCE, and the source is the shipped template.** Read the pool
from `org-config.template.md` § Model statics and from nowhere else; offer the lanes in the template's
cost order; mark each lane's recommended model `(recommended)` **in place** from the Notes column; and
label the recorded value `(current)` on a re-audit ({R}). Where the project's own
`org-config.md` carries a `## Model statics` section, report it as a stale legacy artifact and read
past it — never clobber it, and never read the pool from it.

*Until the simplification release this was emitted by `wf-model-budget`, a shipped script that made the
derivation a pure function of the template. It was removed on the user's explicit marks
(`changes/1.30.2.md`), so the rule is prose again and the reader performs the derivation. The history
is kept because it is the reason the rule is worded this tightly:* the sole-source rule stood as prose
alone until 2026-08-20, when a re-audit read the project's stale section and rendered the pool the
template had since dropped — a superseded static shown as an option, the lower-cost IC static absent,
and the analytical recommendation left undifferentiated rather than split by tier. A prose rule bites
only the inputs a reader happens to read correctly, which is why the drift was inconsistent across
projects. Regression fixture: `modelbudget-stale-reaudit`.

**There is no mechanical floor under this rule, and that is a stated gap rather than an omission.**
`wf-budget-guard` was a `PreToolUse` hook on `AskUserQuestion` that blocked any picker whose options
were not the emitter's, and it went with the emitters it read (`changes/1.30.2.md`). Measured
2026-09-02 on a v1.8.0 install: a re-audit of `apps-odyssey-alive` read the project's stale
`## Model statics`, rendered the retired frontier pick as a static and the current pin as
`(Recommended)`, and never ran the script — with this paragraph and two others in front of it. That
measurement is why the gap is named here instead of being left for a reader to discover: this rule has
failed against attentive readers before, and nothing now catches it when it does.

**That order is by cost, and a recommendation never changes it.** Append `(recommended)` to the label of
whichever static the table recommends for THIS object's lane — the analytical objects take the analytical
pick, code takes code, and creative-text takes its pool pick — and leave it sitting where the cost ranking
put it. The ONE exception is a lane recommended a model outside the pool (creative-visual is the one
lane sanctioned to be; as shipped since 2026-09-02, none is): an out-of-pool model has no cost-ranked pool
row, so it leads that lane's options as a first-class `(recommended)` choice
and the cheapest pool model is dropped from that lane's slate to fit the four-option cap.
**Never promote an in-pool recommendation to the first position.** The host convention is that a
recommended option leads the list; for the pool that convention is wrong here and is overridden on
purpose, because the list is ranked by price and the ranking is what lets a user read the cost of a
choice at a glance. The out-of-pool exception is the case noted just above. The advisor object takes
the recommendation § Model statics names for it (§ Step 0.2). Never move a row to express one, and never re-annotate the Notes column to shift which
model reads as recommended — that is a change to the question the user sees, and it is theirs to make.

**On a first run there is no recorded value, and the default is still deterministic.**
Resolve each object's default in priority order: (1) the value in this project's `org-config.md` when one
is present — a re-audit; ELSE (2) the lane's **shipped default**, its cell in `org-config.template.md`
§ The four lanes (the advisor's in § Session advisor). There is no third fallback —
**a first run defaults to the shipped default** —
never the first or most-expensive static, and never unset, so the shipped default is the forced budget
selection unless the user overrides it, identically on every project. This is a VALUE default and is
orthogonal to list POSITION: it does not reorder the options and does not promote the default or the
recommended static to the first position; the ordering rule above — position never moves to surface a
pick — STANDS.

**The shipped default and the recommendation are two things, and as shipped they agree on every
object.** The recommendation is the Notes-column label (§ Model statics); the shipped default is what a
project that has never been audited already runs on. Since 2026-12-21 they name the same model on every
lane and on the advisor (`org-config.template.md` § Model statics, *A recommendation is not a default
either*), so a first run shows each object's one model as `(recommended)`. An object whose two differ
would show both labels (§ What "pre-selected" means on screen); that rendering is kept for a template
that separates them again and is not exercised as shipped. *Until 2026-11-05 this rule read "a first run
defaults to the recommendation". From 2026-11-05 to 2026-12-21 the two differed on creative-visual and
the advisor: `claude-fable-5-2` recommended, `claude-opus-5-5` the default, because the frontier model
needs an account with access to it. The user's request of 2026-12-21 made every shipped default its
recommendation, the advisor's included.*

**The advisor object lives on the backup call** (§ Step 0.2), its `(current)` option read from
`advisorModel` in project settings (Step 0.3). Choosing a model writes `advisorModel`;
typing **none** in the blank field removes the key entirely. It runs only in the main session and does not compound with spawned
employees, **which is why it has no effort object** — nothing spawns at an effort level it controls, and
that permanent asymmetry is exactly why it may not sit among the lanes.

### Step 0.4c — Effort budget, Call A  (question 5 of 6 · 3 objects)

The structural call: the same three lanes as the model budget's Call A, in the same order.

Wording: this call takes **Wording: effort / CALL A** (§ Step 0.4 sole-source rule above).

**The same three categories as Step 0.4a, in the same order** — `analytical · Lead`, `analytical · IC`,
`code`. The grouping matches the model budget's Call A exactly, so the two budgets agree about what a
lane is.

### Step 0.4d — Effort budget, Call B  (question 6 of 6 · 2 objects)

The creative call: the same two lanes as the model budget's Call B.

Wording: this call takes **Wording: effort / CALL B** (§ Step 0.4 sole-source rule above).

**The same two categories as Step 0.4b, in the same order** — `creative-text`, `creative-visual`. Both
recommend `medium` deliberately (`org-config.template.md` § Effort statics): generative work does not
start at high token cost, and the higher rungs are opt-in cost the user chooses.

**Both effort calls apply the rules below.** **The rungs are offered most expensive first**, in the order
given by `org-config.template.md` § Effort statics, and **the recommendation rule is the model budget's
rule unchanged**: `(recommended)` marks the lane's current rung where that order puts it and never
promotes it to the first position. The model and effort calls render back to back and must not be ordered
by opposite conventions. Offer only the rungs the lane's selected model supports, and never invent one —
the ladder is the complete set, so there is no "Other" here.

**The default resolves exactly as the model budget's does, and renders as its label** (§ Step 0.4a): (1) the rung in
this project's `org-config.md` when present — a re-audit; ELSE (2) the lane's recommended rung (§ Effort
statics recommendation table). There is no third fallback —
**a first run defaults to the recommended rung** —
never the most-expensive rung and never unset, so the recommendation is the forced budget selection
unless the user overrides it. It is a VALUE default, orthogonal to list POSITION: it neither reorders
the ladder nor promotes the recommended rung to the first position, and the position rule above STANDS.
The lane's *current value* is a separate seed used only for ladder windowing and is simply empty on a
first run (below); the default is never empty.

**`AskUserQuestion` caps options at four, and the full ladder is five** (`max`/`xhigh`/`high`/`medium`/
`low`). Where the selected model supports five rungs, offer the **four nearest the recommended rung** —
always including the recommended rung and the lane's current value — and drop the far end the lane will
not reach (`low` for a `high`-recommended lane; `max` for a `medium`-recommended one). Where the model
supports four or fewer, offer them all — `claude-opus-4-6`, reachable through "Other", has no `xhigh`,
so a lane on it gets exactly `max`/`high`/`medium`/`low` (`org-config.template.md` § Effort statics).
As shipped, both creative lanes' models span all five rungs — creative-text's `claude-sonnet-5-6`
(`references/platform.md` fact 12d) and creative-visual's `claude-opus-5-6` (fact 12c) — so each is
offered the four nearest its `medium` recommendation: `xhigh`/`high`/`medium`/`low`, dropping the far
`max` end. A model that supports no effort at
all renders **no effort object** for its lane — not a blank one.

**This option set is DERIVED HERE, from the template and the platform facts.** Read the ladder and the
per-lane recommended rung from `org-config.template.md` § Effort statics, per-model rung availability
from `references/platform.md`, and the call's header and body from § Budget question wording — then
render both calls whole, deriving no ladder, no window and no question text from a project's own file.

*Emitted by `wf-effort-budget` until the simplification release removed it on the user's explicit marks
(`changes/1.30.2.md`).* The model half of this budget was mechanised on 2026-08-20 and the effort half was left on prose,
so it went on being reconstructed from a project's own file: a session rebuilding the budget questions
reproduced the stale lane structure it found in an instantiated `org-config.md` (reported 2026-08-26).
A lane's ladder depends on the model that lane resolved to, which is precisely the part a reader
reconstructs wrongly. Regression fixtures: `effortbudget-drift-regression`, `effortbudget-stale-embedded`.

**The pre-check cannot come from the Step 2 panel**, which has not run yet — this gate fires in setup
and Step 2 designs the org later (`procedures/audit/step-2-design.md` § Step 2). Seed it from
`org-config.md` where a prior run recorded it; on a first run it is simply empty.

### Which departments are in which lane is NOT a question

It is derived at Step 2 from the work, then reported — never asked, because a per-department question
scales with headcount and the fixed-object budget exists to prevent exactly that.

**Assignment is per EMPLOYEE, from the work its handbook describes — not per department.** Generative
work is **always creative** — a floor, not a default, and not overridable by the classifier
(`org-config.template.md` § Creative): writing prose or copy routes to `creative-text`, and generating
images, visual design, or frontend design routes to `creative-visual`. But a support role inside a
creative department — research, review, ops, analysis — is **analytical**, not creative, and routes to
the analytical IC; the floor never covered it, because its work is not generative. A role genuinely
ambiguous between the two stays **creative** (the non-cheapening side, erring toward `creative-text`) and
is **named in the report** with the reading chosen and why. An employee matching no lane falls to
**analytical** and is likewise **named as unclassified**. Assignment is total and its residual is
reported; a role budgeted by a default nobody chose must never look like one budgeted deliberately.

**Never fabricate a model ID.** The shipped statics are the only IDs this project may propose;
anything else arrives via "Other."

**Every object renders every run**, its current value the one-click `(current)` option
({R}) — one click when nothing changed. A
marker may change a default; it may never drop a question.

The run prints **`INV-BUDGET`** — questions rendered against questions owed, **and the order they were
asked in** (`references/invariants.md`):

```
INV-BUDGET   rendered 6 of 6 owed · 6 messages · in order · decided prompt 1 (3 rows) · hand-backs 0
INV-BUDGET   rendered 6 of 6 owed · 2 messages · NOT in order — calls 2-4 shared one message · decided prompt 0 · hand-backs 1   UPHELD=false
INV-BUDGET   rendered 0 of 6 owed · headless: 3 asks held as rows
INV-BUDGET   would render 6 of 6 owed · would ask 2 rows · would hand back 1
```

**The order half is the run's own report, and it is advisory.** No hook can see sibling calls in one
message, so nothing enforces it (`SKILL.md` Core Principle 6): the run counts the messages that carried a
call and says whether each call was answered before the next was issued (§ Rendering the calls).

**`INV-BUDGET` fails in BOTH directions, and it used to fail in only one.** It read "every budget
question rendered," which catches a *missing* question and is blind to an *extra* one — so the budget was
a ceiling with a floor-only invariant. A run that renders seven questions is as much a violation as one
that renders five, and it is the more likely error: every added question feels locally justified.
Print `rendered N of <owed> owed`, where owed is 6, or 7 on a bare project that earns the charter
question, and **N greater than owed is UPHELD=false**, naming the surplus question verbatim.

*Added 2026-08-04, after a run asked a fifth question — "Are you migrating off claude-enforcer, or
running both systems?" — and held the org build on the answer. Three rules already forbade it: this
ceiling, the § below that says this gate does not ask, and the user directive in `SKILL.md` that
succession is not optional. None of the three was checkable, so all three were violated at once by a
question that reads perfectly reasonable in isolation.*

**The budgets print a receipt** (`procedures/audit/step-6-execute.md` Step 6). Assertions alone have failed to hold
this gate twice in claude-enforcer; a skipped question and an answered one must never look the same.

## Step 0.5 — VCS preflight

Report whether the project is version-controlled and whether the tree is dirty. **No VCS and a failed
backup → conversion refuses** (§ Step 0.2).

**Then run the ignore check here**, because the execution phase is about to create the directory it
covers. The rule is `procedures/verify.md` § The user's own files, which also states why nothing is
edited; this gate only runs it early enough to matter.

## Step 0.6 — Tier-canary readiness (writes nothing)

Registration requires a tier-canary result (`procedures/hire.md` § Preconditions). **The canary needs no
fixture and no head start:** `wf-apply --run-canary` defines its agents for one headless session
(`staging.md` § Phase C, `platform.md` fact 24), so they exist the moment the child starts and Step 4b
measures on its first attempt. This gate only settles what Step 4b will do:

- IF `platform-local.md` exists and its `MEASURED-ON` matches the running harness → the host is already
  measured, Step 4b returns `PASS (on record)`, and nothing is spawned.
- ELSE IF `command -v claude` finds nothing → report now that Step 4b will return `UNAVAILABLE`
  (`claude is not on PATH`), so the DEGRADED marks later in the run are legible rather than mysterious.
- ELSE → Step 4b runs the instrument.

**This gate writes nothing and spawns nothing** — and never writes an agent definition into any
`agents/` directory. *Until 2026-09-15 it was named "Write the canary fixtures" and put five agent files
into the user's `.claude/agents/`, where they sat in every session's agent menu; 1.30.2 removed the
fixtures on the user's marks and left this gate describing them for three releases.* It is not a
question and consumes no question slot.

**Under `--review`: the same three checks, and it writes nothing** — which is now true in both modes.
Report which branch applies; on the third, say that Step 4b would spawn four headless sessions and
write nothing unless the run records a PASS.

## Step 0.7 — Ownership and collision preflight (detect, then degrade — stated)

**Runs after the backup** (§ Step 0.2), because everything it finds changes what the run may write and
the backup must predate all of it. Reads the tree; writes nothing; asks nothing.

Four conditions, each with a **named state** the closing report reproduces. This gate never repairs, never
rewrites another generator's file, and never edits the project's `CLAUDE.md` — a detected condition
downgrades the run and says so. **A workaround is not one of the outcomes** (Failure-Attribution Gate
clause 7): the disposition is degraded and reported, or it is declined upward.

| Condition | How it is detected | State, and what it costs |
|---|---|---|
| **foreign-owned** | a skill's imperative content sits inside an `origin:` marker whose value is neither `user` nor `workforce` | `foreign-owned: <skill> (owner: <name>)`. Conversion refused for that skill — its owner rewrites `SKILL.md`, so the regenerated file and the new handbook would become two live copies of one job (`conversion-taxonomy.md` RETAIN rule 7). Under `succession: declared` the rule stands down, because a retired owner never runs again — and `verify` tests that premise rather than trusting it |
| **multi-origin** | one skill carries a `user`/immutable span **and** a foreign-generator span **and** unmarked imperative prose | `multi-origin: <skill>`. No RETAIN rule fires cleanly on these; the panel resolves conservatively, so **report the count and the reason it was conservative** rather than presenting RETAIN as a rule that fired |
| **name collision** | two `AGENT.md` files anywhere under `.claude/skills/**` declare the same `name:` | `collision: <name> (<n> files)`. Subfolders do not namespace (`platform.md` fact 5), so registering either one resolves silently. Nothing is registered into a colliding name; reported with every path |
| **catalog unappendable** | a present evaluator catalog is **immutable end to end** — every byte sits inside an `origin: … immutable` span, leaving no position to open a machine-owned region without writing into one | `catalog-unappendable: <catalog> (immutable end to end; spans: <file:line…>)`. The forcible append is **skipped**, not forced — see `evaluators.md` § When the catalog cannot be appended. **A missing machine-owned region is NOT this state** (a region is created at the end), and **a foreign version anchor is NOT this state** (workforce writes its own anchor); both were measured wrong on 2026-08-03. Name the file and the spans or do not claim it. This blocker stops the vendored append and workforce's own additions alike; an underivable supersession register withholds only the vendored half and is a *separate* report, never this one |

**Report all four states even when the count is zero.** "0 foreign-owned, 0 collisions" is what tells the
reader the gate ran; silence reads the same as a gate that never fired, which is the failure mode the
budget receipt exists to prevent one gate over.

### Read the succession marker here, and name the lever

This gate is also where `<!-- succession: -->` is read (`org-config.template.md` § Per-project markers), and
its value changes what Step 3 may convert. Print it as its own line, always: `succession: none
(coexistence)` or `succession: declared`.

**Succession from the superseded predecessor is the DEFAULT, not a lever** (`conversion-taxonomy.md`
§ SUCCESSION, and the user directive there). Where the census detects `skill-builder` as an owner, this
gate writes `declared | from: skill-builder` into a fresh `org-config.md` and says so — it does not ask,
because the consent question already told the user the predecessor is being replaced, and a second
question about the same fact is a stop the user pays for and learns nothing from.

**Succession is never a question.** Not as a fifth `AskUserQuestion`, not as an option list, not as a
"just checking" confirmation, and **never as a gate the org build waits behind**. A run that cannot
infer intent still writes `declared` where the census detected an owner and reports it — the opt-out is
a one-line edit the user can make afterward, which is a record they can overturn rather than a stop they
must answer. **IF a run is about to ask which system the user wants running → STOP and write the marker
instead.** The user directive in `SKILL.md` is the authority; this is its mechanism.

*Violated 2026-08-04 by a run that asked "Are you migrating off claude-enforcer, or running both
systems?", offered "Keep both — recommended" as option 1, and left the roster **designed but not built**
pending the answer. Every clause above already existed. The question looked reasonable in isolation
because the run had a genuine uncertainty — claude-enforcer had a recent commit — and the rule's answer
to genuine uncertainty is **declare and report**, not ask. Uncertainty is what the default is for.*

**An existing `org-config.md` is never overwritten.** A project that set `none` by hand keeps it, and
the run reports that it did — the default moved, the user's choice did not disappear.

**Under `none`, count what the mode refused and say the lever exists.** A run that leaves the library intact
because rules 3 and 7 fired looks identical to a run that found nothing to convert — and the user has no way
to tell which happened, or that a choice was ever available:

> `succession: none (coexistence)` — 31 skills eligible for conversion **only** under succession
> (26 multi-origin, 5 foreign-owned to `skill-builder`). `skill-builder` itself will be removed
> entirely. Set `<!-- succession: declared -->` in `.claude/workforce/org-config.md` to convert them;
> see `conversion-taxonomy.md` § SUCCESSION for what still refuses either way.

**This line is not optional and it is not a nudge.** `README.md` advertises `audit` as the migration path off
a superseded generator, so a user arriving that way has already been told takeover is the point. Refusing
every skill *and* not mentioning the mode that would convert them is how the promise and the behavior drifted
apart without either side reporting it.

**Never set the marker for the user.** Naming the count is reporting; writing `declared` on their behalf
would authorize demoting dozens of working skills from an inference about intent.

**A high foreign-owned count is not a defect in the project or in this gate.** A mature project managed by
another generator is the ordinary brownfield case: conversion yield near zero is the *correct* result there,
and the audit's value comes from the org it designs for work no skill covers (`org-design.md`). Never report
a low conversion count against a high foreign-owned count as a shortfall.

---

## Name collisions — LIVE blocks, NAMESPACE advises, and they are different questions

**A same-named pair is only a collision where the harness resolves names.** Agents resolve from
`.claude/agents/` and `~/.claude/agents/` and nowhere else (`platform.md` fact 5). Two entries *there*
sharing a `name:` is **LIVE**: one silently never loads, and that blocks precondition 1(b) of the
Atomic-or-Absent gate.

**An in-skill `AGENT.md` is not that.** Its skill loads it by path — *"Read
`.claude/skills/<skill>/agents/<x>/AGENT.md`"* — so its `name:` is documentation, not an address
(`staging.md` § The same constraint applies to workforce's own panel agents). Two skills carrying same-named templates collide over
nothing: separate files, deliberately different, each caller naming the one it wants.

| | Judged against | Verdict |
|---|---|---|
| **LIVE** | the resolving locations only, and both copies in ONE of the two scopes | **BLOCKING** — one employee is unreachable |
| **SHADOWED** | the resolving locations, one copy per scope, bytes differing | **ADVISORY** — the pair this distribution produces, and neither side is the run's to delete |
| **DUPLICATE** | the resolving locations, bytes identical | **ADVISORY** — same behaviour whichever resolves |
| **NAMESPACE** | the whole union, including in-skill `AGENT.md` | **ADVISORY** — constrains what workforce may *claim* for a new employee (`data-skills.md` § Naming), and says nothing about whether the target is broken |

**SHADOWED is advisory because no remedy for it lives inside the tree the run governs.**
`manifest.txt` carries `agent` rows, so `install` registers a shipped agent — the evaluator's
`code-design-advisor` and `deadcode-gardener`, and the generic `workforce-*` ones — into the agents/
directory of the scope it installed into, and a project keeping its own customized copy of that
evaluator registers the same name at project scope. `install` says what may be done about the other
scope — *"REPORTED, NEVER REMOVED. The other scope is not this install's to edit"* — and `scopes.md`
says everything an audit generates is written under `${CLAUDE_PROJECT_DIR}/.claude/`. A blocking
precondition whose only remedies are the user's home config or the project copy its own skill
requires is a report, not a gate.

*Measured 2026-10-02 on a live host: `character-scanner` registered in both scopes with differing
bytes, `wf-census` exit 2, and the project copy the one `text-eval/SKILL.md` requires — it emits the
Verification Preamble the install's copy does not mention. The run halted on a state nothing in it was
allowed to repair. Fourth instance of the class the three below record.* **Which scope the harness
resolves is NOT part of `platform.md` fact 5 and is unmeasured here, so the row names both copies and
asserts no winner.**

**Both print, always, including the zeroes.** `wf-census` reports them on separate lines.

*Measured 2026-08-03. The first real target had five reported collisions and **zero real ones**: three
were symlink aliases (`.claude/agents/x.md` → the in-skill file, same inode — the standard install
pattern), and the other two were per-skill validator templates that no `subagent_type` ever names.
Blocking on those would have halted the audit of a correctly configured project, and "fixing" them by
renaming the user's working files would have written the census's bug into the target. **This project
has now done that four times in its records and caught it every time by reproducing the count by hand
first.** The rule earned its place; follow it.*

---

## Permissions

**The org has to be able to run once the audit ends, and nothing was checking that it could.**
`update` and `vendor` write permission keys; `verify` reports on two of them. **`audit` — the command
everyone runs first, and the only one most users will ever run — touched permissions not at all.** A
fresh install could therefore finish, report a healthy org, and be unable to dispatch or run its own
mechanical checks, with every artifact on disk correct.

<!-- origin: user | immutable: true -->
> **"So what we need to make sure that we do is that when this project is running the audit that the
> permissions are reviewed in that file and updated forcibly to make sure that this is all gonna work
> right."**

*— Added 2026-08-03, source: user directive. The user's stated premise is that people will run this who
do not know much about permissions, and that agent permissions were deliberately left at default so
there is **one place** to edit them. Review is therefore not advisory here: an install that cannot run
is the failure this is written against.*

> **"perhaps they've excluded permissions on a certain object which might indicate why we may want to
> make sure that the agents have all of their own permissions so that we don't have to overwrite the
> users's preferences but maybe we should put up a warning flag if they're noticed."**

> **"maybe those any warnings specifically that have to do with permissions could be the last thing
> mentioned in after the audit is complete."**

*— Added 2026-08-03, source: user directive, same session, refining the first. An exclusion the user
wrote is **evidence of intent**, never an obstacle to route around. Permission findings are reported
**last, after the audit completes** — and they are reported, never asked: the question budget above is a
ceiling of four and this is not a fifth.*
<!-- /origin -->

### What the harness actually does — DOCUMENTED, not measured

**`platform.md` owns these facts; this table cites them and states what each one costs *here*.** They
are facts **14–17**, all DOCUMENTED and none canaried, so they **may inform this procedure and may not
block anyone's run** (`platform.md` § DOCUMENTED).

| Fact | Consequence here |
|---|---|
| 14 — omitting `tools:` inherits, it does not revoke | the common worry is unfounded; omission is a safe default, not a silent revocation |
| 4b (**measured**) — an explicit `tools:` is an exact list | unchanged, and the one row here that is not a documentation claim |
| 15 — subagents inherit the session's permission context | a grant the main session lacks is a grant no employee has, which is why this is an org-wide precondition and not a per-agent one |
| 16 — there is no per-agent `permissions:` field | the directive's literal form is not expressible in frontmatter; see below for the shape it does take |
| 17 — rules across scopes concatenate rather than replace | **the load-bearing one** — it is the guarantee behind `0 removed`, and the first that should be canaried |

Bare `"Bash"` grants all Bash commands (equivalent to `"Bash(*)"`), so the grant to add is one token.

### A FILE-PATH GRANT IS `Edit(path)` — never `Write(path)`

**MEASURED 2026-08-04, from the harness's own warning on a real tree it had granted:**

```
Permission allow rule (.claude/settings.local.json): Write(//…/odyssey-alive/**) is not
matched by file permission checks — only Edit(path) rules are.
Use Edit(//…/odyssey-alive/**) instead (Edit rules cover all file-editing tools).
```

`Edit(path)` covers **every file-editing tool**, `Write` included. `Write(path)` matches nothing — it
is accepted into the file, sits in `permissions.allow` looking like a grant, and grants nothing.

**This section is exactly where that costs something.** The user's directive above is that people will
run this who *"do not know much about permissions"* and that an install which cannot run is the failure
it is written against. A grant that reads as present and is inert is the same failure wearing the
evidence of its own fix — and it is this project's signature shape: **never claim a capability the
runtime will not deliver.**

**So a path grant is written once, as `Edit(…)`, and `Write(…)` is never emitted.** The pairing is not
belt-and-braces: it is one working rule beside one that does nothing, and the dead half is what a
session warns about on every start.

*Found because the harness said so out loud, on the run that had just written it. Both forms were
emitted for the same path, so the capability was never actually missing — which is precisely why
nothing else would have caught it.*

**AND THE RULE ABOVE IS NOT THE FIX — `wf-permissions` IS.** A sentence in a reference file is
advisory, it is not read on the run that matters, and **it cannot repair what is already on disk.**
Rules concatenate, so writing a correct grant never retracts a dead one: the warning recurs on every
session start until something removes the line. **Nothing shipped wrote permissions at all** before
this — the JSON was hand-composed on every run, which is the consumer-named/producer-assumed shape
four other defects here have had.

**So this step RUNS the repair, unasked, in-run:**

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="<project>/.claude/skills/workforce"
"$WF/bin/wf-permissions" --root "<project>" --apply
```

Print its `INV-PERMS` line (`references/invariants.md` row 41) — `dead · repaired · left · suspect` —
with the permission findings reported **last, after the audit completes**, per the user directive above.

| | |
|---|---|
| **workforce-owned** (named in `.settings-owned.json`) | **repaired.** Redundant beside a working `Edit(…)` → removed; load-bearing → converted, never dropped |
| **user-authored** | **reported, never modified** — the directive's own words: an exclusion the user wrote is evidence of intent |
| **the sidecar** | rewritten in the SAME gesture. A repaired rule left named there strands an entry `disband` would try to remove and never find |
| **unmeasured forms** | reported as advisory. Removing a rule that does work is worse than leaving one that does not |

`verify` runs the same script **without** `--apply`, so a dead grant is visible between audits rather
than only during one.

### The design the second directive asks for, and the shape it actually takes

The directive asks that agents carry their own permissions so the user's file need not be overwritten.
**There is no `permissions:` frontmatter field, so that is not literally available** — and saying so
plainly is required here rather than quietly substituting something adjacent.

**But the intent is satisfiable, by two facts pulling the same direction:**

1. **What an agent *may reach* is already per-agent** — `tools:` and `disallowedTools:` are exactly
   that, and every handbook already carries them. That is the capability boundary, and it lives with
   the employee, not in settings.
2. **What a tool *may do* is a settings rule — and settings rules concatenate.** So the thing the
   directive was written to prevent cannot happen: **adding a grant never removes a user's rule.** The
   two mechanisms sit at different levels and do not compete.

So the rule is: **add what is missing, remove nothing, report everything.**

### BLOCKING — this command never ADDS or ENABLES an `env` key, and removes exactly one

**No procedure in this project may add, edit, or enable an `env` key in any settings file.** The write
surface is `permissions.allow` / `permissions.deny` and the `.settings-owned.json` sidecar that records
what was added. An `env` key changes how the *whole host session* behaves, for every project and every
tool, which is categorically outside what "review the permissions so the org can run" authorizes.

**That prohibition is about ADDING capability, and it does not reach the one key that REMOVES the org's
own ceilings.** The asymmetry is the point: adding an `env` key grants the host a behavior nobody asked
for, while `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` left in place *silently disables* two mechanisms every
handbook this run writes depends on (facts 2d and 18). **Both directions are governed by the same
question — does the host end the run doing what the org's text says it does?** — and for years only one
direction was checked.

**`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` is named explicitly because it is the one that would look
helpful.** Setting it to `1` puts the session in agent-teams mode, and `platform.md` fact 2d measured
what that costs here: a named-teammate spawn **silently discards `disallowedTools:`**, so every IC's
tier ceiling depends on the half of its frontmatter that survives, and fact 18 documents that
`skills:` and `mcpServers:` are dropped in the same spawn form. **A run that enabled this flag would
be disabling two of its own load-bearing mechanisms and reporting a healthy org.** It is never written,
never suggested as a remedy, and its absence is never reported as a finding.

**If the flag is already set, what happens next depends on `succession:`, and on nothing else.** It is
frequently written by an *installer*, not by a person: `claude-enforcer`'s `install` sets it
unconditionally and its own `agents-teams.md` says so — *"The install script sets this automatically in
`.claude/settings.local.json`."* Found set in `apps-odyssey-alive` on 2026-08-03 and again in
`odyssey-alive` on 2026-08-04, in both cases without the user knowing.

| `succession:` | Action |
|---|---|
| `declared` (from `skill-builder`) | **REMOVE the key, and record it in `.settings-owned.json` so `disband` restores it.** The predecessor that wrote it is being removed by this same run |
| absent, or `none`, or any other owner | **report only, and name the likely source.** Something this project does not supersede owns that flag, and removing it would be undone by the next install of a system still in service |

**Why removal is correct under declared succession, and only there.** The standing objection was *"the
next `claude-enforcer` install undoes it."* Under succession that objection dissolves: the installer that
sets the flag belongs to the generator this run is deleting entirely, so there is no next install. The
flag is not a preference the user expressed — it is **residue of the superseded system**, which the user
directive at `SKILL.md` § Directives already governs: *"I don't want to leave any of the old system still
there that doesn't need to be there. it will be confusing."* A setting that silently voids every IC's
`disallowedTools:` is residue with teeth.

**Removal is a JSON-aware edit of that one key** — parse, delete, validate, write — never a rewrite of
the file, and never any other `env` key regardless of what else is found. Record it under a distinct
`env_removed` section of `.settings-owned.json`, storing the **prior value** and not merely the name, so
`disband` restores it exactly. **Under `--review`, print `would remove` and change nothing.**

**BLOCKING — remove it only from the scope where it was found, and only from a scope this run
resolved.** `env` keys do not merge the way permission rules do (fact 17 covers `permissions`, not
`env`), so the flag lives in exactly one file and the run must name that file before touching it. **A
personal-scope `env` key is never edited by a project-scope run.** Two keys make this concrete on a real
host: `odyssey-alive` carries the agent-teams flag in `.claude/settings.local.json` while
`~/.claude/settings.json` carries the **spawn-depth key that `platform.md` fact 1 calls a *contract***
with the org's tier shape. **Removing the wrong one silently collapses the chain of command** — report
every `env` key found, in every scope, and delete the one named above from the one file that holds it.

Report it either way, in the permission findings at the end of the run — **removed** or **left, with its
likely source**: "`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` was enabled in <file>. Employees invoked as
named teammates lose `disallowedTools:` and `skills:` (platform.md facts 2d, 18), so every IC's tier
ceiling would have rested on the `tools:` allowlist alone." A removal is never silent: it is the one
`env` write this project makes, and the user learns of it in the same report that shows the grants.

*Amended 2026-08-04. This section read "it is not touched … then stop — the environment is not this
command's to change," and the run that followed it found the flag, wrote a correct paragraph about what
it costs, and left the org running against a host that voids its ceilings. **`Resolve all issues with
pizazz` names that outcome directly: "never close a finding by recording it. A flag is not a fix; a
default is not a decision."** The deferral to the user was real but misplaced — the question "which
system do you want running?" is precisely what `succession: declared` already answers.*

### Under `--review`

**Computes everything; writes nothing.** Resolve the settings file, compute the required set, diff it
against the union, and **print the block below exactly as it would appear** — with every `+` rendered
as `would add`. No settings write, no `.settings-owned.json`, no marker.

*Every writing gate declares its `--review` behavior in its own section (§ Every writing gate declares
its `--review` behavior, 400 lines above). **This one did not, for a full commit**, while writing
permission grants into `settings.local.json` — the same defect that section was created to close, in
the newest gate, and the one with the largest blast radius. Its own heading also read "read-only until
the report" while `procedures/audit.md` correctly says (in its Step 0 preamble) that it writes early and reports last;
the heading was describing the `--review` path as if it were the only path.*

### Procedure — Step 0.8

Runs at the end of Step 0, after the backup and before any writing gate.

1. **Resolve the file, do not choose it.** Read all four scopes in precedence order (managed, local,
   project, user — `scopes.md`). **Write to the file that already carries workforce keys; absent all
   four, write `.claude/settings.local.json`.** Print the resolved path. Never write managed settings.
2. **Compute the required set** from the org this run designed: `Agent` (without it every hop prompts —
   `scopes.md`), `Bash` where any employee's `## Verification` or any `## Mechanicals` row names a
   command, plus each MCP server named by a handbook grant.
3. **Add only what is absent FROM THE UNION OF ALL FOUR SCOPES, not from the write target.** Permission
   rules concatenate across scopes rather than replace (`platform.md` fact 17), so a grant present in
   user settings is already in force and adding a second copy to the project file is a redundant write
   into a file the user owns. *This step said only "add only what is absent" until the 2026-08-03 mock
   audit found the ambiguity: on the target, `Agent` was absent from `.claude/settings.local.json` and
   present in `~/.claude/settings.json`, so the two readings give opposite writes.*
3b. **Never widen a scoped grant into a blanket one.** If the project grants `Bash(pnpm lint:*)` and an
   employee needs `pnpm test:e2e`, add `Bash(pnpm test:e2e:*)` — **never bare `Bash`**. *The mock audit
   found this was the real risk: the target carries 282 narrowly-scoped `Bash(...)` rules and no blanket
   grant. Adding bare `Bash` removes nothing, so `0 removed` would print truthfully while the user's
   entire permissions posture was superseded by a wider rule. **Not overwriting a preference is not the
   same as not defeating it.*** Where the needed command cannot be scoped, report it and add nothing.
3c. **Ownership is recorded in `.claude/workforce/.settings-owned.json`**, never as markers inside the
   settings file — **JSON has no comments** (`enforcement.md` § The machine-owned region). Write the
   sidecar in the same transaction and read it back.
4. **A conflict is a finding, never an edit.** A required grant contradicted by an existing `deny` is
   reported with both lines quoted and the org's affected capability named. **It is never resolved by
   removing the user's rule** — that rule is the evidence of an intent this run does not have.
5. **Verify by re-reading**, and report `PERMISSIONS UNVERIFIED` if the re-read does not parse — never
   report a write that was not confirmed.

### When a write is refused ABOVE the permissions layer

**Step 0.8's write can be refused by a layer the permissions file does not reach, and this is
the defined response — without it a cold reader at this step has none.** `wf-permissions --apply`
edits the rules that constrain agents, which is self-modification by definition, and a
self-modification classifier sits **above** `permissions.allow` and can refuse the write no matter
what that file grants. MEASURED in a real run 2026-08-06: an agent already holding
`Edit(<project>/**)` — a grant that covers the settings file exactly — had the write refused
anyway, and escalating to the classifier's own allow-list was refused as the same category.
Reproduced a second time 2026-08-06 (run `audit-20260807T002052Z`): the additive write below was
blocked verbatim as *"denied by the Claude Code auto mode classifier … Blocked by classifier."* **The
block sits above the permissions layer**, so the response is not the ordinary one.

**Step 0.8 makes TWO distinct writes to the settings file, and a refusal must name which one it is —
they have different resumable remedies and conflating them hands the reader a command that reports
success without delivering the capability.**

| write | what it does | who performs it | resumable remedy on refusal |
|---|---|---|---|
| **the REPAIR** | removes dead `Write(path)` grants that match nothing | `wf-permissions --root <project> --apply` (a shipped script) | re-run that exact command (§ *So this step RUNS the repair*) |
| **the ADDITION** | adds the `Agent`, scoped `Bash(...)`, and MCP grants the designed org needs (steps 2–3c) | the run, or — when the classifier refuses it — the human, via `wf-settings-apply --grants` | `! wf-settings-apply --root <abs> --execute --grants -`, fed the computed scoped grant set (§ *ADDITION refused* below) |

**Re-running `wf-permissions --apply` is NOT the remedy for a refused ADDITION.** The repair exits 0
having removed zero dead grants, so a reader handed it sees a clean line and concludes the block is
cleared — while every `Bash(...)` the org needs is still absent. That is a remedy that reports success
without delivering the capability, which is this project's named signature failure. The ADDITION has its
own producer — `wf-settings-apply --grants` — and the two writes are handed over separately below.

1. **A permission rule cannot lift it**, so do not reach for one. Do not add a grant, do not
   widen one, and do not re-run `wf-permissions` expecting a different result: the broad
   `Edit(...)` already covering the path did not help, and another rule at the layer *below* the
   block cannot reach it. Advising a permission rule here is the one wrong answer this response
   exists to retract — the harness's own error text suggests it and is wrong on this class.
2. **There is no in-band self-service path.** Escalating to the classifier's own allow-list is
   itself refused as self-modification, so the run cannot clear its own block. **The only
   resolution is a human running the write**, and the run's remaining job is to hand that human
   the exact command.
3. **STOP and hand over the resumable remedy for the refused write — never route around the refusal.**
   Never a heredoc, an alternate tool, or a retry loop: routing around a self-modification
   refusal defeats its intent rather than satisfying the task, and a run that reaches for one has
   turned the audit into the thing the classifier exists to stop. **Hand over the remedy that
   actually performs the refused write, chosen by which of the two writes it was:**
   - **REPAIR refused** → print the `! wf-permissions --root <project> --apply` invocation this step
     runs above (§ *So this step RUNS the repair*) for the human to run via `!`.
   - **ADDITION refused** → hand the human the ONE command that performs it:
     `! wf-settings-apply --root <abs> --execute --grants -`, fed the exact scoped grant set the run
     computed at steps 2–3c (each scoped — `Bash(./bin/check:*)`, never bare `Bash`, rule 3b). The
     script resolves the settings file, adds only the absent grants, writes the `.settings-owned.json`
     ownership entries, and re-reads to confirm — so the human runs one command in their own shell, not
     a paste of JSON they must place by hand. **NEVER emit a copy-paste settings block; the producer
     exists.** A block the user hand-edits is the failure this section was rewritten to end.

   The run's own re-read on the human's reply is the confirmation. **And this
   refused write should already have been surfaced at § Step 0.05 — the settings preflight runs before
   any writing gate for exactly this reason** — so the human runs the one command at setup and the rest
   of the audit proceeds unblocked, rather than meeting the refusal at Step 6 and stopping.

**This is a reported, resumable outcome, not a failed run.** It is reported last with the other
permission findings, in the block below, as `REFUSED-ABOVE-PERMISSIONS` naming the refusal and
citing its HELD row (`procedures/discharge.md` § Classification, survivor 4). The command is printed
once, as that row's carrier, and never again in this block. The org is
reported as built with the one write a human must still run named, and the run continues; nothing
about this refusal aborts the audit.

**The classifier is not purely an obstacle, and this response is written to match that.** At
`procedures/audit/step-5-author.md` § the dispatch brief, an authoring agent that outlived its own T5
registration tried to `rm` a file it could not account for, and that same classifier's refusal is
the only reason nothing was lost. One refusal blocks a write and one refused a deletion; both are
the layer above this project saying no, and neither is a thing to defeat.

**The same exposure exists wherever an audit writes agent-constraining state, and the same
response governs.** The `env`-key removal above writes the same settings file; agent registration
and the model rewrite write `.claude/agents/**` frontmatter (`procedures/audit.md` Steps 5 and 6).
A refusal at any of them is reported with its own resumable `!` command and never routed around,
and the run's re-read on the human's reply confirms it. The command differs; the response does not.

**No change to `wf-permissions` fixes the REPAIR refusal.** The script does its whole job the instant
the write is allowed; the refusal is above it, so there is nothing for the program to catch or retry.
Treating a refusal above the permissions layer as a script bug would send `script-author` chasing
a defect that is not in the file.

**The ADDITION now has a shipped producer — `wf-settings-apply --grants` — and clause 3 hands over that
command rather than a block of JSON.** The producer takes the computed grant set, adds only what is
absent from the union of scopes, writes the `.settings-owned.json` sidecar, and re-reads to confirm. It
does NOT remove the human: the same classifier sits above the producer, so an agent running it is
refused exactly as the agent's direct edit was. What it removes is the *paste* — the human runs one
command in their own shell (`!`) instead of placing rules into a file by hand. *This paragraph read "no
shipped producer at all … its remedy today is the emitted copy-paste block" until 2026-08-08, when the
producer was built (`bin/wf-settings-apply`) after three runs on `apps-odyssey-alive` closed by handing
the user JSON. The punt named the fix and declined it; the fix is now the remedy.*

**And the recurrence is addressed at INSTALL, not per run.** The installer runs in the human's own
shell, which the classifier does not gate, so it writes `autoMode.environment`/`autoMode.allow` into
`~/.claude/settings.json` (USER scope — the classifier reads `autoMode` only from user/managed settings
and ignores project settings, so a repo cannot grant itself autonomy; verified against
code.claude.com/docs/en/auto-mode-config, harness 2.1.224) by calling the same `wf-settings-apply
--automode`. Where those entries clear the self-modification soft-block — measured with `claude
auto-mode config`, never assumed — the *agent's own* writes pass thereafter and no `!` command is needed
at all. So on a machine installed with this change, an audit does not surface `--automode`; Step 0.05
offers it only as a residual, when auto mode is measured active AND a write is still refused (a host
that treats self-modification as a *hard* block). The audit's job is the per-project grants and hooks,
which are computed here and unknown at install time; the machine-level grant is the installer's.

### Where it is reported — last, and this is the directive

**The permissions block is the final section of the run report, after the Execution Summary and after
the findings.** Not a question, not a mid-run stop, not an interleaved warning.

```
PERMISSIONS  .claude/settings.local.json          ← resolved, not assumed
  + Agent                    added
  + Bash(./bin/check:*)      added          ← scoped, never bare `Bash` (rule 3b)
  · Read                     already present
  ! Bash(rm:*) in deny       CONFLICT — left as-is; `records-ledger` verification may prompt
  2 added · 1 present · 1 conflict · 0 removed    ← always all four, including the zeroes
```

**All four counts, always, including the zeros** — `0 added` is a measurement that the org's needs were
already met; silence is not (`invariants.md`). **`0 removed` is printed on every run** because it is the
guarantee the second directive asks for, and a guarantee nobody prints is a guarantee nobody can check.

**A conflict does not fail the run.** It cannot: the behavior it rests on is DOCUMENTED and unmeasured,
and `platform.md` § DOCUMENTED bars an unverified fact from becoming a blocking check — the substitution
`procedure-for-procedures.md` already had to retract once. The org is reported as built, with the capability
that will prompt or fail named. **If these facts are ever measured, the conflict row may become
blocking, and the promotion belongs in the same edit that moves the row.**

---

## Step 0.9 — Spawn capability preflight (the measurement everything downstream consumes)

**Attempt one throwaway spawn. Whether it happens is the answer.** That is the whole gate, and it is
the last one before the survey because everything it feeds — the Step 2 design panel, Phase B cold
probes, the Step 4b tier canary — is a spawn.

**NEVER READ THE ANSWER ANYWHERE.** Not from a settings key, not from a cache, not from a flag name,
and — the case that actually happened — **not from the run's own ambient instructions.** A session
that reads a policy line and concludes it cannot spawn has measured the description of the behaviour,
which is precisely the substitution `platform.md` bars for documented facts and `legacy-markers.md`
bars for predecessor detection. The instruction is not the behaviour: its own condition is typically
*unless the user asks*, so a session carrying it may spawn perfectly well.

The throwaway is trivial by design — a built-in agent type, a prompt that asks for one token back, no
tools, no work product. It proves the channel, nothing else.

| Outcome | Meaning | What the run does |
|---|---|---|
| `AVAILABLE` | the spawn happened and returned | proceed normally; Step 2, Phase B, and Step 4b all run |
| `UNAVAILABLE` | the spawn did not happen | **apply the remedy below, re-attempt once, then proceed DEGRADED** if it still does not happen |

**On `UNAVAILABLE`, apply the remedy rather than reporting it.** The withdrawn-capability section of
`enforcement.md` names the fix, and this is the step that performs it:

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-claude-md" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --ensure-region --execute
```

That writes the generated region — which carries the standing cold-reader request — and **removes
nothing**: `--ensure-region` never classifies a user line, which is why Step 6's full `--execute` is
still a separate call after handbooks are in final position (`references/claude-md.md`).

**Then re-attempt the spawn exactly once, and record whichever happens.** Do not claim the remedy
worked, and do not claim it failed. **Whether the harness re-reads `CLAUDE.md` mid-session is
UNMEASURED** — the file may only reach the main session at session start, in which case the request
takes effect on the *next* run and this one still degrades. Both readings are consistent with the
evidence, so the report states the retry's actual result and names the next session as the remedy's
first real test. A gate that asserted either way would be asserting platform behaviour, which this
project does not do.

**This gate is never a question.** The question budget above is a ceiling (§ The question budget) and
this gate is not another one — the remedy writes into a region `/workforce` already owns and rewrites every audit, so there
is no user prose at stake to ask about.

**Under `--review`: attempt the spawn, write nothing.** A throwaway spawn touches no file in the
target, so the measurement is honest in review mode — and it is the one thing a review most needs to
report, because `UNAVAILABLE` is what turns a proposed roster into a proposed *unprobed* roster.
Report that `--execute` would write the region and did not.

### `INV-SPAWN` — the line this gate owes

```
INV-SPAWN    measured behaviourally · AVAILABLE · 1 attempt        ← never inferred from a setting
INV-SPAWN    measured behaviourally · UNAVAILABLE · 2 attempts · remedy written, retry unchanged
```

**The attempt count is the point.** A run that printed `UNAVAILABLE` with zero attempts did not
measure anything, and that is indistinguishable in every other respect from a run that did.

*Written 2026-08-04, after the first real audit of a second project reported `UNAVAILABLE` from
reading its own ambient instruction, with `EDGES 0 spawns this run` on the same page proving no
attempt was made. The rule had been stated in four files since 2026-07-31 —`SKILL.md` rule 3b,
`enforcement.md`, `staging.md` § UNAVAILABLE, and `verify.md` — and **only `verify` had a step that
performed it.** `audit` consumed the outcome and nothing produced it. The cost was the entire run:
the design panel never convened, ten handbooks registered unprobed, thirty-five conversions deferred
behind probes that were never attempted, and the sweep deferred behind those. Consumer named,
producer assumed — the sixth of that shape, and the first to cost a whole audit.*
