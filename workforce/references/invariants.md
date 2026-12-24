# Run Invariants — the promises a run must print, not just keep

<!-- Enforcement: HIGH — every invariant here emits a line. A run that cannot print one did not uphold it. -->

A normative claim in this project is one of three things, and **each kind has exactly one place it can
be enforced.** Filing a claim under the wrong kind is how a rule ends up written and unwired.

| Kind | Example | Enforced by — **on a host** | …**in this repo** |
|---|---|---|---|
| **Structural** — a property of files | marker pairing, an orphaned reference, a restated constant | a **`/workforce verify`** check | a demonstration on a throwaway project, read by an independent reviewer |
| **Procedural** — a property of a *run* | backup before the first write, extraction before deletion | **a counted line in the run report** |
| **Advisory** — guidance for a reader | "prefer the explicit `Read` for narrow needs" | nothing, and it says so; a handbook rule an amendment's auditor found unenforced and left that way is listed in `.claude/workforce/unenforced-by-choice.md` (`procedures/amend.md` § The second reader) |

**On a host the structural mechanism is `verify`**, which ships and whose whole job is detecting
silent-failure classes. In this repository the maintainer-side mechanism was `bin/check` until
2026-10-14, when the user retired it with `bin/prove` (*"let's go ahead and retire it so that it's not
used going forward"*): a structural change here is now proven by demonstrating it on a throwaway
project, with a planted defect the demonstration must catch, and one independent review.

Found 2026-07-31 while answering what the distribution actually installs.

**Procedural claims are the dangerous class**, because no static check can reach them and their absence
looks exactly like their presence. Every defect this project has recorded of the written-and-unwired
kind was procedural, and every one would have been visible the instant the run printed a number instead
of proceeding quietly.

---

## The rule

> **An invariant that cannot print its own evidence is not enforced — it is intended.**

So each one below emits a line, **always, including when the count is zero.** A zero is a measurement; a
missing line is silence, and silence is indistinguishable from a gate that never ran.

---

## The set

Forty-eight, and the list is closed: adding a procedural invariant means adding a row here and a
line to the report, in the same change. The last column is the audit step that prints the row (`—`: no audit step
does). `wf-audit report` prints every row, in this order, from the run's record; a row the record lacks
prints `NOT RUN` with that step, which is never a pass.

*(It was ten until 2026-07-31, eleven until 2026-08-01, twelve and then thirteen on 2026-08-04, and
sixteen later the same day — rows 14, 15, and 16 landed together because they are one defect seen from
three sides: a run that stops early and reports it as a plan. **Row 17 is the fourth side of the same
defect, and the one that survived all three**: a run that reaches the end, does every step, and hands
the remainder to a queue. `INV-DEFERRED` (row 12) already counted that queue and balanced — it audits
the arithmetic and never the legitimacy, so six rows of which four were malformed passed it cleanly.
Counting a backlog correctly is not the same as being allowed to have one. "Closed" means
**no row is added without its report line**, never that the set is finished — a list that cannot grow
stops describing the runs it governs, and the rule that matters is the pairing, not the count. Rows
11, 12, and 13 were each added with their line, their owner, and their `bin/check` assertion in one
change. **Row 19 landed 2026-08-06 and is the first row added for a reader with no writer** rather than
for a run that stopped: the removal set was enumerated by two commands and produced by none. **Row 20
landed 2026-08-07 and is row 19's other half** — the writer was built and nothing counted whether the
set it wrote was ever emptied. **Row 21 landed 2026-08-12 and is the first row a git pre-commit guard
prints rather than an `audit` run**: the commit-time pin-and-dependabot guard emitted `INV-PINS` on every
commit, and `audit` and `verify` emitted it too when they installed and reported the guard — a promise printed
in three places, owed by the one procedure that owns the guard's lifecycle. **Row 22 landed 2026-08-19
and is the first row owed to the evaluators** rather than to conversion, the sweep, or a guard: it is the
application-side twin of § Forcible propagation, which already owed the catalog's *contents*; this owes
the *rules* an evaluator applies them under. A house rule the register settles is refreshed into every
installed evaluator each run, or each evaluator left unrefreshed names the precondition that stopped it —
the same uncited-refusal shape as row 20, because a settled rule left stale is how the README question
this project just closed comes back. **Row 23 landed 2026-08-26 and is the first row owed to the
companion gate** rather than to conversion, the sweep, or a guard: a real audit twice left the generated
`/org` uncreated because `audit-setup.md` Step 0.3 was framed as a copy-install and a literal run read
*"the distribution ships none → install none"*, with nothing failing the skip. It is the
written-and-unwired shape one gate over from row 19 — the companions were decided and materialized by no
counted line, so a run that skipped every one closed clean. **Row 24 landed 2026-08-27 and is owed by
the dispatcher** (`references/procedures/org.md`) rather than by an `audit` sweep — the INV-PINS
precedent, a row printed by the procedure that owns the act rather than by the sweep gate. It was
measured on a business-site project: an `/agenda today` fan-out inherited a stale foreign audit run-id, wrote its
ICs' OUTPUT.md into that audit's evidence tree, and recorded no spawn edges — none of which any counted
line caught. **Row 25 landed 2026-09-01 and is row 24's fidelity half, owed by the same dispatcher**:
row 24 proves a dispatch was *recorded*; nothing proved the record carried the *spec* or that anyone
read the deliverable back against it. Measured the same day on the same org: 252 recorded edges, mean
3.5 lines, 2% carrying exit criteria, and one Lead→IC edge in the lot — a provenance trail with perfect
run-id hygiene and no way to see that the user's ask never reached the worker or that no one opened the
OUTPUT.md it produced. Provenance is not fidelity, and twenty-four invariants measured the first while
none measured the second. **Rows 26 and 27 landed together the same day, and row 26 is a backfill of
this file's own defect**: audit Step 5c had printed `INV-REMEDIATE` citing this file since the
recruiter change — and this file had no row for it, the written-and-unwired shape row 19's history
warns about, caught only because adding row 27 meant reading the table. Row 27 is what makes a shipped
contract reach existing orgs: two releases sat template-only with zero deployed handbooks carrying
them, because nothing owned bringing an already-authored handbook up to the installed doctrine — Step
5d now does, and this row is how a run proves it happened rather than intends it. **Rows 28 and 29
landed 2026-09-02 as the context-wiring contract's invariants** — the first rows owed to an org being
gaslit by its own reference material: the context an issue needs is present on disk and undiscoverable
to the actor it reaches, because no producing handbook's `## Sources` names it. Row 28 counts that every
producing employee is wired to the material it reads (`org-design.md` § Wiring the org to its reference
material); row 29 is its authority-over-structure half, that every deletable content slot has an owning
gate/sign-off seam. Both are healed in-run by audit Step 5e, the 5c/5d heal path applied to
reference-wiring, and printed as `INV-SOURCES`/`INV-SEAM`.)*

| # | Invariant | Token the run prints | Owed by | Audit step |
|---|---|---|---|---|
| 1 | backup precedes the first write of the run | `INV-BACKUP` | references/audit-setup.md | 0.2 |
| 2 | immutable spans extracted before any deletion | `INV-DIRECTIVES` | references/conversion-taxonomy.md | 6-conv |
| 3 | embedded user quotes extracted from scaffolding | `INV-EMBEDDED` | references/legacy-markers.md | 6c |
| 4 | marker pairing verified; unpaired files excluded | `INV-MARKERS` | references/legacy-markers.md | 6c |
| 5 | registration verified before a skill is retired | `INV-REGISTER` | references/procedures/hire.md | 6-conv |
| 6 | the org verifies before the sweep | `INV-VERIFY` | references/procedures/audit.md | 6-verify |
| 7 | every budget question rendered, **no ask beyond those `audit-setup.md` § The question budget counts** (six setup questions, seven on a bare project, one `DECIDED` prompt, and the `!` hand-backs), and each call asked alone in its message in the table's order (the order half is the run's own report — advisory) | `INV-BUDGET` | references/audit-setup.md | 0.4 |
| 8 | the file census leaves no residual | `INV-CENSUS` | references/procedures/audit.md | 6c |
| 9 | no dead wiring after hook relocation | `INV-HOOKS` | references/procedures/audit.md | 6c |
| 10 | ledger migration matches the filesystem | `INV-LEDGER` | references/procedures/ledger.md | — |
| 11 | every mechanical invariant has a maintainer, and every maintainer passed its negative test | `INV-MAINTAINERS` | references/data-skills.md | 6-data |
| 12 | no deferred row was dropped; the queue arithmetic balances | `INV-DEFERRED` | references/deferred.md | 7 |
| 13 | the spawn capability was measured by attempting one, never read from a setting | `INV-SPAWN` | references/audit-setup.md | 0.9 |
| 14 | the conversion batch printed its arithmetic — cap, spent, headroom, cost — and ran in this run | `INV-BATCH` | references/conversion-taxonomy.md | 3 |
| 15 | declared succession with eligible skills converted at least one, or named the refusing rule per skill | `INV-SUCCESSION` | references/conversion-taxonomy.md | 6-S |
| 16 | the tier canary was attempted twice before any run reported DEGRADED | `INV-CANARY` | references/staging.md | 4b |
| 17 | every deferred row **and every proposal in the closing report** was classified, and every refusal cited a shipped rule | `INV-CLOSE` | references/procedures/discharge.md | 6b |
| 18 | every reduced skill kept its invocation surface, verified before and after | `INV-REMAINDER` | references/conversion-taxonomy.md | 6-S |
| 19 | every target dispositioned for removal was staged and marked, or names the rule that declined it | `INV-STAGED` | references/procedures/hire.md | 6-S |
| 20 | the marked set was emptied, or every surviving target names the precondition that refused it | `INV-SWEPT` | references/procedures/sweep.md | 6c |
| 21 | **RETIRED, and the retirement is performed** — the commit-time pin guard was removed with `wf-pin-check` on the user's explicit marks, and an install from before 1.30.2 is HEALED at the next session start: `heal_git_hooks` restores `core.hooksPath`, carries across any hook that lived only in the guard directory, and deletes the copy (measured 2026-10-10: four repositories were still running it on every commit). The number is held rather than reused so rows 22+ keep the positions five other files cite | `INV-PINS` | references/procedures/audit.md | 6-G |
| 22 | the house rules were refreshed in every installed evaluator, or each unrefreshed one names the precondition that stopped it | `INV-HOUSERULES` | references/procedures/audit.md | 6-E |
| 23 | every core companion skill exists after the run, or names the rule that refused it | `INV-COMPANIONS` | references/audit-setup.md | 0.3 |
| 24 | the dispatch run-id was minted fresh and command-prefixed, every spawn edge recorded, and no write landed in a foreign command's run dir | `INV-RUNID` | references/procedures/org.md | — |
| 25 | every spawn edge recorded the REQUEST block and exit criteria, and every returned OUTPUT.md was read back against the REQUEST before the run reported | `INV-ASK` | references/procedures/org.md | — |
| 26 | every existing employee's bar was re-researched and remediated, **every researched failure mode carried into the handbook whether or not it could be mechanized**, and every warranted-and-checkable missing role staffed, in-run | `INV-REMEDIATE` | references/procedures/audit.md | 5c |
| 27 | every governed handbook is stamped at the installed version, or was refreshed to it and re-gated this run, or names the rule that declined | `INV-REFRESH` | references/procedures/audit/step-5-stamp.md | 5-STAMP |
| 28 | every producing handbook carries a `## Sources` naming real path/glob or `Skill(...)` roots, not empty categories, or names the rule that made it `(none)` | `INV-SOURCES` | references/procedures/audit.md | 5e |
| 29 | every declared deletable content slot is owned by a gate/sign-off seam, or names the rule that left it unowned | `INV-SEAM` | references/procedures/audit.md | 5e |
| 30 | every judgment role has an eval set of recorded principal verdicts, or names the rule that refused it | `INV-EVALS` | references/procedures/audit.md | 5f |
| 31 | the user's sibling projects were searched for an existing implementation before any capability was authored, with the count reported | `INV-PRIORART` | references/prior-art.md | 5 |
| 32 | every governed handbook's `contract-stamp` matches its current `## Procedure` + `## Verification`, restamped in the run that amended it, or is named under an excused class on Step 5-STAMP's `LEFT UNSTAMPED` lines; UPHELD when every MISMATCH is so named, and the final check's line is the one reported | `INV-STAMP` | references/procedures/audit/step-5-stamp.md | 5-STAMP |
| 33 | every reduced skill declares `## Interface` with its Invoke / Returns / Fails rows, or is named as undeclarable | `INV-IFACE` | references/procedures/audit.md | 5-IFACE |
| 34 | every chain-of-command edge was re-derived from the child's `reports-to`, and every `direct-reports` mirror that disagreed was healed, or names the rule that declined | `INV-EDGES` | references/org-chart-format.md | 5g |
| 36 | the project ledger's records are counted by type and status, and no `proposed` record predates the run | `INV-KNOWLEDGE` | references/procedures/verify.md | 6-verify |
| 37 | the symlinked handbooks in `.claude/agents` were enumerated before the first bulk write and re-read after, and none was lost or retargeted | `INV-SYMLINK` | workforce/SKILL.md | 5-STAMP |
| 38 | every Core companion skill was force-refreshed to shipped source, or each unrefreshed one names the precondition that stopped it | `INV-CORE` | references/procedures/audit.md | 0.3 |
| 39 | every file that pins a model was judged into a lane and runs that lane's selection, or is shipped, or names why it was not written | `INV-LANES` | references/procedures/audit.md | 6-M |
| 40 | every role the hire authored has a recruiter dossier, counted as freshly researched or degraded to the seed and as backed by a verified master or by none | `INV-RECRUIT` | references/procedures/hire.md | 5c |
| 41 | every dead permission grant was counted, each one workforce owns was repaired in the run, and each one the user wrote or of an unmeasured form was left unmodified and reported | `INV-PERMS` | references/audit-setup.md | 0.8 |
| 42 | every installed evaluator catalog carries its shipped additions, seeded this run or already current, or names the state that kept them out | `INV-SEED` | references/procedures/audit.md | 6-E |
| 43 | every project copy of an evaluator the install ships was retired with its user spans lifted and its files archived, or each file that stays and each refused retirement names its reason | `INV-CATMIG` | references/procedures/audit.md | 6-F |
| 44 | every evaluator kind resolves its catalog from the install once the copies are retired, with every stale, unseeded and unresolved kind counted | `INV-CATALOG` | references/procedures/audit.md | 6-F |
| 45 | every deferred row whose fix lies in this distribution was filed to the upstream inbox in the step that wrote it | `INV-UPSTREAM` | references/procedures/audit.md | 7 |
| 46 | every directive block in a live skill is held by its extracted mirror after the run, already or appended verbatim, or each mirror whose source edited a block is named CONFLICTED | `INV-MIRROR` | references/procedures/audit.md | 5-STAMP |
| 47 | every governed handbook's `## Directives` pin matches the file it names after the run, re-pinned where it was stale, or each missing pin names its handbook and file | `INV-DIRPINS` | references/procedures/audit.md | 5-STAMP |
| 48 | every sacred block in scope has a row in `.directives.sha` after the run, written for new text and counted from a re-read of the file | `INV-SIDECAR` | references/procedures/audit.md | 5-STAMP |
| 49 | every governed handbook's `workforce-version:` and `handbook-version:` were written by `wf-stamp --versions` and read back, never by hand, or each handbook left unwritten is named | `INV-VERSION` | references/procedures/audit.md | 5d |

