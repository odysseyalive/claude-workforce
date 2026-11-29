# audit — Step 4: chain of command and Records Owners

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** Step 2's design, Step 3's dispositions and Step 3b's datasets,
  `references/evaluators.md`, the installed evaluator catalogs, and the shipped Core skill source.
- **Writes:** the tiers, `reports-to` edges, spawn budgets, Records Owners and evaluator wiring into
  the design the Step 5 authors receive; and the Core skills, refreshed (`wf-companion --execute`).
  The house-rules refresh this step specifies is executed at Step 6-E (`step-6-e-evaluator-seed.md`).
  Under `--review`, the report forms only.
- **Waits for:** Steps 2, 3 and 3b.
- **Runs beside it:** Step 1's early dispatches.
- **Asks the user:** nothing.
- **Owes the release gate:** nothing. A Core-skill migration that splits a sacred span is covered by
  Step 5-STAMP's `--directives --execute --restamp`.

---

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

**Where the catalog is `catalog-unappendable` — immutable end to end (`evaluators.md` § When the catalog cannot be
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
evaluator, in the same **never skipped, never offered, never a question** manner as `evaluators.md` § Forcible propagation —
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
leaving no position to open a machine-owned region (`evaluators.md` § When the catalog cannot be appended), or a kind this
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
than project state — in the same forcible manner as `evaluators.md` § Forcible propagation, preserving any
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
with no script, no counted line, and no check. The evaluator half of the same idea — `evaluators.md` § Forcible propagation — had all three, and the asymmetry was invisible from inside the text because the paragraph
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