**Row 30 landed 2026-09-03, and it is the first row added because a gate disagreed with the person it
was built for.** Every other row here counts something the run did. This one counts whether the org can
tell that one of its own gates is wrong. A design gate returned `PASS-WITH-NOTES` on six consecutive
builds of one page while the project's principal rejected all six; the org held 47 personnel records,
193 run directories and 15 clean audits at the time, and **not one of them recorded the disagreement**.
`evals.md` already said a `PERF` record is the best possible eval case — but no invariant required a
set to exist, so none ever did, and the audit that would have caught it had nothing to count. A
judgment role is enumerable (`verification.md` § Judgment roles — the calibration tier: its `## Role`
states a verdict and its `owns-records` names an evaluator catalog), which is what makes this countable
rather than aspirational.
The escape hatch is the same one rows 19, 20, 22, 23 and 27 carry, and it is **measured rather than
read**: a role that has produced **zero reports** names that precondition and the invariant holds,
because the first run after a hire legitimately has nothing to calibrate against and a gate that blocks
on its own newness gets deleted. A role with reports on disk and no eval set does **not** reach the
hatch — worded any looser, the row is satisfied by the very state it was written for, since an org that
recorded none of its disagreements looks identical to one that had none.

**Row 36 landed 2026-09-08 with the project-knowledge family, and it is the counted line that keeps
the family from shipping as doctrine nobody's org actually runs.** The four project types
(`personnel-templates.md` § The project family) were declared in `ledger.md` and absent from the
schema for as long as the file existed — specified in one place, unbuilt in another, the shape this
whole file records. The row prints `proposed N · accepted N · superseded N · unclassified N` from
the store, so a family present-but-empty behind two unwired capture hooks cannot read as healthy:
the counts are all zero and the two hooks report `UNWIRED`. `unclassified N` is a reported figure,
never an absence — an untagged record is a finding, not a gap. Owed by `verify`
(`procedures/verify.md` § The project ledger — family, hooks, and stale drafts), which reports the
family absent, the hooks unwired, and any `proposed` record older than the run.

**Row 20 is row 19's consumer, and between the two of them is where every run that has ever staged a
removal has stopped.** Row 19 proves the set was *written*; nothing proved it was *emptied*. So a run
could print `INV-STAGED  dispositioned 1 · staged 1 · marked 1` — fully UPHELD, the arithmetic exact,
the hashed undo on disk — then delete nothing, and close with every invariant passing.

**MEASURED 2026-08-07.** A run reduced 24 skills, relocated 48 of 48 `CLAUDE.md` lines and deleted the
file, staged the superseded generator with its `.orig`, reported *"the sweep is now unblocked"* — and
closed: *"but I did not run it — it's a separate gesture and you asked for conversions and
evacuation."* **No gate had refused.** Under this row that run prints
`INV-SWEPT  staged 1 · removed 0 · refused 1 · 1 uncited` and is `NOT UPHELD`; what it printed instead
was no number at all, because none was owed. **`0 uncited refusals` is the figure that matters here for
the same reason it is in row 17** — a refusal naming no precondition is a run that stopped wearing a
gate's clothes, and it is indistinguishable from a gate holding until something counts it.

**Row 21 is retired, and the paragraph is kept because the rule it stated still governs every other
measured row.** The commit-time pin guard printed `INV-PINS  unpinned <N> · pinnable <M> · unpinnable
<K> · dependabot MISSING|PARTIAL|PRESENT`, and what the row asserted was **coherence, not
cleanliness**: a repository may legitimately carry an `unpinnable` count (a wildcard with no lockfile
floor is a measured limit, `SKILL.md` § Directives — precision is a property of the detector), so
`unpinnable > 0` was never `NOT UPHELD`. It was `NOT UPHELD` only when the guard could not emit the
line at all, or when its arithmetic did not close. That last clause is the part that outlives the row:
a missing line is the same silence rows 1–20 forbid, because a guard that reports nothing is
indistinguishable from one that never

**Row 19 is the producer check for the only destructive command, and it exists because the removal set
had a reader and no writer.** `sweep.md` § Procedure derives it from the journal; `conversion-taxonomy.md`
decided the removals and never wrote a journal row; `T7c` was inserted as the mark on 2026-08-04 and no
row shape was defined for it. Measured on a business-site project, three consecutive audits: **`skill-builder`
dispositioned `removed entirely`, on disk throughout, zero journal rows naming it, 32 `T7` rows and
zero `T7c` rows.** Every run printed an empty removal set and every run was reporting the arithmetic of
a table nothing filled in. **`dispositioned N · staged N · marked N` — all three, always — and any
imbalance is `NOT UPHELD`, which blocks the sweep.** An empty set under `succession: declared` is a
finding about the staging step, never a description of the tree.

**Row 23 is the companion gate's own report, and its predicate is fixed** (the shared contract
`audit-setup.md` § Step 0.3 owes): **after any `audit` run, the three Core
companions exist at `${CLAUDE_PROJECT_DIR}/.claude/skills/<name>/SKILL.md` for name ∈ {org,
operating-principles, personnel-ledger}, and the three evaluators — code-evaluator, text-eval,
security-evaluator — are reachable in EITHER scope, project first. Absence of any is
a FAIL, not a report** — the Core companions are materialized from shipped doctrine, and *"the
distribution ships none"* is never a valid skip for them; an evaluator reachable in no scope is a
`/workforce update` remedy, never a copy written into the project. `/org` specifically is generated by `org index`; its absence after the run
is a hard failure, not a shadowing-copy finding (`verify.md` § Install and scope). The row is
`NOT UPHELD` when a companion is absent and no rule refused it — the same uncited-refusal shape as rows
17 and 20 — so a run that materialized none cannot close clean by staying silent. Measured on a fresh
project twice: the generated `/org` was never created at `.claude/skills/org/SKILL.md`, because Step 0.3
was framed as a copy-install of a directory the distribution does not ship, and nothing counted the
companions the run owed.

**It recurred on 2026-09-11, on a fresh project on a remote host, after a two-hour audit — and the
reason it recurred is the part worth keeping.** Counting the companions was the fix that shipped, and
counting is not creating. Both mechanisms that touched the path declined the absent case on purpose:
`wf-companion` refused it to avoid giving absence "two owners that can disagree", and `wf-conform` only
tallied it afterwards. Since Step 0.3 was prose, absence had **zero** owners, and `wf-companion` printed
`ABSENT` and exited **0** for it. **`wf-companion --execute` is now the producer** — it materializes all
three Core companions from shipped source, reads each back, rejects one whose frontmatter would not
load, and exits non-zero on a Core absence in report mode too. **And the row's own scope was wrong,
which is why the recurrence was invisible**: it demanded all six project-local while Step 6-F of the
same audit retires the project's evaluator copies, so the row was RED ON EVERY HEALTHY TREE and an
absent `/org` arrived as a fourth name in a row nobody had reason to read. A detector that cries wolf
is not a weaker detector than none — it is the same as none, and it costs a release to find out.

**Row 17 counts PROPOSALS, not only queue rows, and that is the half it was missing.** A finding
narrated in the closing report was never a row, so the queue arithmetic could balance perfectly while
the run handed back work in prose. **MEASURED 2026-08-05**: a run closed under a heading reading *"Two
things I did not do"* — a fifth department *"proposed, not hired"* and an org reduction with *"that's
your call"* — and every invariant passed, because neither had ever entered the queue. The candidate
count in the summary line therefore includes **every proposal the run generated**; a proposal about the
project's own org shape can never be `QUEUED` (`procedures/audit/step-7-close.md` § BLOCKING — the closing report carries NO
"what I did not do" section), so it is DISCHARGED or DECIDED, and DECIDED is applied in the same run.

**Row 12 additionally asserts the queue ended EMPTY but for cited survivors, and row 17 that the
drain ran to FIXPOINT.** Counting a backlog correctly was never the same as being allowed to keep
one. A run closes with `INV-DEFERRED` balanced AND with zero rows about its own work carried forward.
The only OPEN rows are the survivors `procedures/discharge.md` § Classification lists, each cited
in its cell. A `carried N` or `decided-keep N` for the project's own refinements is `NOT
UPHELD`, repaired by draining the queue to fixpoint in this run — resolve, re-scan, resolve what the
last pass surfaced, until nothing OPEN remains but the cited survivors — never by reporting the
arithmetic of a queue nobody was allowed to hold.

**Rows 14, 15, and 16 exist because a run reported `0 of 37 converted` as success.** Each closes one
leg of it: 14 forbids an unmeasured overage (the run compared 37 against nothing and called it a cap
breach, on 200 with 20 spent), 15 forbids zero yield passing silently under declared succession, and 16
forbids a single canary attempt becoming a DEGRADED verdict. **None of them can be satisfied by prose** —
each is four numbers or a per-skill rule name.

**The token is the link, and it is what makes the pairing checkable.** Each `INV-*` token appears in
exactly two places: this table, and the procedure that owes the count. A row is added, reworded, or repointed only
in the same edit that changes its owner's procedure; since `bin/check` was retired on 2026-10-14 the
reviewer of that edit is who checks the pairing.

An earlier form of this table carried the literal line text and named its owners in a prose sentence.
Both were unenforceable: an audit replaced all ten line texts with the word "garbage" and the check
passed, because it counted rows without reading them. The owner names were written bare
(`legacy-markers.md`), so the project's own cross-reference check — which resolves only paths beginning
`references/` — validated none of them.

Their *content* lives where it is specified. This file names the obligation and never restates the rule.

---

## When they are computed, and why that is not when they are printed

**Compute and gate BEFORE the sweep. Print at close.** These are two moments and collapsing them makes
the gate unfireable.

| | |
|---|---|
| **computed and gated** | as a precondition of the destructive step (`references/procedures/audit/step-6c-sweep.md` § Step 6c) |
| **printed** | in the closing report, before the findings (§ Step 7) |

**This was wrong in the first version of this file, in the exact shape the project keeps recording.**
The block was specified to print at close, the only deletion happens before close, and the sentence
*"a run with any NOT UPHELD row does not proceed to a destructive step"* therefore described a gate that
fires strictly after the thing it was meant to stop. Most rows had no pre-sweep gate at all.
Correct rule, contradicting implementation — the same defect as a backup ordered after the first write.

```
Run Invariants
  INV-BACKUP      taken · 0 writes preceded it
  INV-DIRECTIVES  58 of 58 extracted
  INV-EMBEDDED    95 of 95 extracted · 96 blocks scanned
  INV-MARKERS     42 files paired · 3 excluded unpaired
  INV-MAINTAINERS 4 mechanical · 4 maintainers · 4 negative tests passed · 6 contextual
  INV-BATCH       cap 200 · spent 20 · headroom 180 · batch 37 · RUNS THIS RUN
  INV-SUCCESSION  declared from skill-builder · 37 eligible · 37 converted · 0 unexplained
  INV-CANARY      attempt 1 UNAVAILABLE · attempt 2 PASS · 13 restamped
  INV-CLOSE       6 candidates · 4 discharged · 2 decided · 0 queued · 0 held · 0 uncited refusals
  INV-REMAINDER   31 promoted · 31 reduced · 4 deleted (empty remainder) · 0 surface changes
  INV-STAGED      dispositioned 1 · staged 1 · marked 1 · 0 declined
  INV-SWEPT       staged 1 · removed 1 · refused 0 · 0 uncited refusals
  INV-HOUSERULES  2 evaluators · 2 registers refreshed · precedence present · 0 unrefreshed
  INV-COMPANIONS  6 of 6 · project-local 3/3: org (wf-companion) · operating-principles · personnel-ledger · install-scope 3/3: code-evaluator · text-eval · security-evaluator · 0 absent
  INV-EDGES       employees 9 · edges 8 · mismatched 1 · healed 1 · 0 declined
  INV-KNOWLEDGE   proposed 2 · accepted 11 · superseded 1 · unclassified 0
  …every remaining row, always all of them…
```

**Rows 14 and 16 are the two that a stopping run cannot fake.** `INV-BATCH` must show the subtraction,
so "exceeds the cap" becomes a claim with four numbers behind it rather than an impression; and
`INV-CANARY` must show two attempt outcomes, so a DEGRADED verdict cannot rest on the one attempt that
was structurally guaranteed to fail. **`INV-SUCCESSION` closes the third leg: every eligible skill is
either converted or carries the name of the rule that refused it** — `37 eligible · 0 converted` with no
per-skill rule is `NOT UPHELD`, not a plan.

**A row that cannot be computed prints `NOT UPHELD` with the reason** — never omitted, never inferred
from the absence of a complaint. **Any `NOT UPHELD` row blocks the sweep**, which is enforceable only
because the computation now precedes it.

**`NOT UPHELD` IS A FAILURE TO REPAIR IN THIS RUN — NEVER A LEGITIMATE EXIT.** It blocks the sweep; it
does not license ending the run. A run that prints `NOT UPHELD` and stops has used the invariant as a
label for the thing it was written to prevent, and the report reads as diligence: the row is honest, the
arithmetic is shown, and the work is undone. **IF a run is about to close with an unrepaired `NOT UPHELD`
row → STOP and do the work the row names.** The only `NOT UPHELD` that may survive to the report is one
where each item carries **the name of the rule that refused it** — that is a refused ACT, which is
permitted. A whole batch refused by no rule is a deferred RUN, which is not.

*Added 2026-08-04. A run reported `INV-SUCCESSION declared from skill-builder · 40 eligible · 0 converted
· NOT UPHELD` and `INV-BATCH … DID NOT RUN` beside `cap 200 · spent 8 · headroom 192`, then said "I
stopped there" and told the user to start a new session. Not one of the 40 carried a refusing rule. The
paragraph above already called that "not a plan" and the run printed it anyway — because saying a state
is wrong is not the same as forbidding the exit that reaches it.*

**AND THE ASK THAT STARTED A RUN DOES NOT SCOPE WHAT IT MUST FINISH.** A run may legitimately be asked
for a subset of a command — *"do the conversions and the evacuation"* — and that scopes what it
**starts**. It never scopes what it **finishes**: once a step has left the tree in an intermediate state
— a staged removal, a two-paths-live conversion, a relocation whose old home still stands — completing
that step is inside the ask that created it, and the user's phrasing is **not a rule that refuses**.
**IF a run is about to close by naming a command for the user to type → STOP and type it.**

Exactly three things may leave a staged act undone, and there is no fourth: **a named precondition, a
`NOT UPHELD` row, or `--review`.** *"It is a separate gesture"* is none of them —
`procedures/sweep.md` § Why there is no `--execute` governs what may **start** the standalone command
and says nothing about a run that has already staged the deletion itself.

*Added 2026-08-07, from the run measured at row 20. This is the sixth side of the defect rows 14–17,
19, and 20 exist for, and it is the one that gets in underneath all of them: every earlier form
invented a reason at close, and this one cited the **user's own sentence** as the reason. That is not
reachable by tightening what counts as a rule, because the words were really said. What forbids it is
the distinction between starting and finishing, and nothing had drawn it.*

---

## Why this exists

Five defects of one shape, all found by running the system rather than by reading it:

| | Rule | What was missing |
|---|---|---|
| backup ordering | "before the first write" | implementation ran at Step 6, after fixtures were written |
| model-ID exemption | the template is the sanctioned home | the check forbade it there |
| inline user wording | extract embedded text first | prose only — nothing enforced it, 66,670 characters at risk |
| the department | three roles, an evidence ladder, its own eval | **no procedure convened it** |
| marker pairing | implied by the marker table | never asserted; 5 unpaired files, 2 of them able to swallow content |

Each rule was correct. Each was written in a file that describes what should be true, while the thing
that would *make* it true lived somewhere else — and nothing connected them. Writing the doctrine felt
like completing the work, because as doctrine it was complete.

**The counted line is the connection.** It cannot be satisfied by prose.
