# DEVELOPMENT.md — the claude-workforce development record

**This file is not injected into anything.** `CLAUDE.md` is — into every non-fork subagent, with no
per-agent opt-out (`platform.md` fact 6) — so everything here was costing that injection on every
spawn, in the repository that spawns most. It was **70,690 bytes**; the project's own directive says a
CLAUDE.md should be *"very sparce or next to nothing"*, and this project was the worst offender against
its own rule.

**Split 2026-08-05.** Nothing was summarized: the text below is moved verbatim. `CLAUDE.md` keeps only
what a session must read *before it edits* — the three-copy tree, the loop, the non-negotiables, and
the standing cold-reader request. Everything that answers *"why is it built this way, and what did
running it cost"* lives here.

**The second reason for the split is mechanical.** `wf-claude-md` generates and replaces a marked
region inside `CLAUDE.md`, and it has a duplication-removal pass. Under `/workforce dev audit` — the
documented way this project is maintained — that machinery would run against the development record
itself. Two processes, one file, and only one of them knew the file was a history.

---

## The development record — where a realization goes

**Five stores, and the routing rule is which question the record answers.** A session ends; these do not.

| Store | Answers | Written when |
|---|---|---|
| a demonstration, quoted in the commit | *"does this change do what it should, and would it show the defect?"* | every change: run it on a throwaway project, then plant the defect in a copy and show the run catches it. `bin/check` and `bin/prove` were retired for this on 2026-10-14 |
| `fixtures/scripts/` | *"can this SCRIPT regress?"* | any behavior a shipped script must keep. `bin/script-conformance` re-runs them |
| `bin/idempotence` | *"is this writer a no-op the second time?"* | every tool that writes. Run it after touching one |
| `corpus/` via `bin/corpus` | *"does this still do the right thing on a REAL org?"* | every change to a script an audit runs. The only store whose input this project did not write |
| `measurements/` (private, gitignored) | *"is this platform fact true on a host?"* | every MEASURED fact in `platform.md`, with its evidence |
| `plan/<topic>-<date>.md` (private, gitignored) | *"why is it built this way, and what did running it cost?"* | mock audits, design records, negative-test results |
| the commit message | *"what was learned, in the author's own words?"* | every change. **These are the richest record this project has** — 844 lines on 2026-08-03 alone |

**Before removing a mechanism, ask `bin/components <name>` what runs through it.** The catalog is
generated from the code on every run: every shipped script, per-session hand-off file and agent hook,
with what each loads, uses, reads, writes and registers. `bin/components <name>:<function>` narrows it
to one function, and `bin/components --dependents <path>` prints what depends on a changed file. It cannot see coupling that runs through no shared file, name, call or JSON key;
its header lists what that leaves out. *Built 2026-09-13, after a removal plan marked the
NOTIFICATION keep-rule and the tag's `enforced` marker for deletion while the asks juror depended on
both.*

**`plan/` and `measurements/` are not in this repository.** They hold records of real projects, so
since 2026-12-24 they are gitignored and stay on the maintainer's machine. A path cited here or in a
reference file names a record there; the finding it supports is stated where it is cited. Nothing
under either folder may be tracked, for the reason `corpus/` is not.

**The corpus is the store the other five could not be.** Each of them measures a tree this project
authored — a fixture states the case its author thought of, and a `bin/check` assertion stated the rule
its author knew to write down, until `bin/check` was retired on 2026-10-14. **1.71.0 passed 1,411 checks and 726 prove cases, shipped, and on the
first real org it was pointed at left 505 false readers; its new `--house-rules` producer crashed with
`NameError: name 'body' is not defined` on every project that already carried a region.** Neither was
reachable from anything in this repository, because a real org is 31 skills, 1,511 files, five evaluator
copies under three spellings, agents registered under two layouts, and citations running between all of
it. Both were found the same way: copy one real project, run the command, read the output.

```bash
bin/corpus snapshot /path/to/project   # copies its .claude/ (+ CLAUDE.md) into corpus/<name>/
bin/corpus list                        # snapshots, and the 26 cases: each cites a file, and the lines naming its script now
bin/corpus run                         # every case against a throwaway copy, diffed
bin/corpus run --case catalog-migrate  # one case
bin/corpus run --accept                # re-record the goldens
```

**`corpus/` is gitignored, and nothing under it may be tracked.** `bin/check` asserted that until it was
retired on 2026-10-14; nothing asserts it now. This repository is
public and a snapshot is somebody's private working material; `fixtures/` is where a committed tree
belongs. On a machine with no snapshots `bin/corpus run` prints one SKIPPED line and exits 0, so a fresh
clone stays green — the corpus is a local instrument, not a shared one.

**Four properties make a diff mean something.** The install side is a throwaway `bin/sync --personal`
of the checkout under test, so a diff is this checkout's behaviour and not the operator's live install.
The environment is BUILT, not inherited: an allow-list of what a subprocess needs, `HOME` and
`CLAUDE_CONFIG_DIR` pointed at the throwaway install, `TZ`/`LANG` pinned, and every other `CLAUDE_*`
and `ANTHROPIC_*` absent. Volatile fields are masked — the copy's path, the install's path, run ids,
stamps, dates, elapsed seconds, and **the checkout's own `WORKFORCE-VERSION`**, read from
`version.md` at run time — so an unchanged tree diffs against itself as empty. A version a PROJECT
stamped stays: `stamped 1.70.0` is what that handbook was authored against and does not move when
this checkout bumps, so the two are distinguished by value, which is what they are. And a traceback is
a failure whatever the exit code says, because a golden recorded over a crash makes the crash the
expected output.

*The env rule is the one that was learned the hard way, on the first run from a second session.
`wf-preflight` reports which env vars could override an employee's frontmatter, so `CLAUDE_EFFORT=high`
went into the golden and `CLAUDE_EFFORT=medium` came out of the next run: `corpus run` FAILED with no
code change. **A known false fire is not shippable** — a suite that fires on the operator's shell is one
nobody keeps green. `bin/check` therefore ran the corpus TWICE until it was retired on 2026-10-14, under two deliberately different
sessions' worth of environment, because one run answers "did the behaviour change" and only the pair
answers "can this suite tell". `PYTHONHASHSEED` is deliberately NOT pinned: a fixed seed would have
hidden the `wf-census` row-order defect this corpus found on its first run.*

*The release number is the same class, found the same way, one release later. `wf-conform` prints the
installed version, so the 1.72.0 bump made the golden say `installed 1.71.1` and the run say
`installed 1.72.0` — **and a version bump is the exact moment this suite runs.** The check that
guards it BUMPS the version in a throwaway copy of the checkout and expects no diff, rather than
asserting on the masking regex: the first regex masked `installed 1.72.0` and missed `the installed
release is 1.72.0.`, the same fact ending a sentence, and only a run at a different version showed
it.*

**The case list is derived, not invented.** Every row cites the `audit.md` or `audit-setup.md` line
where the audit makes that call in display mode. `bin/check` re-read each citation until it was retired
on 2026-10-14, so a procedure that stopped making a call, or renamed its script, failed there rather than
leaving the corpus measuring this project's memory of the audit. Nothing re-reads them now.

*Proven against 1.70.0 (`ad502e7`) in a scratch worktree with the goldens from HEAD: 8 of 27 cases
differ, and `catalog-migrate`'s diff is the false-reader defect itself — 1.70.0 counted
`.claude/workforce/personnel/AMD-*.md` and `.claude/workforce/deferred.md` as live readers of the
catalog. `catalog-house-rules` fails as `rc=2 · unexpected exit`, which is the NameError.*

**And this file is the index.** It is what a fresh session reads, and it is the only store that goes
stale silently — the others are append-only. **Update the open list in the same change that closes an
item**, or a later session is oriented by a snapshot of a day that has passed.

*Written 2026-08-03, after this file spent two days and nineteen commits telling every fresh session
that "every writing step remains unexecuted" — by then false in four of five particulars. The knowledge
was not lost; it was in the commits, the fixtures, and the assertions. What was missing was the front
door pointing at it.*

**Closed 2026-08-04 — the sixth "consumer named, producer assumed," and the first to cost a whole run.**
The second real audit of a business-site project reported `Cold probes: not run — spawning suppressed by ambient
host instruction` beside `EDGES 0 spawns this run`. **A verdict about a channel nobody tried.** Four
shipped files had stated *attempt one throwaway spawn at preflight* since 2026-07-31 — `SKILL.md` 3b,
`enforcement.md`, `staging.md` § UNAVAILABLE, `verify.md` — and **only `verify` had a step performing
it**; `audit-setup.md` said of its nearest gate *"This gate writes files and spawns nothing."* The
remedy those files name — a cold-reader request in the project's `CLAUDE.md` — was written by nothing.

The cost was the entire run: the Step 2 panel never convened, ten handbooks registered unprobed,
thirty-five conversions deferred behind probes nobody attempted, and the sweep behind those.

`audit-setup.md` § Step 0.9 now performs the measurement and emits `INV-SPAWN` **with its attempt
count** — a verdict at zero attempts is a reading. `wf-claude-md` emits the standing request into the
generated region and gained `--ensure-region`, a mode that writes the region and **cannot remove a user
line**, so preflight can apply the remedy before any handbook exists. Eight `bin/check` assertions,
each proven by breaking it; two script fixtures; both write modes in `bin/idempotence`. Record in
the `plan/` mock-audit record of 2026-08-04.

**Why no amount of re-reading here would have found it.** *This* file carries the cold-reader request
by hand — the § below, added 2026-07-31 for exactly this reason — so from a `claude-workforce` session
the capability is always present and the defect cannot reproduce in the tree where anyone is looking.
**A defect that only appears in someone else's project is not one careful reading of this one surfaces.**
It is the strongest argument yet for `bin/baseline` and the mock audit being in the loop.

*Still open from this:* whether the harness re-reads `CLAUDE.md` mid-session is **unmeasured**, so the
remedy may only take effect on the next run. Step 0.9 records the retry's real result and claims
nothing. And a business-site project has **no generated region at all** one audit later — `--ensure-region`
reports `region prepended`, not `replaced` — so Step 6's `wf-claude-md` appears to stop at reporting
when there is nothing to remove. Same family, not yet chased.

**Closed 2026-08-04 — "a run finishes; no gate defers one," the seventh instance and the one the user
named.** Asked why `audit` never reaches the end, the answer was four causes with one shape: **a run
that stopped and reported it as a plan.** The business-site project run of 2026-08-04 converted **0 of 37**
eligible skills, queued **9 deferred rows of which 5 named its own commands in a later session**, and
closed with *"this is the make-before-break state the design intends, not a partial failure."*

| Cause | The claim | Measured |
|---|---|---|
| the arithmetic was never done | "37 probes … exceeds the session spawn cap" | cap **200**, spent **20**, batch **37** — 57 of 200 |
| the threshold did not exist | "split across sessions where it will not fit" | **no number** in any of the 3 sites carrying that instruction |
| it blocked on an unmeasured fact | fact 8 | `unverified`, under a heading reading *"Do not build blocking checks on these"* |
| zero yield was called correct | see above | the immutable SUCCESSION annotation already said the opposite |

**`delegation-budget.md:77` had already caught this exact bug** on the org-design path and written
*"reintroduced one file over."* It was reintroduced a second time, on the conversion path. `platform.md`
fact 8 now carries **REPEAT OFFENDER** and its own history, because the fact keeps growing gates.

**The user's correction is the doctrine.** The gates called "safety" here — extraction, symlink refusal,
T6-before-T7 — are *their stated requirements*, not brakes; and conversion is **reversible by
construction** (verified backup + per-skill `.orig` + `disband`). The sentence doing the damage was
*"a succession that dies half-way … is not a plan."* Containment plus a backup **is** the plan. So:
**a gate may refuse an ACT; it may never defer a RUN.** A skill that fails a requirement is marked ✗
with its `path:line` and the run continues.

Three invariants land with it — `INV-BATCH` (print cap · spent · headroom · cost, so an overage is four
numbers rather than an impression), `INV-SUCCESSION` (declared succession with eligible skills converts
at least one or names the refusing rule per skill), `INV-CANARY` (two attempts before any DEGRADED
verdict). Plus **Step 6a**, which re-attempts the canary in-run and *restamps the handbooks itself* —
closing a business-site project rows 1, 2, and 3, which existed only because Step 4b ran the canary at the one
moment it could not succeed. And the agent-teams flag is now **removed** under declared succession,
recorded in a new `env_removed` sidecar section that `disband` **restores** rather than deletes.

Fifteen `bin/check` assertions, **each proven by breaking it** — by `bin/prove`, which is new. This
project has demanded proof-by-breaking since 2026-08-03 with **no tool for it**; the proof was a claim
in a commit message. Record: the `plan/` mock-audit record of 2026-08-04b.

*Two things about how this was found.* It came from **the user asking a question the file already
answered wrong**: `audit.md:930` read *"Found 2026-08-03 by being asked whether one audit run does all
of this in one session"* — the same question, whose answer had been to **queue the rows more carefully
rather than do the work.** And the mock audit found a third defect neither `bin/check` nor `bin/baseline`
could: the personal-install drift check was passing **vacuously**, which would have made a fresh test of
this very patch run the old doctrine and look like a failure.

## Review loop: retired, never rebuild

Testing workforce updates by replaying past sessions against a baseline and scoring them with judge
models (`bin/loop`, 2026-10-14..16) is retired on the user's order: *"This approach to testing
workforce updates is not working. do not persue this angle of testing again."* It merged no
improvement, saturated the machine and spent the token budget. Do not restore it from history or
build anything like it.

## Open, as of 2026-09-11

**Landed 2026-09-11 — the five evaluators ship in the install; `update` is the whole path.**
v1.48.0 moved the catalog CORPUS into the install and left the five SKILLS per-project, so
`~/.claude/skills` held `workforce` alone while a business-site project's `.claude/skills` held all five.
`update` ran, verified 368/368 files, and reached none of them. They now install as SIBLINGS of
`skills/workforce/` — each complete, with its corpus and its agents — and resolution is
INSTALL-FIRST, so all 13 projects on this machine read 5 of 5 from the install without an audit.
`audit` Step 6-F retires a project's old copies, lifting every `origin: user` span into
`CATALOG-ANCHOR.md` with a blocking readback and archiving the removed set under
`.claude/workforce/retired/` before anything goes.

**An independent review broke the installer and the failure is the interesting part.** The
ownership guard read `.installed-external` live while the fetch loop wrote into the same tree, so
row 1 of each skill installed `SKILL.md` and every later row then read that just-written file as
proof the skill was the project's own. A fresh install shipped ONE file per evaluator under
`Verified: 195/195 files present`, and never self-healed. The guard now reads a SNAPSHOT taken
before the first write. The same defect was live in `bin/sync` — which is where it reached the
real personal install — and `bin/dev-sandbox` builds its sandbox with `bin/sync`, so every test
exercised the tool that had the bug and never the installer.

Three more from that review: a prune branch printed "keeping the project's own skill" and then
deleted its recorded files; the `origin: user` pattern required the two fields in one ORDER, so a
reversed marker was invisible and its words would have gone silently; and a project-only
`scripts/` or `hooks/` file had no make-before-break protection.

**`bin/check` died on an empty file rather than failing.** The security-anchor assertion indexed
`splitlines()[0]`, so a `bin/prove` case that empties a file to confirm the gate notices took the
whole 736-case sweep down with an `IndexError` instead of producing a failing case. A diagnostic
must not die on the input it exists to diagnose.

**Open — the instruction corpus is over Anthropic's stated targets.** `workforce/SKILL.md` is 858
lines against a documented 500-line target for a SKILL.md body; `procedures/audit.md` is 2,487;
the shipped corpus totals ~24,600 lines. Anthropic's current guidance is explicit that
prescriptive instruction written for earlier models *"can degrade output quality"* on Fable 5 and
that verification scaffolding should be REMOVED rather than rewritten for Opus 5, and it names
over-explanation as the Opus-specific failure mode to test a skill for. Not started: it is a large
separable reduction and mixing it into an install-path release would make both unreviewable.


**Landed 2026-09-10 — the corpus resolved from the install and nothing read it that way.**
v1.48.0 moved the evaluator corpus to the install (`wf-catalog`) so a tweak advances by
`update` instead of by re-auditing thirteen projects. What it did not move was the READERS.
`evaluators.md` still told every tier-3 IC to grep `.claude/skills/<catalog>/references/<file>.md`
— the exact files `--migrate` removes — so the migration and the instruction were pointed at
each other. MEASURED on a business-site project: 13 governed handbooks on a literal path, 5 more on
an apps project including one citing `design-eval`, a third spelling nothing resolved.

**An independent review broke the first attempt and the failure is the interesting part.**
`--migrate` never removes the skill directory (the house rules live in it), and `project_dir`
tested only `isdir` — so a migrated project kept answering `project` from a directory the
migration had just emptied. Reproduced on a copy of `security-evaluator`: `project v1 · 2
file(s) · 142 line(s)`, and a grep for `SSRF` returned ONE hit, the `description:` line of the
surviving `SKILL.md`, and **exited 0**. A hollow copy does not fail; it answers. Resolution now
requires corpus-bearing, so an emptied copy falls through to the install.

Four more from the same review, each a claim the code did not perform: `norm()` stripped a
`WF-ADDITIONS` closing marker nothing has ever written (`wf-seed` writes `… END -->`), so the
one file per catalog that gets seeded could never classify identical — 24,940 normed bytes
against 9,606; the additions slot was resolved by a second independent walk and could be read
from a different install than the corpus; `INV-CATREAD` was named in two procedures and emitted
by nothing; and the detector flagged two kinds the resolver could not serve, 38% false
positives whose prescribed remedy exits 2.

**Then the two unresolvable kinds stopped being unresolvable.** `image-eval` and `ui-design`
shipped as single seed specs — no anchor, so never reportable as stale; no resolver entry, so
`--kind image` was a parser error; not in the migration table, so nothing reconciled the copies.
ENUMERATED: 8 projects held an `image-eval`, 1 a `ui-design`, 1 a `design-eval`, none carrying a
version anchor. Both are catalogs now, promoted by `git mv` with the content unchanged, and the
`ui` kind maps both spellings. Five of five resolve. *Path corrected 2026-09-11: this read
`catalogs/image/`, `catalogs/ui/`, which v1.51.0 moved into the shipped evaluator skills —
`skills/image-eval/references/`, `skills/ui-design/references/`. A record naming a path that is no
longer there sends its next reader to a mechanism that does not exist.*

**Still open.** The heal itself has not run anywhere: 13 handbooks on a business-site project and 5 on
an apps project are waiting on those projects' next audit, which is where Step 5d item 2c
fires. *Re-checked 2026-09-11 and still true — v1.51.0 changed where the corpora live and which
step retires a copy (Step 6-F), and it did not run an audit anywhere, so the handbook heal is
exactly where it was.* an AI-tools project reports `1 additions unseeded` — a code catalog that never received the
authored additions, which is the new reporting doing its job rather than new damage.


**Landed 2026-09-09 — a version number that nothing could explain (v1.31.0).** Asked for
by the user during `/workforce update`: *"does every version number come with some kind of
file that says okay this is the change that happened during this version number?"* It did
not. `update` printed `1.28.0 -> 1.30.3` and stopped; `audit` — which minutes earlier had
gained the ability to read an org's chart stamp and see it was behind — had nothing to
consult about what *behind* meant. Two commands could see a number move and neither could
say what moved with it.

The user also named the constraint before it was hit: *"we don't want a huge file loaded in
the context as the project grows... some kind of skill-based query of changes, where there
is an index and only the MD files for that particular version are what is pulled."* That is
the right shape and the numbers say so. MEASURED: `DEVELOPMENT.md` is 213,761 B, which is
2.7x the `SKILL.md` that v1.31.0 stripped for being too large to sit at the head of a turn.
A flat shipped changelog would hand every project a quarter-megabyte to answer a question
that usually spans two releases.

So: `workforce/changes/index.md` (4.7 KB, one row per release, always readable) plus one
body per version, pulled only when a range asks for it. `wf-changes` does the pulling and
is a script rather than an agent, per the second directive — the data IS the answer.

**Everything in it is derived, nothing is authored.** Bodies are the commit messages
between one version bump and the next, which already average ~2.4 KB of why-this-changed
prose. `Surface` — which components a release touched — comes from the PATHS its commits
changed, so it cannot drift from the change the way a hand-written summary does. `Org:
yes/no` says whether an existing org holds a COPY of something the release changed (a
handbook contract, the chart format, the /org dispatch checkpoint, the operating
principles); `yes` means installing the skill was not the whole update and `audit` has real
work. That field is what `audit` Step 5d now reads, so it applies the deltas of the
releases that need them instead of running every heal pass on the strength of a version
number.

**Two collisions worth recording.** The commit hook refuses a bump whose `changes/<new>.md`
is absent, and the generator derives releases from committed history — so at the moment the
record is needed, the commit that would create it does not exist. Deadlock, resolved by a
PENDING entry classified from the uncommitted diff, which is exactly the change about to
ship. And the archive is verbatim history, so the authored-prose rules invert on it: an old
message legitimately names a command a later release removed, and the only way to satisfy
`constants: stated once` would be to EDIT the messages. Excluded by prefix in one place,
with the argument written next to it, rather than by growing five exemption sets.

**Landed 2026-09-09 — the strip shipped on an unchanged version, and the prune could not
reach an old host (v1.30.2, v1.30.3).** Two findings from running `/workforce update` on
the maintainer's own machine the morning after the strip-down release.

**The version.** `836e13a` removed 60 shipped files and modified 23, and its subject line
says v1.31.0 while `references/version.md` and the `SKILL.md` mirror both still read
1.30.1. Nothing on a host compares anything but that number — `version --check`, the
installer's downgrade guard, and `update`'s before/after all read it — so a user on the
pre-strip 1.30.1 would have been told they were current while running 60 files that no
longer exist upstream. Bumped to 1.30.2, on the user's call rather than to 1.31.0.

**The prune's bootstrap hole, and it is the sharper one.** `prune_scope` rule 2 correctly
refuses to delete anything outside the skill directory unless `.installed-external`
records writing it — but that record was added *with the prune*, in the same commit. So
on every host installed before 2026-09-09 the record is absent, rule 2 reads nothing, and
the external files of older releases survive forever. MEASURED here: five `wf-canary-*.md`
in `~/.claude/agents/` and `plain-speak.md` in `~/.claude/output-styles/`, all six shipped
by a release that no longer ships them, all six invisible to the prune written to remove
them, five of them showing in the agent menu of every session on the machine. **The
release meant to cut residue could not remove its own.** Closed by a `retired` manifest
flag — the explicit list of external paths this project has ever shipped — which seeds
the record when it is absent. Proved by breaking it: without the list all six survive the
install; with it all six go and a hand-placed `my-own-agent.md` beside them does not.
Three assertions guard the list, the third derived from `git log -- manifest.txt` so
"which external files did we used to ship" is answered by the repository rather than by
a maintainer's memory.

**And the org chart now carries `workforce-version:`.** Every handbook already stamped the
release that authored it; the chart, which is the file a run opens first, did not — so
*is this org older than the release I am running* cost one read per employee, which is why
no procedure asked it. `org index` writes it, `audit` Step 5d branches on it before
touching a handbook, `verify` reports `ORG-STALE`. Absent is treated as older in all
three, never as equal.

**Landed 2026-09-08 — six defects a live audit found in the distribution, and the two the repair
introduced (v1.27.0).** Trigger: a peer session ran `/workforce audit` against a deployed project
and reported six defects whose fix was in this tree rather than in the target. Every one was
reproduced here before it was touched.

- **What the six had in common is the finding.** Each sat behind a check that asked whether a
  string was PRESENT — the right question for "did the section land", the wrong one for "can what
  landed be RUN". Both print the same green line. `wf-conform` confirmed the handoff boundary
  clause present in five handbooks while it named a command that exits 127.
- **The clause was written by a script and read by nobody.** Three cold readers, three disjoint
  batches, failed all five handbooks on the same three defects: `wf-handoff` named bare (not on
  PATH, exit 127); "AT EVERY PHASE BOUNDARY" with "phase" defined nowhere a Lead reads; and
  "return the brief to your manager" beside a `Return ONLY:` contract with no rule saying which
  wins. `wf-checkrun` now resolves `## Guardrails`, not only `## Verification`.
- **THE REPAIR HAD THE SAME DEFECT ONE LAYER DOWN, and this is the part worth keeping.**
  `--self` compared `" ".join(sys.argv)` — the post-shell form — against a transcript that records
  the command AS TYPED. The clause tells the reader to type a tilde path with a quoted root, so the
  matcher and the clause could never agree: exit 2, no verdict, and the clause's next four
  sentences described output that never appears. **It moved from 127 to 2.** The command was still
  spelled one way for the reader and needed another way to work.
- **It survived because `--self` had never run.** A grep of every recorded `wf-handoff` command in
  the deployed project showed only `--wire` and source reads. `fixtures/scripts/handoff-self` is
  its first exercise: it records the typed form while the runner execs the shell-expanded form of
  the same line.
- **Fixing it exposed a worse bug no cold read could have found.** The self-discount matched on the
  exact key only, so identification could succeed while the discount silently did nothing — and the
  agent then reported `HANDOFF-WAIT` against its own self-check, permanently unable to see a safe
  boundary. A document review reads text against source; it does not run a tool across a state
  transition. Capped at 1, because over-discounting subtracts real open work.
- **A detector fired on its own author's clause**, one turn after the clause was written, because
  the clause quoted a command shape as an example. And its first cut called `/timesheet pull` and
  `I/we wrote about` dead commands. Both narrowed, and the path-based row is now heuristic and
  non-blocking: a Guardrail may name a command in order to FORBID it, and rewriting correct
  directive-backed prose to satisfy a checker inverts what the checker is for.
- **The 172-line ceiling was an IC measurement applied to Leads.** Smallest live IC 141 (reachable,
  still binding); smallest Lead 233, none of five under 172. `wf-conform` now observes a Lead's
  length and orders nothing, and `delegation-budget.md` names the measurement that is owed rather
  than inventing a number.
- **`--wire` could never update a clause that already existed**, so the repair above reached the
  tool and stopped at the door of every org that had installed the previous wording. It tested the
  marker and skipped. Measured: tool clause 1380 bytes, deployed 1006, `--wire` reporting
  `5 already present · 0 to write`. **This is the three-paths directive one level in** — that rule
  exists because a fix only a human types reaches only the machines somebody typed it on; this is
  the next layer, where a fix only a producer carries reaches only the trees that had not already
  run the producer. It refreshes its own older wording now, keeps and NAMES a human edit, and
  counts five outcomes separately because folding them into `already present` is the whole defect.
- **The last finding is the one that hides the others: a checker lying about its own coverage.**
  `bin/check`'s "every `del` payload occurs exactly once" tested only `count > 1`, so a mutation
  case whose payload had been reworded out of its target deleted nothing and reported a check it
  never exercised — which had already happened, hours earlier, to a case pointing at the clause.
  The guard against vacuous cases contained one. **An assertion that can only fail in one direction
  tests half of what its name says.** Read every assertion's name as a claim and ask which
  directions of failure its body can detect. The mirror (`append` of a string already present) is
  now guarded too, before an instance existed, and both directions are proven by mutation.
- **The feature had never been executed, and that explains the whole shape of the exchange.** Four
  cold reads, each finding what the previous could not, each earlier fix correct and incomplete in a
  way only visible once it landed. `bin/e2e-handoff` now walks the chain — build a two-agent store,
  run the check, read the printed command OFF THE OUTPUT, run it as printed, confirm the artifact
  lands. Ten legs. **It failed on its first execution** on something four reads had missed: the
  printed follow-up carried `--root` but not the `--transcripts` that had resolved the store, so the
  command the clause says to run exactly as printed could not find its own store. A single-command
  fixture cannot test a chain.
- **A fixture placed to match the code instead of the harness tests the code against itself.** The
  first version of that runner wrote the completion notice where the collector looks rather than
  where the harness puts it, and the leg passed green while the defect was live.
- **Third instance of one shape in one day: a fact measured at one depth, written as if depth were
  not a variable.** `read_completions`'s "the signal lives one level up" was measured session-to-
  agent; one level up from an IC is its Lead, so a Lead's reports notify inside the Lead's own
  transcript and the collector never opened those. Completion data existed for Leads and was `None`
  for every IC by construction, so the boundary check had no signal for the very agents it asks
  about. With fact 23b and the length ceiling that is three. **A claim about a relationship must
  name the tiers it was measured between.**
- **Two rules about writing rules came out of this and are worth more than the patches.** First:
  *remove the precedence question, do not answer it* — the first repair ranked the brief against
  `## Reporting` and created a quieter contradiction than the one it fixed; making the brief
  additive left nothing to rank. A precedence rule is what a tired reader gets wrong at 2am. Second:
  *a result you were hoping for is exactly when to check that the test ran* — a verification of the
  refresh silently matched nothing and reported the hoped-for answer, and a test that confirms what
  you wanted is indistinguishable from a test that never executed.
- Also: hook commands compared as raw strings (one duplicate registration per audit, forever);
  no chart-to-handbook edge diff (two live seats routable-around) and no self-parent detection;
  no detector for the anti-gaslighting clause; T5's symlink refusal not reaching a bulk edit
  (`sed -i` destroys a symlink even when the pattern matches nothing); and `wf-remainder` inserting
  `## Interface` inside an immutable block. Record:
  `DEF-presence-checks-cannot-see-runnability`.

**Landed 2026-09-07 — a finished agent was indistinguishable from a hung one (v1.23.0).** Trigger:
the user, watching a live session — *"I've noticed there is an agent that has been alive here for 2h"*
— and, before that, the question this whole batch answers: *"might this also help with idle agents that
really have no business being idle when they're being cleaned up by the lead?"*

- **The agent had finished hours earlier.** `wf-handoff` reported this project's own fork as `IDLE` at
  316,811 tokens. It was not stuck; it was done. **An agent's own transcript carries no terminal
  record** — it simply stops — so a run that succeeded and a run that hung are byte-identical from the
  file alone, and `.meta.json` has no completion field either.
- **The signal was one level up the whole time.** The parent session transcript carries
  `task-notification` records naming `<task-id>` and `<status>`. `read_completions` reads them and the
  verdict is `DONE`, which is never `IDLE`.
- **It is a comparison, not a lookup.** A resumable agent notifies MORE THAN ONCE — a turn-limit stop,
  then a real finish — so a notice older than the transcript's last write belongs to a stop that was
  then resumed, and that agent is running again. Trusting the notice alone silences a live agent.
  Fixture `handoff-done` pins both halves with two agents identical in size and shape, differing only
  in the order of the two timestamps. Two deliberate regressions were run: trusting the notice alone
  turns `resumedafter` DONE, never reading the parent turns `donesilent` IDLE.
- **This is a producer for a directive that already existed.** The 2026-08-27 rule — *a "stuck"
  background employee is usually slow or done-silent; investigate disk before aborting* — was written
  from the symptom. This is the mechanism behind it. A manager told to clean up on `IDLE` would have
  reproduced that incident mechanically, killing work that had already succeeded.
- **`census-deadhook` had been passing because of a local absence.** It asserted `3 wired` and read
  the maintainer's real `~/.claude/settings.json`; the moment six hooks were wired there it read 9. A
  fixture must not be able to see the machine it runs on, so `script-conformance` now gives every case
  an empty `HOME`. Same shape as the worktree baseline found earlier the same day: green for a reason
  that had nothing to do with the tree under test.
- **`script-conformance` crashed instead of failing a row.** A spec with no `exit` key raised
  `KeyError` out of the loop and took every other case down with it — the defect `bin/check` had
  already fixed for its own parse.
- **A JSON round-trip is not an edit.** Re-dumping `expectations.json` to change two values rewrote
  3,975 lines and moved the indentation a prove case deletes by literal, which reported as
  `SETUP-FAIL` on a rule that was never broken. Redone as text: 24 insertions.

**Landed 2026-09-07 — live agent telemetry and the handoff mechanism (v1.22.0).** Trigger: a user
report, on a screenshot of a backgrounded `platform-engineer` at `35m 10s / 259.2k tokens` with the
main session waiting on it — *"lead engineers context length keep growing exponentially… is there a
way to hand off long running agents… propose handoffs? It's not that I want to poll that question
continuously."*

- **A running agent's size and age were readable the whole time and nothing read them.** `platform.md`
  fact 22 had asked whether a *hook* exposes live context and correctly answered no; **nothing had
  asked the filesystem.** Every subagent appends a transcript while it runs, carrying per-turn
  `message.usage` and timestamps. MEASURED on 2.1.263 (`measurements/2026-09-07-live-agent-telemetry.md`):
  102 agents in this project's own store, the largest a `runtime-lead` at **299,201 tokens over 41
  minutes** — the user's report reproduced here, unprompted. New facts **23** (live telemetry), **23b**
  (`CLAUDE_CODE_SESSION_ID` names the store exactly, so the path-encoding heuristic is unnecessary, and
  an agent identifies itself exactly from its own argv) and **23c** (`CLAUDE_EFFORT` reports the applied
  rung — one reading, not a canary; fact 12b stays DOCUMENTED).
- **`wf-handoff` is the mechanism and `references/handoff.md` is the judgment**, which is the
  2026-08-04 directive's split applied to a new capability rather than to a conversion. The gate has
  **two halves and the number is the weaker one**: over-threshold AND at a safe boundary (nothing open,
  every child finished, no journal row at WRITE-INTENT). An agent over threshold mid-work reports
  `HANDOFF-WAIT` and is left alone.
- **Two defects found by running it, both fixed in the same pass.** Nearest-rank p90 over n=1 returns
  that agent's own peak, so a self-checking agent set its threshold *to itself* and could never cross
  it (`MIN_SAMPLE = 20`). And a `--self` call is itself an open tool call, so the self-check could
  never see a safe boundary — the discount is exact, keyed on the record carrying this argv.
- **The check-in is event-driven and both carriers are wired**, Lead phase boundary and CEO on a task
  notification. A `PostToolUse` hook is REFUSED with its reason recorded, because fact 22 makes it
  buildable and it will be re-proposed: it fires per tool call, which is a poll wearing a hook's
  clothes, and it is what the user ruled out.
- **A handoff CONTINUES the run.** `conversion-taxonomy.md` retracted the session split because *"it
  named no threshold, so it was never computable, and every run resolved it as stop"*. This names one,
  prints it, and hands the work to a successor in the same session under the same manager.
- **Three paths, and a way out.** The clause is handbook text a host must carry, so it takes all
  three: the templates carry it for new hires, `audit` Step 5g runs `wf-handoff --wire --execute`
  against orgs installed before it existed, and `verify` reports `HANDOFF-UNWIRED` per Lead. `--wire`
  is the only thing here that writes to a host, so it ships `--unwire` — a command, reading a record
  `--wire` produces — rather than a paragraph describing an undo. It is **conservative in both
  directions**, proven against a tree where a user had edited one of two wired clauses: the untouched
  one is removed, the edited one is KEPT with the reason, a pre-existing clause is never ours to
  remove, and the handbook that was never wired is never opened. `wf-handoff` registers nothing else
  — no hook, no settings entry, no manifest flag beyond the existing `exec`.
- **The chain-of-command edge was stored twice with nothing reconciling the copies.** Reported from the
  same run: `test-engineer` reported to `platform-engineer` on disk while the tree drew that Lead with
  no reports. The child's `reports-to` is now the sole authority and `direct-reports` is rewritten from
  it, so the disagreement is unreachable rather than detected. **Step 5g** heals orgs that already
  exist; `INV-EDGES` (row 34) and `INV-HANDOFF` (row 35) count both halves.

**Landed 2026-09-07 (v1.21.0) — the fix from v1.20.0 shipped with one propagation path, which is
none.** Trigger: the v1.20.0 report handed the user two `!` commands to run. Their answer: *"This
project is on different servers. I can't have manual commands being run ... no user will want to do
that"*, and then the harder half — *"there needs to be a directive where needed changes like this need
to be done in such a way that the next use of workforce will heal the situation, even if it needs ran
through an audit again."*

- **A per-machine command is not a propagation path.** It reaches exactly the machines somebody typed
  it on, and everywhere else it is indistinguishable from dormancy — which is the state four inherited
  hooks were deleted for, arriving through the gesture rather than through the file. `wf-plain-guard`
  shipped 2026-09-05 wired by nothing but a human running `hooks --execute` — and was itself
  retired in 1.30.2, so it survives here only as the measured example, never as a live mechanism.
- **`audit.md` Step 6-G had claimed a sibling that did not exist.** It has read *"this sits alongside
  the settings-hook wiring of the same run"* since it was written, and **no step performed that
  wiring.** Same shape as the three v1.18.0 findings: a rule written, a reader pointed at it, nothing
  that could satisfy it. `Step 6-H` is the producer, and it is a HEAL step rather than a fresh-install
  improvement, which is the second clause of the directive.
- **Three paths, or it does not propagate** (`enforcement.md`): the installer wires it, `audit` wires
  it again, `verify` reports it absent. The second row is the one that gets skipped and the one that
  matters most — an already-installed machine is not a fresh install with older files, it is a tree
  nobody will re-install, because it does not look broken.
- **One producer for all three.** `wf-settings-apply --wire-defaults` registers every `DEFAULT_HOOKS`
  entry and selects the output style in one call, and `install`, `install.ps1` and Step 6-H all call
  it. Two lists instead of one producer drift inside a single release, and the drifting copy is the
  one a user installs. `OPT_IN_HOOKS` stays out: a heal step that quietly widened the set would be a
  decision the user never made, arriving through a command they ran for another reason.
- **`enforcement.md` had said "ships exactly two hooks" since 2026-08-19**, against six on disk. A
  count restated outside the file that owns it is Principle 9a's exact case; the sentence now points
  at `hooks.md` § What is wired instead of trying to be a fresher number.
- **`bin/sync` did not know where an output style goes**, so a maintainer edit to the style stayed in
  source while the personal copy — the one a session actually loads — kept the old text. It now places
  a `style` entry beside each settings file, and `bin/check` compares it there rather than reporting a
  permanent phantom absence inside the skill tree.

**Landed 2026-09-07 (v1.21.2) — the reversal was verified by hand, which is one observation.** Trigger:
the peer session again, on v1.21.1: *"That's the case worth having a prove row for, not the clean-tree
case."* Correct. The conservative behaviour had been checked once, in a scratch directory, and this
repository's own harness holds that a fixture which works once is not a regression test.

- **Four fixtures, and the first is the only one that discriminates.** `saunwire-userhook` seeds the
  user's own `Stop` hook AND a `wf-plain-guard` on a matcher the record does not name; `saunwire-absentstyle`
  has `output_style_previous` null; `saunwire-userchanged` has a style the user picked after ours;
  `saunwire-norecord` has no sidecar. A clean tree proves nothing here — every implementation passes it.
- **Two deliberate regressions were run against them.** "Remove by event alone" fails `saunwire-userhook`
  on the missing `Edit` matcher; "write a default back" fails `saunwire-absentstyle`. Four cases that pass
  with no evidence any of them CAN fail is not a test suite, it is four observations.
- **The fixtures were untracked, and would have been absent from every clone.** A common global ignore
  (`~/.config/git/ignore`) excludes `**/.claude/settings.local.json`, and a settings file is exactly what
  these fixtures ARE. `.gitignore` already carried an anchored note about this failure one directory
  shallower — twelve fixtures committed as descriptions of content that was never in the repo — and this
  is the same thing at `fixtures/scripts/<name>/.claude/`.
- **`bin/check` crashed instead of failing.** A prove mutation left `expectations.json` mid-edit and a bare
  `json.loads` took the whole file down, so every assertion became unrunnable because one input was
  malformed. A check that cannot parse its input fails that check; it never takes the run with it.

**Landed 2026-09-07 (v1.21.1) — the wiring shipped with a reversal record nobody could read.** Trigger:
a peer session reviewing the user-scope write two hours after v1.21.0 landed. It flagged that
`wf-settings-apply --scope user --wire-defaults --execute` changes `~/.claude/settings.json` and reaches
every session on the machine, said the record in `.settings-owned.json` was the right shape, and left it
alone. **The record was the right shape. Nothing could execute it.**

- `--wire-defaults` wrote `hooks_added` and `output_style_previous`, and **no code read either**.
  `hooks.md` § Unwiring described an agent reading the sidecar and hand-editing settings — which covers
  the hooks and never mentioned the output style at all. So the one write that reaches every project on
  a machine was the one with no runnable way back.
- **A reversal you cannot run is not a reversal.** It is the same defect as a detector with no fix,
  which this project has a directive against, and it slipped through because the artifact LOOKED like
  the remedy. `--unwire-defaults` is the producer.
- **Exactness is the contract.** A registration goes only when event, matcher AND command all match a
  recorded row, so a hook the user wired themselves survives, and an entry holding other hooks beside
  ours keeps them. Verified against a tree seeded with the user's own `Stop` hook and an `Explanatory`
  style: both came back untouched.
- **A style that was absent before is DELETED, never set to a default.** `output_style_previous` of
  `None` means the key did not exist, and writing one back would be this project inventing a preference
  the user never had. A style the user changed after we set it is reported and left alone.
- **The general rule, in `enforcement.md`: a path in needs a path out, and the way out needs a producer
  too.** A mechanism the installer and `audit` both wire is one the user never typed, so its reversal
  cannot be a paragraph instructing an agent to hand-edit JSON.

**Landed 2026-09-07 (v1.20.0) — the plain-output rule had three carriers and all three decay.**

> **SUPERSEDED 2026-09-10.** Every mechanism this entry describes as a floor is gone.
> `wf-speak-guard` was retired in 1.30.1 after measuring **7.0% false positives across 2,149
> real replies**; `wf-plain-guard` and `references/plain-output.md` went in 1.30.2 on the
> user's explicit marks. The entry is kept because it records why the rule needed carriers
> that do not decay — that reasoning still holds. What carries the rule now is the `Plain
> Speak` output style, the operating principles, `/org` dispatch, the handbook template and
> `wf-conform`'s say-the-state row. `enforcement.md` states the banned-term row as **CANNOT**
> rather than claiming an enforcement that no longer exists.

Trigger: the user, two days after the 2026-09-05 plain-output batch, saying *"We've dealt with it in
the past, but it appears nothing came of it. So the implemented solution obviously doesn't work."*
They were right, and the reason is measurable.

- **The 2026-09-05 fix shipped exactly one enforced check, and it was pointed at the wrong surface.**
  `wf-plain-guard` reads an `AskUserQuestion` and only its words. The register the user objects to
  lives in **reports** — a 20-line execution summary with its one real ask on the last line — and
  nothing read a report at all. The rule's three carriers (operating-principles item 11, `/org` rung
  13, SKILL.md principle 8b) are each read at the **head** of a context, so every one of them was
  faintest exactly when a long run was writing its longest report. That is the same decay the
  2026-08-05 CLAUDE.md directive names, arriving at a rule instead of at a file.
- **`text-eval` had the test and excluded the corpus.** § Conversational register — the coffee test,
  the one written check that fires on formal register without waiting for a cluster — exempted
  "run deliverables", which is the report handed to the user. `plain-output.md` § The test cited that
  row as its own authority, so the inheritance had been cancelled at the source. The exemption now
  names what it was always for (prose an AGENT reads: references, handbooks, `DEVELOPMENT.md`) and
  explicitly includes anything a human reads in the terminal.
- **Two carriers that do not decay.** The `Plain Speak` **output style** is added to the system
  prompt, so it is present at full strength on turn 200 exactly as on turn 2, and the host re-reminds
  the model of a non-Default style during the conversation. `wf-speak-guard` is a **`Stop` hook**: it
  receives `last_assistant_message` — the finished reply — once per turn, forever. Neither competes
  with newer context. **The style reaches the main conversation only**; a subagent runs its own system
  prompt, so employee reports stay with the handbook clause and the guard.
- **The second half of the directive is new: caving under pushback.** The reply the user quoted opens
  *"You're right."* Anthropic's own measurement puts sycophantic agreement at **18% once a user has
  pushed back against 9% when they have not**, so the moment a reply most feels like agreement is the
  moment it is least likely to be earned. An opening agreement is the one thing `wf-speak-guard`
  BLOCKS rather than notes — it is the first thing the reader sees and the fix is deleting one
  sentence. `plain-output.md` § Openers, and the clause now rides operating-principles and `/org`.
- **Why the report's word check is scoped to the transcript.** The flat banned list cannot be applied
  to a report unchanged: in a repository whose subject IS handbooks and tiers it would fire on nearly
  every reply, and a guard that fires on everything is one somebody turns off. It fires only on a term
  **the user has not typed this session**, which executes the rule the reference already stated — say
  it in words the reader already owns — and is near-zero false-positive by construction. An unreadable
  transcript disables the check rather than firing it.

**Landed 2026-09-05 (from a `/workforce verify` on a business-site project) — three requirements that shipped
with no producer (v1.18.0).** Trigger: a routine health check on a real org, then the owner asking for
the fixes. All three have the same shape — a rule written, a checker pointed at it, and **nothing that
could ever satisfy it** — which is the defect this file records more than any other. What made this run
different is that all three were found in ONE project in ONE pass, because `verify` was read end to end
against a tree instead of against this repository.

- **`## Interface` had a spec, a checker, and no writer at all.** `conversion-taxonomy.md` § The
  remainder test has required it on every reduced skill since 2026-08-04 and `procedures/verify.md`
  checks for it. No shipped script contained the string and `audit.md` never named it. MEASURED:
  **33 reduced skills on a business-site project, five audits, 33 without the section.** `wf-remainder --apply`
  now WRITES it from three run-supplied strings and REFUSES a reduction that would leave none;
  T7b passes the flags; **Step 5-IFACE** backfills the skills reduced before the producer existed,
  because a fix that reaches only future conversions leaves every existing org where it was.
  `INV-IFACE` (row 33) counts it, and its `undeclarable` residual is the honest one: a skill whose own
  text names no invocation is NAMED, never filled with a placeholder.
- **No audit had ever restamped a contract-stamp.** `wf-stamp` was named in exactly one shipped file,
  `hire.md:248`, in a procedure whose Step 5 exists to amend handbooks. MEASURED on a business-site project the
  day after its 2026-09-04 audit amended all 19: `ok 0 · mismatch 13 · unstamped 2`. Contract-drift
  detection was off for the whole org, and `org index`, `verify` and `review` were all comparing
  against a hash of bytes that no longer existed — the chart even carried a cell reading "(PENDING
  recompute ... next `org index` restamps)", pointing at a step that did not exist. **Step 5-STAMP**
  runs once for the whole of Step 5; `INV-STAMP` (row 32) counts it and a nonzero mismatch blocks the
  sweep. Six readers of that stamp, and until now one writer, reachable only from `hire`.
- **The authoring-version stamp was recorded and never compared.** The absent-stamp advisory shipped
  2026-09-01 so staleness COULD be computed; nothing computed it, while `verify.md` and `audit.md`
  Step 5d both named this script's advisory rows as the between-audit detector. MEASURED: 19 handbooks
  stamped `1.13.0` against an installed `1.17.0`, `wf-conform` silent, and the drift surfaced only
  because a `/org` dispatch block was found six clauses behind BY HAND. `wf-conform` now reads
  `references/version.md` — the anchor, never a literal — and compares numerically, because a string
  compare calls `1.9.0` newer than `1.13.0`. The stale fixture uses exactly that pair.

**Twelve `bin/check` assertions, each proven by breaking it. Three new script fixtures, two amended.**
The loop caught three defects in the patch itself and each is worth keeping: an assertion phrase that
only matched across a line wrap (so it tested nothing), a `bin/prove` `del` payload that became
ambiguous once Step 5-IFACE restated T7b's command (fixed by NOT restating it — a command in two
places is two canonical texts), and six existing fixtures whose advisory counts my new row silently
changed. Those six are now stamped `99.0.0`: a fixture pinned to a real release re-breaks on every
bump, and pinning the current number would make the fixture tree a second place the release is
authored.

*Not done here, and named:* a business-site project's 33 skills are NOT backfilled by this change. Step 5-IFACE
is what does it, on that project's next `/workforce audit`, which is owed anyway — its handbooks are
stamped 1.13.0 against an installed 1.18.0, and `wf-conform` will now say so on every run.

**Landed 2026-09-05 (dev session) — plain output: the register written for agents stops at the user

> **SUPERSEDED 2026-09-10.** `wf-plain-guard` and `references/plain-output.md` were both
> removed in 1.30.2 on the user's explicit marks, so the floor this entry describes and the
> file it parses its term list from are gone. The rule is carried by the `Plain Speak` output
> style, the operating principles and `/org` dispatch; `enforcement.md` records the row as
> **CANNOT. Detection only.** rather than claiming enforcement that does not exist.

(v1.16.0).** Trigger: the owner, mid-session — *"your responses back to me and the choices you give
back to me are too cryptic"*, then *"the real issue is the communication style. I want all output to
the user to be in a natural communication style and I want NO OVERBUILT explainations, sentences,
etc."* The raising instance was a budget question in this same session asking whether a model should
"stay in the statics pool as a selectable option", answered *"I don't even understand what your
asking."*

- **The rule existed twice and both copies were scoped too narrow.** `audit-setup.md` § How every
  question is worded governed the six setup questions; text-eval's coffee test governed prose authored
  into files. A question asked outside setup, and every report handed back in the terminal, were
  governed by nothing. `wf-budget-guard` saw the offending question and passed it correctly — its
  OPTIONS were fine; nothing checked the WORDS.
- **One home:** `references/plain-output.md`. The banned-term list moved out of `audit-setup.md`
  intact and gained six terms (`statics`, `pool`, `emitter`, `lane`, `object`, `pre-selected`).
- **Four carriers, because no single one reaches every path.** `SKILL.md` Core Principle 8b covers
  every `/workforce` invocation **including `dev`**, which routes through neither `/org` nor `audit`
  and so was missed by the other three — it is the path the owner was on when they reported this.
  `operating-principles` item 11 reaches every employee, double-guarded on write in `principles.md`
  step 4 exactly as the integrity and session-artifact clauses are. `/org` dispatch rung 13 reaches
  every routed ask. `audit-setup.md` now points at the rule instead of keeping a narrower copy.
- **The floor:** `wf-plain-guard`, a `PreToolUse` hook on `AskUserQuestion` that BLOCKS a question
  using a banned term and names the terms and the string they were in. It hardcodes no term — it
  parses the list from `plain-output.md`. It checks WORDS only; register and length stay the coffee
  test, a human judgment, and `enforcement.md` says so, because a checker that scored prose quality
  would fire on everything and be turned off.
- **Refresh cost for an existing project, measured, not assumed:** `/workforce update` alone activates
  the `SKILL.md` principle and the reference — the main-session fix. The three project-side carriers
  are one command each and NOT a re-audit: `hooks` wires the guard, `org index` regenerates the
  dispatch rung, `principles` rewrites the constitution. An audit does all three as a side effect.

**Also landed (v1.15.0, same session) — model defaults and the advisor object.** The analytical Lead
and `code` moved to `claude-opus-5` by directive; the advisor was confirmed already on
`claude-fable-5-1`. `claude-fable-5` is deprecated and no longer named anywhere in the shipped tree.
`wf-model-budget` now emits the **advisor object** it never emitted — the last budget object still
assembled by hand — and `wf-budget-guard` reads its `ADVISOR` block as comparable, so the advisor
question is verified against its own block rather than against whichever lane happens to offer the
same four models. **The advisor's `(recommended)` mark now prints on every run, beside whatever the
project recorded**, which is what the owner asked for: prose had said the recorded value "pre-selects
instead", which reads as the recommendation being replaced.

- **Two bugs found and fixed in the same pass, both mine.** `parse_advisor_rec` first REFUSED the
  whole picker when the advisor's two statements disagreed — killing five lanes over a cell unrelated
  to them, which is the exact failure the emitter exists to prevent. It now reports `!!` inside the
  advisor block and keeps emitting. And `bin/prove` gained `TPL`/`ORG` bindings that **already
  existed** (`handbook-templates.md`, `org-doctrine.md`), silently retargeting 23 cases at the wrong
  file; every one reported `SETUP-FAIL` rather than a false pass, so the harness caught its own
  miswiring. Renamed to `TMPL`, and the pre-existing `ORGP` reused.
- `principles.md` step 4's assertion count was pinned as a literal ("Assert four things"), so adding
  a clause broke a check whose real subject is the integrity clause. The count is now read by shape —
  it was a restated constant, and this was the second time it would have had to move.

**Landed 2026-09-05 (dev session) — model defaults: the analytical Lead and `code` move to
`claude-opus-5`; the advisor is confirmed on `claude-fable-5-1` (v1.15.0).** Requested by the user
(`/workforce dev`): *"I would just like to confirm the budget questions include the following
recommendations. Advisor recommendation: claude-fable-5-1, Coder recommendation: claude-opus-5, Lead
recommendation: claude-opus-5.. in all budget qustions were applicable, replace cluade-opus-4-8 with
claude-opus-5 amd claude-fable-5 with claude-fable-5-1"*. One of the three was already true — the
advisor has been on `claude-fable-5-1` since 2026-09-02 — and is recorded as confirmed rather than
changed. This is a directive, not a benchmark re-read, and § Model statics says so in the paragraph that
records it: the prior Lead pick argued from steerability, which was a preference and never a measurement
on this project's work.

- **Pool.** `claude-opus-5` re-enters § Model statics as row 2, in place of `claude-opus-4-8`,
  recommended for `analytical Lead` AND `code`. Same `$5/$25` tier, so the cost order is unchanged and
  the swap is row-for-row. `claude-opus-4-8` becomes the "Other"-field worked example the outgoing pick
  always becomes. Row 1 keeps `creative-visual` and the advisor; the two-lanes-on-one-row path stays
  exercised, now by row 2.
- **What the emitters render.** `wf-model-budget` marks `claude-opus-5 (recommended) [pre-selected]` on
  both `analytical · Lead` and `code`, `claude-fable-5-1` on `creative-visual`, `claude-sonnet-5` on
  `analytical · IC`, `claude-opus-4-6` on `creative-text`. `wf-effort-budget` resolves both changed lanes
  to `claude-opus-5` and offers the same rungs as before, because the ladders are identical — the code
  lane's repin changed no effort offer, and `platform.md` fact 12c now says that in the claim itself.
- **A price correction rode along, and it was not cosmetic.** § Model statics carried `claude-sonnet-5`
  at `$3/$15`, describing the analytical IC's saving as ~40%. The model reference (`claude-api`, cached
  2026-06-24) has it at `$2/$10`, which is ~60%. Both statements of the figure are fixed, and the
  arithmetic behind the whole pool ordering was re-read the same day.
- **Not done here, and named:** this repository's own `.claude/workforce/org-config.md` still records the
  Budget Receipt from its last audit — Leads on `claude-opus-4-8`, advisor on `claude-opus-4-6` — and
  three registered handbooks are pinned to `claude-opus-4-8`. The never-clobber rule holds: a recorded
  receipt is the user's, and `/workforce dev model-map` is what changes it.

**Landed 2026-09-02 (dev session) — `wf-budget-guard`: a hand-built budget picker is blocked, not
restated (v1.9.0).** Trigger: the owner showed a screenshot from a re-audit of an apps project
running the v1.8.0 install minutes after it landed: *"it looks like this didn't work!"* The picker
offered `claude-fable-5` as a static, no `claude-sonnet-5`, and the lane's current pin as
`(Recommended)`. The transcript (under a second config directory, `~/.claude-second`) shows the run read
`audit-setup.md`, read the project's stale `org-config.md`, and composed the picker by hand; the only
mentions of `wf-model-budget` are directory listings. `wf-model-budget --root <that project>` renders the
correct new pool and prints STALE-ARTIFACT. So the defaults were right and the render path was wrong,
for the third time past the same prose (2026-08-20, 2026-08-26, now on 1.8.0).

- **The hook.** `wf-budget-guard`, `PreToolUse` on `AskUserQuestion`, in the default set. Two or more
  model IDs among the options make a model picker; two or more rungs make an effort picker. Either must
  equal one of the emitter's `LANE` blocks for the project (same IDs or rungs, same order, the one
  `(recommended)` mark on the same option) or the call is blocked with the offered set, the nearest
  emitted lane, any STALE-ARTIFACT line, and the command to run. No model ID or rung lives in the hook;
  it reads the emitters. Fails open on its own faults only; an emitter refusal blocks.
- **Wiring and doctrine.** Manifest `hook` line, `wf-settings-apply` registry, `hooks.md` row plus
  § The budget guard, an `enforcement.md` row at its true strength ("PREVENTS once wired", documented
  not canaried), and `audit-setup.md` § Step 0.4a names the floor beside the rule. Seven fixtures.
- **Not done here, and named:** the contaminating `## Model statics` section still sits in that
  project's `org-config.md` under the never-clobber rule; the emitter reports it every run. And the hook
  reaches a project only once `/workforce hooks` (or the next `audit`) wires it there.

**Landed 2026-09-02 (dev session) — model defaults: code, creative-visual, and the session advisor move
to `claude-fable-5-1`, with the effort receipt (v1.8.0).** Requested by the user (`/workforce dev`):
*"switch the recommended defaults for advisor, code, design work to claude-fable-5-1"*, then mid-turn
*"please also provide the most cost-effective and efficient effort levels for these selections too."*
Researched against the `claude-api` model reference (cached 2026-06-24): Fable 5.1 is the most capable
widely released model, the successor to Fable 5 at the same $10/$50, all five effort rungs; its lower rungs
are documented to match or beat prior models' higher ones. Measured effort curves from the same source:
long-horizon coding is steep (`medium` −2 points of pass rate for half the cost, `low` −8 for a quarter);
knowledge and generative work is flat (`medium` = the default's accuracy at 70–85% of its cost).

- **Pool.** `claude-fable-5-1` enters § Model statics as row 1, recommended for `code` AND
  `creative-visual`; `claude-opus-5` leaves (recommended for nothing, still reachable via "Other"). The
  out-of-pool path (`claude-fable-5` leading creative-visual's slate) is no longer exercised by the
  shipped template. The mechanism, its fixtures, and creative-visual's standing as the one sanctioned lane
  all stay; `bin/check` now PERMITS an out on that lane instead of REQUIRING one.
- **One row, several lanes.** Both emitters read a single `Recommended for` per row and `bin/check`'s
  lane parser matched only the first on a line, so the shipped template would have rendered
  creative-visual `!! no model is marked`. `_rec_lanes` returns every annotation a row carries
  (fixtures `modelbudget-multilane-row`, `effortbudget-multilane-row`); the check reads per row.
- **Advisor.** Its first recommendation: the pool row whose Notes cell names the session advisor (row 1),
  pre-selected on a first run, the recorded `advisorModel` on a re-audit; `none` still removes the key.
  A new check couples § Session advisor's default cell to that row so a pool refresh cannot strand it.
- **Effort: values unchanged, receipt added.** § Effort statics now states why: code `high` (steep
  curve, executed output; the API default and the reference's recommended start for Fable 5.1),
  creative-visual `medium` (flat curve, and the creative floor forbids ratcheting it), advisor none (no
  spawn, no rung). `platform.md` fact 12c re-pointed to `claude-fable-5-1`, predecessor named in the claim.

**Landed 2026-09-02 (dev session) — context-wiring: the reference material the ask draws on
(v1.7.0).** Trigger: the owner reported that in sophisticated orgs "one hand doesn't know what the
other hand is doing" — agents and the session CEO are *"gasslighted"* because they do not know the
reference material an issue needs is present, and author from the thin surface in front of them, then
report the content as *"structurally deleted, by design"* when it was recoverable in seconds. This is
the other half of v1.6.0: **dispatch fidelity carried the ASK down the chain; this wires each craft to
the reference material the ask draws on.** Diagnosed on an apps project, whose own CEO named the
fix — *"the authority over structure and the standing discovery step, both of which are handbook
amendments, not a new person."* Two gaps: no handbook names where a craft's truth lives (the standing
discovery step), and a concern whose output another department can delete (a selling slot cut for "page
budget") has no owner with sign-off (authority over structure).

- **The `## Sources` contract — a new handbook section (IC/CEO/Lead templates).** Every producing
  employee names the project's authoritative reference material for its craft; pure reviewer/mechanism
  roles read `(none)`, the measured no-input outcome. It carries the coupled **anti-gaslighting + ask**
  rule, also landed as **constitution item 10**: *before reporting information missing, or acting on
  context it lacks, a node searches its `## Sources`; if still unresolved that is a `QUESTION:` up the
  chain, never a fabricated absence, never a guess.* This extends the existing `QUESTION:` trigger
  (GOP 3–4), which fired only on an uncovered handbook case — never on a wrong conclusion reported as
  fact, which is exactly the odyssey failure. The receiving side is reinforced: a directing node
  resolves a subordinate's `QUESTION` (file `DEF`, amend, re-dispatch) and **escalates upward if it
  cannot — never absorb-and-guess.**
- **The Sources criterion — `org-design.md` § Wiring the org to its reference material.** Evidence-cited,
  root/glob-level, never-invent: a root is a source for craft E only if it is an INPUT E consumes (not
  its own output), is authoritative (discovery.md's classify-by-exclusion), and mechanically feeds E
  (import graph or git co-change); confidence is tiered, the user ratifies, and an unjustifiable
  candidate is reported UNWIRED, never fabricated. **Two source types**: read-only reference roots
  (named as a path/glob) and read-write state stores fronted by a data skill (named as the gateway
  `Skill(<data-skill>)`, never the raw file). The **access channel is part of every entry** and tracks
  the two-path design — skill invocation where one fronts it, by-path marked DEGRADED where none does
  yet, upgraded on reduction. **Seam-completeness**: a subordinated concern (an owned concern whose
  output lives in another department's owned path with no gate/seam) is healed by amendment — slot
  authority + a `## Gate map` seam — never a new hire.
- **The audit heals existing orgs in-run — `audit.md` Step 5e**, riding v1.6.0's Step 5d + the
  `workforce-version:` stamp. A **reverse Sources census** (`discovery.md` § Both directions, the
  `sources` row — the twin of `records`) is the detector; a missing `## Sources` or an unowned deletable
  slot ranks **load-bearing**, above every optimization finding. Never deferred. `verify` registers the
  Sources map as a `## Coverage set` so a left-behind root fails between audits; `handbook.md` Step 3b +
  `hire.md` gate T5 on the Sources write so `org`/`hire` never mints a producing employee blind.
  **Anti-drift**: the handbook `## Sources` is the ONE authored record — census, invariant, and coverage
  all DERIVE the roots from the handbooks + filesystem; `org-config.md` re-listing them is refused as
  two-canonical-texts. Invariants **28 `INV-SOURCES` / 29 `INV-SEAM`**.
- **Enforcement — 19 paired `bin/check` assertions + `bin/prove` del-cases**, plus a `wf-conform`
  advisory (missing `## Sources`; a `Skill(X)` channel absent from the Procedure) with 4 fixtures. All
  proven to discriminate: the first full `bin/prove` run cleared the 10 anchor + criterion cases
  (358/358, zero VACUOUS) and a targeted harness cleared the 9 heal-path assertions against their real
  files. **Proving
  caught a real defect**: the discovery del-case was misrouted to `discharge.md` (`DSC`) instead of
  `discovery.md`, so under the shipped harness it would have read VACUOUS — fixed by adding a `DISC`
  constant. That is the value of proving over trusting the author's "byte-identical del-case" claim.
- **Swept adjacent debt.** Four count-pinned `bin/script-conformance` fixtures
  (`conform-companions-*`, `conform-no-negative`, `conform-under-ceiling`) had gone stale — v1.6.0's
  advisories shifted `N checks`/`N advisory` totals and the new Sources advisory shifted them again;
  re-measured (and, where clean, moved off brittle absolute counts). The directive quote is captured
  verbatim in `SKILL.md` § Directives (2026-09-02). Bumped `1.6.0 → 1.7.0`.
- **Two follow-up observations (not acted on this batch).** `bin/prove` refuses on ANY red baseline
  (lines 1249–1252), so authors cannot prove their own cases during the normally-red maintainer states
  (uncommitted immutable directive, unsynced source); a name-keyed variant — *does THIS assertion newly
  join the FAIL list under mutation* — would be baseline-immune. And absolute `N checks`/`N advisory`
  pins in the conformance fixtures break on every new advisory; the pair-delta form is the durable one.

**Landed 2026-09-01 (dev session, second batch) — dispatch fidelity: the ask survives the work
(v1.6.0).** Trigger: the owner reported orchestration "not getting the job done to specs — things get
lost in translation" and asked for an evaluation before re-auditing. Three cold reads (this repo,
a business-site project, an apps project) converged on one root cause: **the first directive — verbatim
retention of the user's words — had authoring-time mechanics only.** At dispatch time the work order
was four dispatcher-authored fields and none was the ask; the return channel was a ≤3-line summary
nothing read back; the only conformance check pointed at the Strategic Objective, never the request.
Measured on a business-site project: 252 recorded spawn edges, mean 3.5 lines, 2% carrying exit criteria,
**1** Lead→IC edge (a pathology marked CLOSED 2026-08-05, fully recurred). And both prior contract
batches (v1.3.0 completeness, v1.5.0 plan-gate) had landed in the CEO template — which the ordinary
org never instantiates, the CEO being the main session — so **zero deployed handbooks carried
either**, and with no version stamp nothing could say so.

- **The five-field work order — `org.md` CHECKPOINT clause 6 + 6c/6d.** The order opens with the
  user's request quoted unedited under `REQUEST (verbatim):`; the block survives every hop unreplaced
  (an employee handed an order without one returns `QUESTION: no originating ask in the work order`);
  and the directing node Reads the returned OUTPUT.md back against the REQUEST per criterion before
  reporting. Byte-canonical, so `org index` carries it into every existing project's `/org`
  automatically.
- **COMPLETENESS + PLAN-READINESS moved into the CHECKPOINT (6e/6f)**, template copies kept — fixes
  the never-instantiated-file gap that made both prior batches inert.
- **Echo-back on return.** CEO and IC `## Reporting` open OUTPUT.md with the quoted REQUEST plus a
  criterion → evidence table (`UNMET` stated, never omitted); the Lead guardrail forwards the block
  byte-for-byte; CEO verification gains step (4), the read-back — "the Strategic Objective says the
  work belongs here; only the REQUEST says the work asked for arrived."
- **The spawn edge is a fielded record (clause 1a)** — `request:`/`exit-criteria:` among named
  fields — and `review` § 4b prints `EDGE-FIELDS` + `DISPATCH-MIX` (the Lead-share measurement) from
  the edges it already opens. **Invariant rows 25–27**: `INV-ASK` (fidelity, the dispatcher's row-24
  twin), `INV-REMEDIATE` (a **backfill** — Step 5c had printed it citing invariants.md while the file
  had no row: the written-and-unwired shape, caught by adding row 27), and `INV-REFRESH`.
- **Audit Step 5d — doctrine refresh.** Every governed handbook whose `workforce-version:` stamp is
  absent or old is amended up to the installed contract in-run (contract sections only, judgment
  never rewritten), re-probed, restamped — printed as `INV-REFRESH`, declines must cite a shipped
  rule. The stamp itself is new (`hired:` line, both templates), `wf-conform` advises on its absence
  and on a `## Reporting` with no echo-back (advisory: both contracts post-date every deployed
  handbook), and `verify` names staleness a finding. This is the answer to "will an audit fix
  existing orgs?" — yes, as direction, not hope.
- **Honesty repairs.** The chart's two-layer chain-of-command sentence now ships with a MEASURED deny
  count (`NONE — prose-only on this install` when zero — both real orgs carried the sentence in every
  handbook with zero deny rules on disk); `org-doctrine.md`'s retracted Constitution-Gate claim
  corrected (26 days after the retraction reached four other files — the one HIGH-doctrine file with
  zero named assertions held the dead claim); `wf-conform` catches the `allowed-tools:` dead-key
  ceiling in both populations (two adopted read-only reviewers, one authorized to delete, both
  ceilings under the unread key); `preflight` prints the maintainer-mode receipt with its resolved
  path in both states.
- **Enforcement.** 21 `bin/check` assertions + 21 `bin/prove` del-cases, all proven to discriminate.
  The full prove run also surfaced two carried VACUOUS: the `bin/prove` name-drift ("third" vs
  "fourth assertion" — the row this file recorded as still owed, now aligned) and a **fresh scoping
  bug this batch itself introduced** — the session-split guard exempted any file containing
  "retract", so the org-doctrine correction (which cites a retraction) silently disarmed the guard
  for the very file its prove case mutates; the exemption is now scoped to ±200 chars of each match.
  Both repaired cases re-proven individually; suite 350/350 provable. `bin/check` 1046/0 after
  `bin/coverage --stamp` and `bin/sync --personal`. Bumped `1.5.0 → 1.6.0`.

**Landed 2026-09-01 (dev session) — the plan-gate (Definition of Ready) and vision-binding, riding the
completeness contract and the directives rail.** Follow-on to the completeness batch (`89f1a9c`): that
was a Definition of DONE; a surface could pass all three and still be the busy, off-vision page the
owner rejected. Two gaps remained (synthesis of SDLC + Tesler + a workforce self-eval): no Definition
of Ready (10 of 11 session runs fanned out a plan-less build and thrashed ~10 owner reactions; the one
that started from a PLAN converged), and vision never captured as directives (`## Directives` read
`(none bound)` on all 8 employees — the bind mechanism existed and no one used it).

- **Plan-gate (Gap A) — `handbook-templates.md`.** Extended the CEO/Lead completeness contract with a
  **PLAN-READINESS** clause: an ambiguous or tightly-coupled order needs an approved plan + acceptance
  criteria before build. Crisp any-of trigger — T1 multi-surface · T2 coupled (shared file/tree/port or
  multi-department) · T3 rebuild/redesign-shaped · T4 acceptance-criteria-unstatable. Single-IC
  unambiguous edits are EXEMPT ("a universal plan gate is its own bureaucracy" — the DoR-bureaucracy
  failure the SDLC research flagged). Structural claim, not an INV row (a plan is a property of a
  dispatch, not the audit run).
- **Vision-binding (Gap B, GENERIC) — `hire.md` Step 3c + `amend.md` § Promote + `handbook-templates.md`
  § Directives.** The directive rail only ever ran on CONVERSION (T2 extracts sacred spans; N/A on a
  hire), so a plain hire never AUTHORED a directive. Step 3c authors + binds a
  `.claude/workforce/directives/<skill>.md` with MEASURABLE acceptance criteria for a creative-lane
  role (seeded from the recruiter's researched standard); § Promote moves an owner-approved rubric/spec
  out of the throwaway run-dir into the bound directive (sha updated) so validated vision accumulates.
  No new INV — enforcement rides the EXISTING `directives-sha` resolution (bound → `verify` resolves it,
  which gives the plan-gate its teeth; unbound → conformant). The generator stays domain-agnostic; the
  Tesler content is authored at an apps project adoption, not baked here.
- **The seam:** a PLAN-READINESS order's acceptance criteria are exactly what § Promote binds; once
  bound the sha resolves — plan-gate and vision-binding reinforce.
- **Opt-in / non-breaking**, exactly like the completeness batch: `wf-conform` checks section
  presence/order not Guardrails content, and only resolves a sha when a directive IS bound, so an
  un-adopted project (all `(none bound)`, no plan-gate policy) stays conformant. Adoption is per-project.
- **Enforcement.** 4 `bin/check` assertions (1 plan-gate, 3 vision-binding) + 4 `bin/prove` del-cases,
  each proven to discriminate. Bumped `1.3.0 → 1.5.0` (1.4.0 was the intermediate plan-gate step in the
  same uncommitted batch).

**Still owed (carried, not this batch):** the pre-existing `bin/prove` name-drift — case
`bin/prove:500` names *"…third assertion…"* while its target `bin/check` assertion is
*"…fourth assertion…"*, so it reports VACUOUS; it pre-dates `89f1a9c` (present in parent `f495f1b`,
untouched by these batches) and surfaced only once the sync made `bin/prove` runnable. One-line fix
(align the names), its own change. And the executable coverage maintainer script (sibling to
`wf-census`) is owed at the first project that adopts a coverage manifest, built + proven against its
real sets.

`bin/check` 1025/0 after `bin/coverage --stamp` and `bin/sync --personal` (both `~/.claude` and the
session's `CLAUDE_CONFIG_DIR` install); `bin/prove` — all 4 of this batch's del-cases proven (manually
per-case pre-sync; confirmed end-to-end at the distribution verify), the only non-proof the pre-existing
`third`/`fourth` drift above, not a regression. Working tree, committed to main.

**Landed 2026-08-31 (dev session) — the directing node owns completeness; a multi-gate work-product
wires ALL its gates; a coverage manifest catches a left-behind surface.** Prompted by a website build
(an apps site) that shipped page after page with holes — copy that never passed the content gate,
one graphic regenerated of many, a whole `/modules` page left on the retired style — because the CEO/Lead
scoped each of those OUT of the work order and nothing checked the order. The dispatch is the org's
single unchecked point.

- **#1 directing-node completeness contract — `references/handbook-templates.md`.** The CEO template's
  `## Guardrails` now carries the contract (copy through the content gate · every in-scope asset swept
  as a census not a sample · whole surface · both design+content gates · name every scope-out), and the
  Lead template binds it ("COMPLETENESS binds you too") since a Lead directing its ICs is itself a
  directing node. 2 `bin/check` assertions + 2 `bin/prove` del-cases.
- **#2 gate-wiring — `references/verification.md` + `org-config.template.md` § Gate map + `verify.md`
  § Gate wiring.** A work-product type needing more than one gate is not done until ALL of them are
  wired into its producing pipeline; the per-project `type → [gates]` map is authored in `org-config.md`.
  WIRING only — is the gate reachable in the pipeline — never the gate's output. 3 assertions + 3
  del-cases.
- **#3 coverage — `org-config.template.md` § Coverage sets + `verify.md` § Coverage.** `verify` reads a
  per-project manifest (members · retired-markers · gates) and fails a member that is missing, carries a
  retired-direction marker (a grep, like palette-drift), or lacks its gate-pass record. COMPLETENESS,
  never quality — a taste judgment is barred and left to the critic. 2 assertions + 2 del-cases.
- **Taxonomy discipline.** All three are STRUCTURAL claims (`invariants.md`) — `bin/check` assertions +
  `/workforce verify` checks, NOT `INV-*` rows (the INV set is closed to PROCEDURAL run-property claims).
  Filing them as INV rows would be the wrong-kind error `invariants.md` warns of.
- **Distribution-safe / opt-in.** #2 and #3 are inert until a project declares its manifest (`verify.md`
  states it and 2 assertions + 2 del-cases guard it); #1 does not fail or flag existing handbooks
  (`wf-conform` checks section presence/order, not `## Guardrails` content — a contract post-dating the
  files under it is inapplicable-by-design). So `bin/sync --personal` lands all three on the shared
  install without red-failing an un-adopted project (an apps project / a business-site project / a tileset project /
  a games-site project). Bumped `1.2.0 → 1.3.0`.

**Owed, deferred:** the executable coverage maintainer script (sibling to `wf-census`) that walks a
project's sets on a host is owed at the FIRST project that adopts a manifest — built and proven against
that project's real sets as its fixture (`verify.md § Coverage` is the executor-followed check until
then). Per-project adoption (author manifests + regenerate handbooks so existing employees carry the
contract) is the next phase, an apps project first.

`bin/check` 1021/0 after `bin/coverage --stamp` and `bin/sync --personal` (both `~/.claude` and this
session's `CLAUDE_CONFIG_DIR` install); every new del-case (9) proven to discriminate. Working tree,
committed to main.

**Landed 2026-08-28 (dev session) — a shipped-file change must advance `WORKFORCE-VERSION`, enforced,
and install/`update` report the number.** Prompted by a maintainer asking whether `workforce update` is
AI-driven or scripted. It is fully scripted — it re-runs the published installer — so a past run that
"changed the version" was the model editing the anchor by hand, in the wrong place. The number belongs
where a change is *made*, and it was riding unbumped: `1.0.0` through every recent commit while fixes
landed in `bin/` and `references/`, so `update` reported `1.0.0 → 1.0.0` over a changed tree.

- **`WORKFORCE-VERSION` is the sole authored anchor; `SKILL.md`'s required frontmatter `version:` is a
  checked mirror.** `references/version.md` reworded to say so; the two are asserted byte-equal
  (`bin/check` + one `bin/prove` del-case on the `WORKFORCE-VERSION:` key — carries no number, so it
  survives every bump). Bumped `1.0.0 → 1.1.0`.
- **The bump is enforced git-natively, maintainer-side only.** `bin/pre-commit-version` refuses a commit
  that touches a shipped file (manifest paths + `install`/`install.ps1`/`manifest.txt`) without advancing
  the number, and refuses a mirror left behind or a backward move. Wired by `bin/dev-hooks-install`
  (`core.hooksPath → githooks/`); NOT in the manifest — it guards this project's own development, not a
  user's project. Proven by `bin/pre-commit-version-test` (five scenarios).
- **Both install paths report the number equally.** `install`/`install.ps1` echo `WORKFORCE-VERSION` per
  scope, and the downgrade guard moved out of `update`'s procedure into the shared installer (behind a
  new `--force`/`WORKFORCE_FORCE`), so a bare `./install` and `/workforce update` protect and report the
  same. `procedures/update.md` and `procedures/version.md` updated to match.

`bin/check` 1007/0 and `bin/prove` 316/316 after `bin/coverage --stamp` and `bin/sync --personal`;
`bin/pre-commit-version-test` green. Working tree, uncommitted.

**Landed 2026-08-27 (dev session) — `hire` becomes a recruiter: a role's bar is researched, not
assumed, and `audit` heals an org whose bars were wrong.** Prompted by a website build that shipped the
right titles and the wrong jobs — undifferentiated graphics, a missing card image that passed 451 e2e
tests as a "deliberate stage," no design critic at all. The org was derived from project evidence but
nobody encoded the industry bar for the craft, and the available design skills (`/frontend-design`,
`/design`, `dataviz`, `artifact-design`) were never matched to the role.

- **The recruiter, as a mechanism skill — `references/recruiter.md` + `bin/wf-skill-match` +
  `recruit-seed.md`.** Per the data-acquisition directive it is invocable without a spawn and returns a
  cited, cached role dossier: industry-standard responsibilities, the quality bar, the failure modes to
  gate against, and the matched skills. The web research is **FORCED** — a blocking precondition of
  authoring the bar, degrading loudly to the shipped seed only on a genuinely dead network (the
  tier-canary `UNAVAILABLE` shape), never faking a researched bar. `wf-skill-match` is deterministic and
  ranks the host's installed skills against the role's competencies (HEURISTIC — look-here evidence).
- **Wired into the shared authoring path — `handbook.md` § Step 1.5.** Runs on every Step-1 case
  (conversion, hire, refresh), so `hire` and `audit`'s greenfield batch both recruit (Core Principle
  7c). The dossier's failure modes become `## Verification` bar entries; its matched skills become
  `## Procedure` steps. `org-design.md`, `hire.md` (`INV-RECRUIT`), and `evaluators.md` carry the rest.
- **The design critic — the `ui` catalog, the fifth evaluator capability.** Medium-disjoint from
  `image-eval`; its `[hard]` rule is **no missing art — a blank or placeholder media slot FAILS**, the
  exact hole the blowout exposed. Tier-3 grep for a design employee, tier-4 via the evaluator, installed
  on absence.
- **`audit` § Step 5c heals an existing org in-run.** It forces fresh research on each employee's role,
  diffs the current `## Verification` bar against the researched standard, and amends the gap in the same
  run (DOCUMENT-attributed, re-probed — no deferment queue). It also derives the domain's expected roster
  and staffs the roles the org is missing, the design critic among them (`INV-REMEDIATE`, four counts).
- **User directive captured verbatim** — *"hire the most capable candidate"* + *"...force some research
  on what those standards are"* — `SKILL.md` § Directives, 10th stamped sacred block, governing
  `recruiter.md`: capability is a property of each hire not the headcount, reconciled to the configured
  budget with a receipt, and measured against a freshly-researched standard.
- **Enforcement.** 9 `bin/check` assertions + 9 byte-identical `bin/prove` del-cases (A1–A9), one per new
  rule. A tangential find fixed on discovery: `doctrine-lead`'s handbook told it to escalate all
  `bin/check` edits to engineering, contradicting `doctrine-author`'s owned scope — corrected to delegate
  doctrine-binding assertions down and escalate only script/platform ones.

`bin/check` 985/0 and `bin/prove` 301 of 301 after `bin/coverage --stamp` and `bin/sync --personal`.
Working tree, committed to a branch.

**Landed 2026-08-26 (dev session) — the budget questions are fully mechanised, and the residual
wording duplication the mechanisation left behind is closed with its own drift guard.** The budget
picker was half-mechanical: `wf-model-budget` derived the model pool from the template, but the
effort ladder and the four question headers/bodies were still reconstructed from procedure prose on
every run. This session finished the job.

- **`wf-effort-budget` added.** The effort ladder is now a pure function of `org-config.template.md`
  § Effort statics plus per-model rung availability in `platform.md`, mirroring `wf-model-budget`. It
  emits both effort calls whole so the caller renders them verbatim and rebuilds no ladder or window
  by hand — the reconstruction path that read a project's stale `org-config.md` and reproduced its
  pre-split lane structure (reported 2026-08-26).
- **The four question headers/bodies are made canonical and emitter-emitted.**
  `org-config.template.md` § Budget question wording now owns all four calls (model/A, model/B,
  effort/A, effort/B) stated once; both emitters parse that block and print header+body above their
  options.
- **The residual duplication is closed with its fix.** `audit-setup.md` § Step 0.4a–0.4d had still
  restated all four wording blocks verbatim under a "Use this wording" line — the same constant in
  two places (Principle 9a). Those four blocks are now pointers to the canonical home, parallel to
  how § Step 0.4a already points at § Model statics for the model pool. A `bin/check` assertion
  (`budget wording: no reference restates the canonical question copy`) scans every reference except
  the canonical one for the four headers and fails on any reprint; the paired `bin/prove` append-case
  reprints a header into `audit-setup.md` and confirms the check flips to `✗` (PROVEN, not VACUOUS).

`bin/check` 946/0 after `bin/coverage --stamp` and `bin/sync --personal`. Working tree, not yet
committed.

**Landed 2026-08-25 (dev session) — the code-evaluator gains a language-agnostic resource-awareness
dimension (RC1–RC6): memory & CPU cost recognised from what a variable stores.** A `/workforce dev` run
audited the whole code-evaluator process and confirmed a missing axis: across the entire code catalog
`memory`/`CPU`/`allocation`/`leak` appear zero times, and `performance` appears once — only to defer it
to "other passes" that never existed. The complexity pass (`cross-file-detection.md` §5) scores
*cyclomatic/cognitive* complexity, a maintainability proxy, not computational time/space cost. That gap
is now filled.

- **Six cost classes, agnostic by construction.** Online research into expert practice across four
  unrelated memory models — C++ value semantics, Python names-bind-objects, PHP zval/copy-on-write,
  JavaScript reference-vs-primitive — collapsed onto **one** set of six classes: RC1 needless
  copy/value-vs-reference, RC2 materialize-instead-of-stream, RC3 unbounded retention (leak), RC4
  allocation churn on a hot path, RC5 wrong container/representation, RC6 type/shape stability in hot
  code. The convergence across four runtimes is the grounding — a class that recurs in all four is
  cross-cutting, so the taxonomy and its detection heuristics are agnostic and the per-language table is
  only an illustrative *surface*. The one runtime-bound bucket, RC6, is stated as an agnostic principle
  ("keep hot code type-stable; know your runtime's deopt cliffs") with the engine specifics in the
  appendix. This answers the user's "can it be language-agnostic?" — yes, for all six.
- **Three disciplines make it safe to ship, borrowed from the catalog's existing epistemics.** Every
  finding is **report-only** (a candidate, never a verdict — no static reader sees runtime scale); it
  fires only through the **scale gate** (a hot path, named `file:line` + why, or it is not reported —
  RC3 leaks excepted, being unbounded growth not a constant factor); and a **resource safety floor**
  makes premature/ineffective optimisation itself a false positive. Cited-not-measured, per this file's
  measured-or-cited rule, with four independent primary sources per class (Core Guidelines/Meyers/Carruth;
  CPython docs/Ramalho/Szorc/Witowski; Popov/php.net/phpdelusions; V8 blog/MDN/Node/Osmani).
- **Detector ships with its fix.** Landed in the authored slot
  `references/evaluator-additions/code-eval.md` at `code-additions-version: 3` (the vendored corpus is
  untouched), with a `bin/check` coupling assertion — the RC signals may not ship without both the
  report-only discipline and the scale gate — and a `bin/prove` del-case that deletes the unique
  `Report-only, always` anchor and confirms the check flips to `✗`. Re-seeded into this project's own
  installed catalog via `bin/wf-seed --execute` (`v2 → v3`, region written to
  `mistake-taxonomy.md`), anchor prose reconciled to v3, coverage header regenerated.
- **Off-the-Street gate passed.** A cold-read probe — a fresh context that never saw the authoring —
  read only the installed RC section and applied it to a six-case known-answer diff: it flagged every
  real hot-path cost (RC4+RC2 in a Python handler, RC3×2 in a JS module, RC1 in a per-request C++
  helper) with hot-path citations, and correctly *withheld* both planted false positives (a
  small-bounded membership test; a generator over already-materialised data) citing the exact guards.
  No AMBIGUOUS items. Release Record: probed PASS.

`bin/check` 937/0 after `bin/sync --personal`; the `bin/prove` del-case verified to flip the new check.
Working tree, not yet committed.

**Landed 2026-08-25 (dev session) — a live audit of a business-site project found `wf-seed` could not reach a
customized, personal-scope install, and the three distribution defects that audit had deferred are now
closed.** An `/workforce audit` on a business-site project reported `INV-SEED 2 error` and carried three
deferred rows, each a fix that lives in this distribution and is reachable only through `/workforce
dev`. The user asked whether audit was still broken; a dev session reproduced the failure, drained all
three rows, and seeded a business-site project.

- **`wf-seed` now resolves slots and catalog targets across scope and layout.** Three defects, each
  reproduced against a business-site project before its fix. (a) `_slot_dir` searched only project-relative
  paths, so a personal-scope install — `~/.claude/skills/workforce`, where the slots actually ship —
  found nothing; the home path is now a candidate. (b) The region target was resolved only at the skill
  root, so a catalog kept under `references/` (the ordinary customized layout) reported the target
  absent; target and anchor are now resolved against both the root and `references/`. (c) The text
  target was hardcoded `text-tells.md`, so a retargeted catalog reading `references/ai-patterns.md`
  never matched; targets are now a candidate list that honors an anchor `region-file=` declaration
  first, so the choice self-stabilizes across runs. Shipped with three fixtures for the references/-subdir,
  retargeted-text, and no-target shapes the old `seed-fresh` fixture never exercised, their
  `expectations.json` rows, a `bin/check` assertion, and a `bin/prove` case. a business-site project was then
  seeded (`2 seeded`, idempotent on re-run).
- **`wf-pin-check` skips `.next/`.** `SKIP_DIRS` excluded `dist` and `build` as generated copies but
  not `.next`, so the pin guard would walk a Next.js build artifact and rewrite a gitignored generated
  file. `.next` is now a member, shipped with a fixture proving the walk stops there, a `bin/check`
  assertion, and a `bin/prove` case. Closes `DEF-2026-08-12-pin-guard-walks-next-build-artifact`.
- **The handbook length ceiling is a measured floor of 172 lines.** The 150-line ceiling forbade both
  a longer handbook and condensing binding prose, an unsatisfiable pair for a handbook carrying one
  job's worth of irreducible rules. A live relocation of the worst case (`engineering-site`, 242 lines)
  to everything genuinely relocatable reached 172, with retention verified and a cold-read re-probe
  passing. `delegation-budget.md` now decomposes 172 into a 154-line authored body plus an 18-line
  allowance for the auto-generated `ORG-RECORD`/`ORG-CHAIN` block the `embed` step appends and no author
  can relocate, labels it a measured floor, and stamps it, keeping the relocation-not-condensation rule
  intact for what genuinely is relocatable. `bin/check` and `bin/prove` bind the measured value; 150 is
  written in no live check.

`bin/check` 936/0 after `bin/sync --personal` to runtime and personal install. Working tree, not yet
committed. a business-site project's catalogs, anchors, and `deferred.md` are its own repo's state — its next
audit reconciles the deferred rows now that the tools land.

**Landed 2026-08-25 — the code-evaluator ranks complexity by concentrated mass, and two harness
defects it surfaced are fixed.** Brought by the user, who found `~/lab/slopcheck-deslop` (a
third-party tool built on SlopCodeBench, arXiv:2603.24755) and asked whether anything ported. One
idea did; the rest was measured against this project's own discipline and left where it was.

- **Complexity prioritization, ported into the evaluator additions.** `evaluator-additions/code-eval.md`
  gains a ranking method — order flagged hotspots by `mass = CC × √SLOC`, so a short branchy function
  outranks a long flat one — with the paper's 0.34 human / 0.68 agent concentration band as an
  orientation figure, never a gate. It sits under its own heading, explicitly not a Group W1
  measured-defect row, because it names no defect seen here; the file's anti-analogy discipline holds.
  Only the language-agnostic metric was taken. Its eleven per-language ast-grep rules are measured in
  other repos and were left there — porting them would break the evaluator's language-agnostic
  principle. `code-additions-version` bumped 1 → 2, the trigger that carries the section to existing
  installs via § Forcible propagation on their next audit. Shipped with a `bin/check` assertion
  coupling the metric to its anti-gate caveat (if the formula or band ships, both "do not gate" lines
  ship with it) and a `bin/prove` del-case. Commit `b29ee83`.
- **The README anchor check now matches GitHub's slug rule.** Verifying the above hit a red `bin/check`:
  `README: every in-document anchor resolves` was a false positive on three legitimate TOC links. It
  harvested only h2–h3 headings (missing a nested h4 target) and hyphenated punctuation where GitHub
  deletes it (`Isn't` → `isnt`, `CLAUDE.md` → `claudemd`). The slug builder now replicates GitHub's
  actual rule — lowercase, delete punctuation, spaces to hyphens, across h2–h6 — so it accepts what
  GitHub renders and still fires on a genuinely broken anchor. `bin/check` 929/0. Commit `8197665`.
- **`bin/prove` no longer reads an incomplete `bin/check` as green.** A full prove run reported four
  checks VACUOUS with the signature "did NOT fire — 0 other failures", each pre-existing and none tied
  to the work above. They are not vacuous: a faithful harness replica and two clean runs show all four
  firing (273/273 proven, 0 vacuous). The four had ridden in a shard whose `bin/check` subprocess died
  under WORKERS-way concurrency and emitted no `✗` lines, which `failing_checks` read as a clean pass —
  the same silent-staleness this file exists to catch, one layer down in the prover itself.
  `failing_checks` now requires the run to exit 0 or 1 and print its `passed, … failed` summary; a
  broken run is retried, then raised, never returned as an empty verdict.

**Landed 2026-08-24 — text-eval is mandatory before a prose deliverable is done, and the Escalation
Gate stops agents escalating what the documents already answer.** Landed this session in commit
`be8be29` (plus follow-ups), each rule with its own `bin/check` assertion and `bin/prove` del-case.
Reported by the user, who noticed across several projects that a lead hits a conflict and either
escalates a non-problem or acts contrary to a handbook on a hunch, until the run stalls asking the
user to adjudicate.

- **text-eval before done.** `verification.md` now requires every prose deliverable to pass the
  catalog self-check before it is done, wired into the handbook before-done gate and the audit
  `INV-HOUSERULES` fold. The `[hard]`/mechanical tells fire on all prose; the conversational-register
  test keeps its own scope.
- **The Escalation Gate** (`references/principles.md § Resolve from the documents before you
  escalate`). Born from a failure this same session: a lead escalated to the CEO the claim that a peer
  could not do in-scope work — false, and answerable by reading that peer's handbook; the CEO nearly
  acted on it unverified. Preloaded into every employee, it curbs both over-escalation (read laterally
  before ruling a peer out; a resolvable escalation is itself a defect) and acting contrary on a hunch
  (the directive is the tie-breaker unless you can quote the overriding fact), and the receiver
  verifies before acting. Carried to the dispatcher by an `org.md` rung, and to existing projects by an
  `audit.md` Core-skill forcible refresh: employees preload the installed `operating-principles` skill,
  so re-installing current shipped principles every run repairs an org built before the gate existed.
- **Gotcha, recorded so it does not recur: a bare-basename `file.md § Section` citation is ambiguous
  when two files share the basename.** `principles.md` exists at both `references/principles.md` and
  `references/procedures/principles.md`, so a citation written `principles.md § …` bound to the wrong
  file and failed the anchor-checker with a confusing "does not resolve" — twice, mid-order, costing a
  resume each time. The fix is to cite the disambiguated path and match the heading text verbatim. The
  stronger fix, left as a candidate: have the anchor-checker warn when a basename is ambiguous rather
  than silently bind the first match.

**Landed 2026-08-20 — `wf-remainder --dead-scripts` now honors `.censusignore`; classifier host-limit
re-measured stale on 2.1.235.** Found by `/workforce dev audit` (run `20260820T180010Z`) of this repo.

- **`wf-remainder` false regression, class-fixed.** This repo vendors two gitignored foreign overlays
  from a business-site project (`.claude/skills/voice`, `voice-text-eval`); `voice-text-eval/SKILL.md` names
  `steganographer/scripts/scrub.js`, which resolves only in that other repo. `wf-census` honors
  `.censusignore` via its public `ignored()`, but `wf-remainder --dead-scripts` globbed skills directly
  and flagged the overlay — a `PASS-DEAD-SCRIPT` "regression" on every ratchet run. Fixed source-first:
  `wf-remainder` now imports `wf-census` and calls `census.ignored()` to skip declared-excluded skills
  (the one-answer discipline `ignored()`'s docstring already anticipated). Shipped with two fixtures
  (`fixtures/scripts/remainder-ignored-skill`, `remainder-ignored-undeclared`), an `expectations.json`
  row, and a `bin/prove` del-case. `.censusignore` at repo root now declares the two voice overlays out.
  `bin/check` 912/0; ratchet 0 regressions.
- **The auto-mode classifier no longer refuses the agent's settings write on 2.1.235.** Three audits
  (`deferred.md` Q-1/Q-2/Q-3, measured on 2.1.223) recorded the Step 0.8 additive write as refused above
  the permissions layer, dischargeable only by a human `!` command. Re-measured on 2.1.235: it succeeded.
  So this run added the scoped `Bash(./bin/*:*)` grants and wired the three shipped hooks in-run, and
  `platform.md`'s DOCUMENTED refusal fact is now stale on this harness. Nothing was changed in the
  doctrine that *handles* a refusal — that path is still correct and still needed on hosts that do refuse;
  what changed is that this host stopped refusing.

**Landed 2026-08-19 — the `/org` receptionist is a project skill in every scope; no audit-generated
skill lives at personal scope.** Reported by the user (`/workforce dev`): running `audit` across
several projects, *"the org skills and others created by the audit are being placed in the global
directory, not the local project."* The alarm was that per-project ledgers had merged into one shared
skill dir. **They had not** — verified on disk: every project's `.claude/workforce/personnel/**`,
`org-chart.md`, and `org-config.md` were correctly isolated (distinct file counts 14/22/20/31/19 across
`~/lab`), and `operating-principles`, `text-eval`, and `code-evaluator` were already project-local
everywhere. The one thing actually global was the `/org` skill itself, and its block was generic —
placeholders, zero roster — so nothing leaked between projects.

- **Root cause was an under-specified bootstrap, not a path bug.** `procedures/org.md` step 2 said
  *"Missing → bootstrap from templates"* and named **no destination path**, while `templates.md`/`scopes.md`
  documented `/org` as living "alongside `workforce` (same scope)" — personal for the ordinary personal
  install. The executor therefore placed `/org` at `~/.claude/skills/org/` on some runs and in-project
  on others (a tileset project had a local copy; four others resolved the global one). A personal-scope
  `/org` also *shadows* a project's own (skills resolve enterprise > personal > project), so a project
  that audited its dispatcher silently ran the global one.
- **The fork the user chose: project-local, always.** `/org` now joins `operating-principles` and the
  evaluator catalogs — everything `audit` generates is project state under `${CLAUDE_PROJECT_DIR}/.claude/`,
  and the only workforce skill at personal scope is the shipped `workforce` skill. Doctrine reversed in
  `templates.md`, `scopes.md` (new § *The `/org` receptionist is project-local*, and the "What lives
  where" table moved the row), `procedures/org.md` step 2 (now names the destination — the fix is the
  anchor), `vendor.md` (no longer vendors `org/`), and `verify.md` (new scope row flagging a
  personal-scope `/org` that shadows a project's own).
- **Enforcement shipped with the rule** (four `bin/check` assertions + a `bin/prove` case): step 2 names
  the project skill root; `templates.md`/`scopes.md` carry the new wording; and a paragraph-scoped
  regression guard refuses any shipped reference that asserts the pre-2026-08-19 scope as a **live**
  claim, exempting the dated-retraction paragraphs. `bin/check` 907/0.
- **Migration done in the same run.** Every audited project machine-wide now has its own
  `.claude/skills/org/` (six created — four in `~/lab` plus a course project and a client website;
  a tileset project already had one), and the global `~/.claude/skills/org/` was backed up and removed.
  *Still open from this:* the six migrated copies carry the canonical CHECKPOINT as of the global block's
  last `org index` (2026-08-13); each project's next `audit`/`org index` re-derives it against its own
  chart. Behavior is unchanged in the meantime — the block dispatches against `$PWD`'s chart, which was
  already the project's.

**Landed 2026-08-17 — model budget streamlined against benchmarks, and the creative floor rewritten
from per-department to per-role.** Requested by the user (`/workforce dev`) after a review of the budget
selector plus published benchmarks (SWE-bench, Terminal-Bench, the Anthropic model reference, verified
2026-08-17). Two changes, both in the shared budget/lane files so every project inherits them:

- **Pool + lane defaults + recommendations.** The four-model statics pool is now
  `claude-opus-5` (code) · `claude-opus-4-8` (analytical Lead) · `claude-opus-4-6` (creative) ·
  `claude-sonnet-5` (analytical IC) — a clean cost ladder that drops the three-near-identical-Opus
  redundancy and the frontier `claude-fable-5` (still reachable via the blank field, as is
  `claude-haiku-4-5` for mechanical ICs). The **analytical lane now splits its recommendation by tier**:
  Opus 4.8 for the Lead (steerable thought-partner; chosen over higher-scoring Opus 5 because a
  coordinating seat must stay steerable as context grows), Sonnet 5 for the wide-wave IC (~40% cheaper,
  near-Opus). `bin/check`'s lane-recommendation parser was updated from three lanes to four and made
  column-agnostic. The effort budget marks its recommended rung the same way the model budget does, and
  Step 0.4b now caps effort options at four (the ladder is five) and drops the far rung. The advisor's
  blank field is now `none` (removes `advisorModel` entirely), not "No Advisor". `model-map.md` was
  un-stalled (it still said "nine objects / Model budget (5)") and is documented as the standalone editor
  for every budget value — model, effort, advisor — without a full audit.
- **Creative floor → per-role.** The floor no longer assigns whole DEPARTMENTS ("content and visual
  design are always creative"); it assigns per EMPLOYEE by the work its handbook describes. Generative
  work is always creative wherever it sits (the floor's anti-cheapening intent, preserved); a support
  role inside a creative department — researcher, promoter, mechanical evaluator — is analytical and
  routes to the cheaper IC. Ambiguity errs toward creative and is named in the report. `bin/check`'s
  floor assertion was rewritten to test the new bidirectional per-role framing. This is the bigger
  token lever than the pool edit: measured against a business-site project, the pool change alone reached only
  3 of 18 employees, while per-role classification reaches every mechanical support role the old
  per-department floor cheapened at authorship prices — across all projects, not one.

**Landed 2026-08-12 — a commit-time guard that keeps dependencies pinned and Dependabot present,
installed WITH audit.** Requested by the user (`/workforce dev`): *"a system installed with audit that
when committing any code, add a new check to make sure that all packages are pinned and dependabot is
added to the repo."* Two forks the user chose: the mechanism is a **git pre-commit hook** (fires on
every `git commit` by anyone, not a Claude settings hook), and on violation it **auto-fixes then
allows** the commit rather than blocking it — a detector ships with its fix (`SKILL.md` § Directives).

- **`wf-pin-check`** (`workforce/bin/`, stdlib Python, ~1,050 lines): scans dependency manifests, flags
  any spec not resolving to an exact version, and on `--execute`/at commit time pins the loose specs and
  writes/merges `.github/dependabot.yml`. Auto-pin at launch covers **npm** (`package.json`; lockfile
  version beats the range floor) and **Python** (`requirements*.txt`; pinned only from a lock, never
  invented); every detected ecosystem gets Dependabot coverage (add-only, never clobbering an existing
  entry). Anything it cannot deterministically pin — a wildcard with no lockfile, a bare `flask`, an
  ecosystem without pin support yet — is reported `unpinnable`, a **measured limit, not a failure**
  (precision is a property of the detector). Printed `INV-PINS  unpinned N · pinnable M · unpinnable K ·
  dependabot MISSING|PARTIAL|PRESENT`.
- **The hook is a copy of `wf-pin-check` itself**, not a separate shell wrapper. `--install-hook`
  copies the script to `.claude/workforce/git-hooks/pre-commit`, chmods it, and points `core.hooksPath`
  there; git runs it, it recognises the `pre-commit` argv name, auto-fixes against the repo root, then
  chains any prior hook and returns *that* hook's exit code (a prior gate still blocks; only the guard's
  own contribution is non-blocking). **The first design shipped a bash wrapper at
  `workforce/git-hooks/pre-commit`; it collided with three checks at once** — shipped scripts confined
  to `workforce/bin/`, every shipped script has a fixture, marker-lint AST-parses every shipped script
  as Python — and the fix was to remove the foreign file, not to loosen three checks and exempt one from
  the re-runnable-test invariant. One Python file, one behavior on both platforms (Core Principle 9).
- **Installed WITH audit** at new **Step 6-G** (`wf-pin-check --install-hook --root <repo> --execute`,
  skip-and-report on a non-git target), reported by **`verify`** (WIRED / UNWIRED / NOT A GIT REPO from
  `core.hooksPath` + the `git_config` ownership sidecar), and wired/unwired by **`/workforce hooks`**
  and `disband` — the same make/report/unwire lifecycle the settings hooks have, on git config instead
  of `settings.json`. `INV-PINS` is invariants.md **row 21**, the first row a git hook prints rather
  than an `audit` run.
- Enforcement landed with the rule: **16 script fixtures** proven by breaking (npm report↔execute,
  lockfile-beats-floor, clean, dependabot partial↔merge, python unpinnable↔locked, precommit
  fixes↔fixes-nothing, install-hook-nongit, cargo measured-limit, json, bad-flags), **3 idempotence
  writers**, and **5 `bin/check` assertions** (audit Step 6-G order + install command, verify wiring
  row, hooks unwire path, the guard emits `INV-PINS`), each proven by breaking in `bin/prove`. Full
  harness green: `check` 891/0 · `prove` 236/236 zero-vacuous · `script-conformance` 129/0 ·
  `idempotence` 11/11 · `conformance` 85/0.

**Still open from this:** (a) **argv0 dispatch has no fixture** — `bin/script-conformance` always
invokes the script as `wf-pin-check`, and a fixture named `pre-commit` would run against the harness's
own cwd (the live repo), so the git-hook *entry* is covered only by an out-of-harness live test on a
throwaway repo, not by a re-runnable fixture; the `--pre-commit` *mode* is fixtured. (b) **A fixture
cannot contain a `.git`**, so `staged` behavior at commit time is proven by the same live test, not by
`conformance`. (c) `references/scopes.md`'s canonical resolver tests `[ -d "$WF" ]`, so a personal
install predating a new script satisfies the directory test and dead-ends — resolving on the *script*
would fix the class; noted by script-author, not chased here.

**Landed 2026-08-11 — a dispatched teammate's death is proven by its artifact, not by an empty list;
and a run reaps its own teammates.** Reported by the user against a real incident on another install:
an `audit` left ~26 idle completed teammates addressable after they returned, and — earlier in the same
run — `ListAgents` returned "No reachable agents" *while three panel members were still mid-flight*, so
the orchestrator read the empty listing as death and **re-dispatched the entire panel**: duplicate
spawns, wasted tokens, risk of double-writes. Two rules, one commit (`2210887`):

- **Rule A — confirm-death-by-artifact before re-dispatch.** An empty or failed `ListAgents`/reachability
  check never proves a dispatched teammate is gone; liveness is confirmed only by the artifact it was told
  to return (a probe writes to the work dir, an author returns a handbook, a panel member writes its brief).
  Absent artifact → still working, never re-spawn. Stated canonically in `staging.md`'s dispatch wave and
  cross-referenced from `audit.md` Step 5.
- **Rule B — end-of-run teardown of the run's own teammates**, after their results COMMIT (`audit.md`
  close). Cleanup only, and the prose says so: never a gate, never a precondition, no 200-cap refund
  (fact 8 counts a spawn at creation), and **no unmeasured concurrent-slot benefit claimed** — the
  justification is removing idle clutter and the ambiguity that produced Rule A's false-death misread.
  Cites fact 8's "REPEAT OFFENDER" note as the reason this must never become a cap check. Reaps only
  teammates this run spawned, never adopted/pre-existing agents.

Each rule ships its `bin/check` anchor (two assertions added); `bin/check` green at 886/0.

**Still open from this:** the teardown and the liveness rule are doctrine proven by their `bin/check`
anchors, but neither has yet been exercised by a live `audit` on this host — the re-dispatch guard and
the reap only run inside a real dispatch wave, and that end-to-end run is the next verification.

**Landed 2026-08-10 — no run may leave a deferment queue, and a `dev diagnose` that drains workforce's
own blocks to a fixpoint.** Reported by the user against a course project re-audit whose close read
`INV-DEFERRED carried 3 · decided-keep 2 · intentional 1` and offered three "optional refinements" to
keep or resolve: *"workforce is still creating a deferment queue. this is absolutely not acceptable! …
NO EXCEPTIONS! NO BLOCKS! NO EXCUSES!"* Captured verbatim in `SKILL.md` § Directives (2026-08-10). Two
parts, one directive:

- **The class fix.** `discharge` drains to **fixpoint** (resolve → re-scan → resolve what surfaced,
  until nothing OPEN remains but cited survivors); `audit`'s close loses the "keep the stable state"
  menu; `DECIDED` is applied in the same run, never parked; a row about the project's **own** work is
  never carried to a next run. Gates: `INV-DEFERRED` (row 12) now asserts the queue ended empty but for
  cited survivors, `INV-CLOSE` (row 17) that the drain ran to fixpoint. Four `bin/check` assertions,
  four `bin/prove` cases — `discharge.md`, `audit.md`, `deferred.md`, `invariants.md`.
- **`diagnose`.** New dev-only command (`references/procedures/diagnose.md`): turns the audit inward on
  the three deliverables — **install**, **update**, **streamline** — over a read-only composite
  (`audit --review` self-run, `verify`, `preflight`), classifies each block by deliverable, and drains
  it in-run: APPLY-NOW for mechanical, ROUTE-AND-IMPLEMENT (fix now, never a spec for later) for
  judgment, looping until all three are clear. Seven `bin/check` assertions, seven `bin/prove` cases.
  Wired into the frontmatter command enumeration (so the phantom-command gate passes), Quick Commands,
  Display-vs-Execute, Self-Exclusion, `manifest.txt`, `COMMANDS.md`.

**Partly closed 2026-08-11 — the first live `/workforce dev diagnose` run against this repo.** The
composite orchestration ran end to end: `check` (886/0), `prove` (231/231, tree untouched),
`conformance` (85/0), `idempotence` (8/8), `script-conformance` (113/0), `coverage` (informational),
and `wf-preflight` (0 blockers). All three deliverables classified **CLEAR — zero blocks**. Two
decisions recorded so a later run inherits the reasoning, not a mystery: (a) `baseline` targets a sample
project (a business-site project) by default, so its unpaired-marker and credential findings are that repo's
state, not a workforce block — the "another repository" survivor the procedure names; (b) the live
agentic `dev audit --review` self-run was **not** spawned — its `INV-*` surface is already asserted
green by `check`, `prove` proves every one of those assertions fails when its guarded text breaks, and a
zero-write review run yields no commit, so spinning the org-design panel to restate measured-green data
is exactly the spend the second directive forbids.
**Still open from this:** the **ROUTE dispatch loop** stayed unexercised — a clean tree produced no
block to route, so `ROUTE-AND-IMPLEMENT` has still never dispatched a maintainer fix inside a live
`diagnose`. That path closes only on a run that finds a real source block, or on a seeded-block test
(procedure § Verification).

**Closed 2026-08-07 — a run staged a deletion, said "the sweep is now unblocked", and handed the user
the command.** Reported by the user with the run's own closing report: *"we are still having issues with
outstanding items being left for the user to mitigate after an audit."* `INV-SWEPT` (invariants row 20);
four `bin/check` assertions, seven `bin/prove` cases, all seven proven by breaking.

**Row 19's consumer was never built.** `INV-STAGED` landed 2026-08-06 and proves the removal set was
*written*; nothing proved it was *emptied*. So the measured run printed
`dispositioned 1 · staged 1 · marked 1` — fully UPHELD, hashed undo on disk — deleted nothing, and closed
with every invariant passing. One day and one direction apart from the gap it was built to close.

**And the reason it gave is not reachable by any earlier rule.** Rows 14–17 all catch a run that
*invented* a refusal at close, so tightening what counts as a rule caught them. This run quoted the
**user's own sentence** — *"you asked for conversions and evacuation"* — plus a real shipped paragraph
(`sweep.md`'s *"never auto-fired"*, written to stop a **hook**, and `SKILL.md`'s *"`audit` never reaches
it"*, true of the command and false of the act). Both were really there. What forbids it is the
distinction between what an ask **starts** and what it must **finish**, and nothing had drawn it: a run
that created the intermediate state itself is finishing inside the ask that created it.

| | |
|---|---|
| `INV-SWEPT` | `staged N · removed N · refused N · K uncited refusals`, owed by **both** entry points — a line only the standalone command printed is a line the measured run would still not have owed. `K > 0` is `NOT UPHELD` |
| the start/finish rule | `invariants.md` § When they are computed. Three things may leave a staged act undone — a named precondition, a `NOT UPHELD` row, `--review` — and there is no fourth |
| the `DEF-Q` loophole | `audit` Step 6c told runs to queue rows against `/workforce sweep`, which `deferred.md` already lists **by name** among five measured malformed dischargers. Same gates both sides: if they pass, there is no row to write |
| the hand-back is not a section | the *"what I did not do"* rule was written against a **heading** and the next run wrote a **paragraph** — a closing status note naming a command for the user to type. `audit` § the closing report now stops on the act rather than the markup |

**A queue row whose premise was never tested, found in this repo's own queue.** `Q-2` — three shipped
hooks wired in no settings scope, including `wf-protect-directives` (defends the user's first directive)
and `wf-standing-request` (sole carrier of the cold-reader request since the evacuation) — was
categorised **measured host limit** on `Attempts: 0`, borrowed from `Q-1`. `deferred.md` now requires
≥ 1 attempt **of that row's own act**; an inherited verdict is a reading, the same rule `INV-SPAWN` and
`INV-CANARY` already state. **Measured against the new rule in the same pass: two attempts, two tools,
both refused verbatim by the auto-mode classifier.** The premise held — and it held by luck until
somebody tried it.

**`_INV_COUNT_RX` in `bin/check` stopped at "eighteen" while the declaration already said "Nineteen".**
The scan that exists to catch a restated invariant count had a hole at exactly the two values it was
about to need.

**A `discharged by` cell can be runnable-verbatim and still not reach the tree.** `deferred.md` required
"a literal runnable command, never a category" — a test of **syntax**. `Q-2`'s cell read
`/workforce hooks --execute, run by a human`: literal, runnable, correctly named, owned by the right
procedure, **and its only act is the write the row records as refused.** `Q-3` named "the same human
settings write", which no file had ever written down. **Three rows, one refused act, one cell that
reached anything.** Now BLOCKING: a cell may never name a gesture the row's own `Measured` evidence
already refuses, the remedy is the artifact that performs the act rather than the command that
re-attempts it, and rows recording one act get **one** artifact. All three now point at
`work/audit-20260807T002052Z/settings-remedy.md`, which carries the complete file.

**Closed 2026-08-07 — `doctrine-author` was UNRELEASED behind a DEF that had been fixed and never
closed.** Its amendment had been on disk since the 5th probe; the record still read `open`, so the
ledger said unreleased while the handbook said released. Re-probed under Release Gate rule 6: three cold
reads, `QUESTION` → `QUESTION` → **PASS**.

Both `QUESTION`s were new defects in a released handbook — which is the gate working, not a regression;
a probe is one sample and the 5th executor did not hit them:

| | |
|---|---|
| the probe invited a choice its procedure routes on | *"invent one: a naming, **ordering**, or pairing rule … classify it structural / procedural / advisory"*, then commanded the enforcement artifacts unconditionally — while `## Exit criteria` said a procedural rule *"is complete without them. Do not manufacture one"*. `invariants.md`'s canonical **procedural** examples are ordering rules, so an executor taking the probe's own suggestion is commanded and forbidden at once |
| the wrap lint was vacuous by construction | `git diff … \| awk 'length > N'` over a deliverable under `.claude/`, which `.gitignore` excludes — **exit 0 whatever was written**, on every probe run. The handbook had noticed the gitignore fact twice and filed it both times as a convenience |

**Then rule 5 fired — two consecutive fails on one section pairing — and the escalation found the real
defect.** `## Exit criteria` carried **four** dated clause-level patches, each closing one collision a
cold reader had just hit; the fifth, written that day, named two clauses and left three, and **the very
next cold read asked about exactly those three.** Clause-by-clause disclaiming cannot converge: naming
some clauses certifies the rest by omission, at one probe cycle each. `## Probe` now **enumerates** the
whole mapping — *governs unchanged* / *satisfied by `<substitute>`* / *does not apply, because
`<trigger>`* — and closes with the sentence that makes any remaining gap self-reporting. Rule 5 said to
escalate and proposed *"a split or scope reduction"*; **neither was the right fix here**, which
`ORG-probe-context-substitution` records rather than works around.

**Four class rules, not four instance fixes** — three in `handbook-templates.md`, one in
`evaluators.md`, each with its `bin/check` assertion and `bin/prove` cases proven by breaking, so no
future hire in any project reproduces them. The fourth came from the 8th probe's improvement
observation: **a supersession register scoped by enumeration goes stale.** The em-dash standdown was
justified by a claim about a **corpus** and scoped to three enumerated paths *"and nowhere else"*, so it
missed the reporting directory every handbook *compels* its executor to write into — the rule fired at
full strength on prose in that house style, by a reader who had just read the whole corpus, as the
required deliverable of the run being judged. The tell is now stated: **a scope whose paths do not
follow from its own reason is an enumeration standing in for a rule.**

**The wrap-lint fix earned its keep on the first run after landing.** The 7th probe's executor found 10
lines at 101–103 columns **in its own deliverable** using the direct `awk` form; the `git diff` form it
replaced reported clean.

**Closed 2026-08-07 — the deferred queue is empty, and emptying it is what found two missing
detectors.** Three rows recorded one settings write refused above the permissions layer. Attempting the
closure asked the obvious question — *what reports this condition if the row goes away?* — and the
answer for two of the three was **nothing**:

| Row | Detector |
|---|---|
| eight scoped `Bash(...)` grants absent | **did not exist.** `audit-setup.md` Step 0.8 computes the required set and writes it; nothing ever checked the write landed, so a refusal was invisible across three consecutive audits. Built: `verify` § Install and scope, *ABSENT grants a live handbook requires* — derived from the handbooks, printed as the scoped forms |
| `advisorModel` absent from every scope | **did not exist.** Built, same pass |
| three shipped hooks registered nowhere | already covered — `verify` § Hook wiring, `ORPHANED`, four counts including zeroes with the fix named |

**`deferred.md` gained the third closure path with the guard that stops it being an escape hatch.** A
row is a *remembered* fact; a `verify` row is a *computed* one, printed every run with its remedy,
unable to go stale — the same preference `invariants.md` states everywhere else. The guard is five
clauses, and clause 4 is the whole of it: **if the detector does not exist, building it IS the
discharge.** Clause 5 keeps the closure honest — closing a row changes where the fact lives, never
whether it holds, and two of these three conditions are still true in the tree.

**Not done, and deliberately: the settings write itself.** Refused twice through two different tools —
a JSON-aware `python3` merge and a direct `Edit`. An applier ships at
`.claude/workforce/work/audit-20260807T002052Z/apply-settings-remedy.py` (merges, idempotent, validates
before writing, reads back, records ownership) and is dry-run verified at 12 additions. **It was not
run by an agent**: a third attempt of the same shape, differing only in the filename the classifier
reads, is the retry loop `audit-setup.md` forbids, and the boundary governs which hooks fire
automatically and what may run unprompted.

**Also fixed, found by running the unwired hooks manually rather than reasoning about them:** the
sidecar did not stamp the two DEF records written that session, each carrying a cold executor's question
inside an `origin: user | immutable: true` span. **The least-protected sacred blocks in the tree were
the ones added an hour earlier.** Regenerated with `wf-conform`'s own `BLOCK_RX` and `normalize`:
12 → 15 blocks, `wf-conform` exit 0.

`bin/check` 851 · `bin/prove` **213 of 213 proven by breaking, zero VACUOUS** ·
`script-conformance` 96/0 · `conformance` 17 fixtures / 85 assertions · `idempotence` 8/8 ·
`doctrine-author` released on an 8th-probe PASS · personnel index 18 records · deferred queue 0 open.


**Closed 2026-08-06 — `/workforce dev audit` was run against this repository, and running it found
what reading it never had.** Org at `.claude/workforce/org-chart.md`; five DEF records under
`.claude/workforce/personnel/`; `CLAUDE.md` evacuated and deleted.

**The audit staffed the project**: 2 departments, 2 Leads, 3 ICs. The headcount skeptic cut a proposed
9 to 5 and all four cuts were taken. The sharpest: splitting the author of a rule from the author of
its enforcement — or a script from its fixture — **encodes this project's named failure mode into the
org chart**, so `doctrine-author` and `script-author` each own both halves. A third department died on
a measurement: `bin/prove` shells out to `./bin/check` and refuses to start unless it is green, so an
`enforcement` department had no independent way of being wrong.

**Six defects in the shipped distribution, none found by a static check.**

| | |
|---|---|
| **a fifth and sixth CLAUDE.md producer** | `templates.md` said `no CLAUDE.md at all → create one` in a table cell; `charter.md` said "Refresh". The four earlier fixes grepped for a *phrasing* and both survived it. **`bin/check` positively required one of them.** Replaced with a check keyed on the ACT, validated against all six known producers — and the first draft scored 5 of 6, missing exactly the one that had already outlived three greps |
| **a user directive living only in the file being deleted** | *"A DETECTOR SHIPS WITH ITS FIX."* — dated, attributed, and nowhere in the shipped tree; `passes.md` carried a paraphrase. No gate would have caught it: every gate counts `origin: user \| immutable: true` spans and this was never wrapped in one |
| **`wf-claude-md` cited line numbers that resolve to the wrong text** | `REGION_RX.sub("")` deleted the generated region and collapsed every line after it. CLAUDE.md held 168 lines; the ledger enumerated 149, so **all 78 citations were short by the region's height** |
| **`wf-claude-md` excluded hooks and scripts from relocation proof** | its own comment promised to include them; the filter selected by extension and **all 13 shipped scripts are extensionless**. Four lines relocated into `wf-standing-request` stayed UNPLACED |
| **evacuation had no reconciliation step** | 18 lines relocated verbatim into `runtime-lead` took the ledger 32 → 50 with every gate green, and produced three duplications and two contradictions inside one handbook. `claude-md.md` § Reconcile the receiving component now closes it |
| **enforcement outlived its subject** | four `bin/check` assertions and four `bin/prove` cases keyed on `CLAUDE.md` failed, then crashed `prove`, **because the evacuation succeeded**. Each was re-pointed at the component that inherited its property rather than deleted |

**The evacuation.** 83 directive lines, all 83 relocated and proven per line before the file was
removed; 9,792 bytes stored in `.settings-owned.json` § `files_removed`. **The first relocation was
truncated** — 33 fragments against 47 lines, because the ledger reports UNPLACED lines individually and
a hard-wrapped sentence spans two or three of them, some already matched elsewhere. Three rules lost
their closing line mid-sentence. Recovered complete from the stored file. *Directive one is retention,
and half a sentence is not retained.*

**Every one of the five DEFs was raised by an agent doing real work** — four by cold readers, one by an
authoring agent reporting that the brief it had been given contradicted the shipped template. The
authoring brief was the defect twice. **Nothing asserts that a dispatch brief agrees with the template
it briefs against**, and that is the largest gap this run leaves open.

**`doctrine-author` took twelve cold reads to release, and every one found something real.** Not
churn — a convergence. The first three failed on executability (an unobtainable proof step, a sync
deadlock, an unanswerable run-id). The next five failed on **claims the file falsified about itself**:
four successive exclusivity claims — *"the single statement of each rule"*, *"a step may not restate a
rule"*, *"stated on its own `Check:` line, nowhere else"* — each retracted after a reader quoted the
step that broke it two lines later. **The lesson is in the shape, not the count: a handbook whose steps
must be followable cannot also promise that no idea appears twice. What it can promise is which text
governs**, which is what it now says.

The last four found things no static check could: `## Exit criteria` demanding artifacts that only one
of three classification arms produces, so procedural and advisory rules could not complete by any
route; a start-fence missing from the block whose end-fence was present, putting handbook prose inside
a span labelled "the user's own words"; and a probe task that filed handbook doctrine in
`scopes.md`, which documents *install* scopes.

**A vacuous blocking check inside `bin/check` itself.** `_HDR_RX` required `<!-- Enforcement:` while
`bin/coverage --stamp` had grown a parenthesized clause: **0 of 72 references matched**, so
`_hdr_stale` was always empty and the check passed having examined nothing. **`bin/prove` cannot catch
this class** — deleting a payload from a check that already matches nothing changes no outcome — and it
was found by a cold reader whose own edit made a header stale with `bin/check` green. Repaired to
tolerate both forms: 0 → 71 files examined, negative-tested, and it names the file.

**`bin/coverage` shipped mode 644** — the one script in `bin/` that could not be run — which is why 20
of 71 generated coverage headers had drifted with nothing noticing.

**Caught before committing, not after:** the fence assertion read `git show HEAD:CLAUDE.md`, and this
commit deletes that file — so it would have failed on its own landing. It now resolves the last
revision that still had the file.

`bin/check` 810 · `bin/prove` **168 of 168 proven by breaking, zero VACUOUS** · `wf-conform` exit 0 ·
`script-conformance` 86/0 · `conformance` 17 fixtures / 85 assertions · `idempotence` 8/8 ·
personnel index 7 records.


**Closed 2026-08-06 — the removal set had two consumers and no producer, so the only
destructive command could never reach its target.** Fixtures `conform-removal-unstaged`,
`conform-removal-staged`; `INV-STAGED` (invariants row 19); assertions *"T-order: the sweep mark has a
defined representation, and it is T7c"*, *"T-order: a succession removal is staged into the journal at
T7s"*, *"conversion-taxonomy sends every decided removal to the journal"*, *"audit runs the staging
step, and before verify"*, and four on `wf-conform` — all eight proven by breaking. Run record at
the `plan/` mock-audit record of 2026-08-06.

Origin: a user reported that repeated `audit` runs on a business-site project never removed the skills flagged
for removal, and quoted the run's own `INV-SUCCESSION  sweep NOT executed — removal set is empty`.
**The run was right about the journal and the journal was right about itself. Nothing wrote to it.**

**Two producer gaps, both reaching the same symptom from different sides.**

| | |
|---|---|
| **the mark moved and its definition did not** | `hire.md` said *"The mark IS the COMMITTED **T7** journal row"* and five files read it. `T7c` was inserted 2026-08-04, took the mark, made it conditional — and **defined no row for itself**. Measured: **32 `T7` rows, 32 `.orig` files, ZERO `T7c` rows.** Read literally the removal set was all 32 reduced-and-surviving skills; read as the run read it, empty. **A gate in front of the only destructive command with two readings that differ by the whole library**, and neither was reachable by argument because the row did not exist to be counted either way |
| **a succession removal never entered the journal at all** | a superseded generator is *"removed entirely — not retained, not converted, not stubbed"*, so it never runs the T-order. `sweep.md` derives the removal set *"from the journal, never from `dispositions.md` prose"* — correct, and pointed at a table nothing filled in. `conversion-taxonomy.md` owned the decision and **contained the string `journal` zero times.** `sweep.md`'s own reporting exemplar has shown `+ skill-builder  removed (SUPERSEDED-GENERATOR)` as its worked example the whole time |

**The fix is one producer and one reader.** `T7c` is the mark, its own row, action `mark`, and the
removal set is exactly those rows. `T7s` stages a removal target the way `T7` stages a conversion —
`SKILL.md.orig` under the same name and hash contract so one checker reads both populations, plus
`tree/`, because **the target is unlinked entire and `SKILL.md.orig` is an undo for 1 file out of 73**
on the real one. `audit.md` § Step 6-S runs it, unasked, in the same run.

**The step's POSITION is the part a re-read would not have caught.** `wf-conform` failing an unstaged
removal makes `INV-VERIFY` red, and `INV-VERIFY` gates the sweep — so Step 6-S placed after `verify`,
which is where the other execution steps live, is a deadlock in which the gate blocks the step that
clears it. It sits immediately after conversions, and the assertion checks the **order** of two tokens
in the Order line. That assertion came back `VACUOUS` on its first `bin/prove` pass — `"Step 6-S" in
aud` stayed true off the section heading after the Order-line phrase was deleted — and was rewritten
before it counted. *The one thing in this patch that was tested by something other than its author was
the test.*

**Refusal survives as refusal.** A target whose T2 extraction comes up short is marked ✗ and the batch
continues (containment rule 7), and the checker reads that ✗ as a decision rather than a gap.
Without it, the run that correctly refused a removal would be failed for refusing it on every later
`verify`, with no edit that could ever clear it.

Measured on a business-site project: **384 checks · 1 failed · exit 1**, naming `skill-builder` and the step it
is missing — **precision 1 of 1** against 47 skills and six disposition categories; `route`, which the
closing report named as a second target, is filed under *"findings, never removals"* and is correctly
not selected. After Step 6-S: **387 checks · 0 failed · exit 0**, `1 dispositioned · 1 staged ·
1 marked`. The sweep's blocker is gone and the target is now reachable by it.

**Settled the same day, and the instrument was right.** T2's completeness on that target was left
open because a grep read **37** immutable-span openers inside `skill-builder` and the extraction
records covered 12 files. Re-measured with the census's own line-anchored grammar: **6 sacred spans,
all 6 extracted, `file:line` for `file:line`.** T2 passes and Step 6-S will stage the target. The 31
extra were indented examples and markers quoted mid-line — over half of them inside
`references/templates.md`, *the file that documents the marker format*. Mention is not use. The two
markers in `protect-directives.sh` are a comment and a regex literal, so the census's markdown scope
undercounts nothing.

**But the reason it could not be settled by reading was a real gap, and that is what got fixed.** The
gate was specified and **not computable**: `INV-DIRECTIVES` counts `N of N` **tree-wide**, T2 for a
removal target asks a **directory-scoped** question, and `wf-census` published only the aggregate — the
per-file records existed and were dropped at the JSON boundary. So the only available answer was a hand
grep, **and a gate answered by a hand count is one whose verdict changes with who runs it.** `wf-census`
now emits `immutable_blocks.by_file` with line numbers; `wf-conform` joins them against
`.claude/workforce/directives/` on `file:line` and names the missing span rather than a difference
between two totals. Fixtures `conform-removal-unextracted` (staged, marked, undo on disk, one span
unextracted → must fail, naming `SKILL.md:8`) and `conform-removal-staged` (the same tree with the
extraction record → must pass). Three more assertions, all proven by breaking.

**Adding a reader raised a floor two other checks were resting on, and both went VACUOUS.** The grammar
guards assert `_grammar_readers >= 8` and `_indent_seen >= 7` so they cannot pass on a shrunken corpus;
`wf-conform`'s new line-anchored reader took the observed counts to 9 and 8, so `bin/prove` deleting a
pattern left the set one *above* the floor and both checks passed while measuring nothing. Floors
raised to the observed counts. **A tripwire that does not track the population it guards is a number
that used to be a check** — and nothing but proof-by-breaking would have surfaced it, since both were
green in `bin/check` throughout.

**Closed 2026-08-05 — `wf-conform` reported the remedy it recommends as the violation, and a
chosen budget was gating a deletion.** Fixtures `conform-routed-escalation`, `conform-invokes-spawner`,
`conform-over-ceiling`; assertions *"wf-conform tells an escalated skill from an invoked one"*, *"the
routed set is harvested per step, from the raw text"*, *"the handbook line ceiling is advisory, not a
refusal"*, all three proven by breaking.

Origin: a user asked why, on a business-site project, `CLAUDE.md` was deleted while `skill-builder` — the
superseded generator the same audit dispositioned **SUPERSEDED GENERATOR / removed entirely** — was
still on disk. **The two deletions are not one mechanism, and only one of them ran.** The evacuation is
a pass inside `audit`, gated per line on proof of relocation: 71 of 71 proved, so it applied. Removing
`skill-builder` is the succession **sweep**, gated org-wide on `INV-VERIFY`, which is `wf-conform`
exiting 0. It exited 1, so the sweep deferred — for the third consecutive run.

**All 36 failures holding it red were wrong as blockers, and they were wrong in two distinct ways.**

| | |
|---|---|
| **22 — the checker could not recognize its own recommended remedy** | The spawning-skill check names re-homing to a delegating tier as its FIRST remedy. `DEF-2026-08-05-mechanism-partition-ic-tier` applied exactly that: ten IC handbooks re-homed, every skill preserved byte-for-byte. The check then reported all ten as ceiling breaches. `PROHIBITION_RX` drops guardrail lines, and the script's own comment says **"MENTION IS NOT USE"** — it handled the `## Scope` disclaimer and the explicit prohibition. **Routing is the third case**: `ESCALATE: business-lead run /quo lookup` names a skill in order to send it *away*, and carries no prohibition keyword because it is an instruction rather than a ban |
| **14 — a row declaring itself "never a refusal" set a non-zero exit** | `delegation-budget.md` § The handbook length ceiling has always read *"over the ceiling is a structural finding proposing a split, never a refusal. A number nobody measured may not block anyone's work."* It was wired to the blocking channel anyway — **two functions above `res.advise()`, which exists for precisely this and is used by the sibling branch twenty lines below it.** `INV-VERIFY` reads the exit code, so a DOCUMENTED fact became a blocking check by wiring rather than by decision. This is the `platform.md` rule the project states everywhere and enforced nowhere in this file |

**Two orderings inside the fix had to be got right, and neither is the one the defect record proposed.**
`DEF-2026-08-05-conform-escalation-false-positive` proposed a line-local filter on escalation markers.
Measured, that clears 29 of 36 and leaves 7 — because **the strongest routing evidence a handbook
writes is itself a prohibition** (*"You never invoke `/focus` or `/edit` yourself: both spawn, and you
cannot"*), so filtering prohibitions first deletes the sentence that proves the re-homing; and because
**the marker and the skill name sit a line or two apart inside one numbered step** (`content-promoter`
names five skills two lines above an `ESCALATE:` carrying only a `<skill>` placeholder). Collecting
from the raw text, per numbered step, clears all 36. The numbered step is the unit of instruction, so
it is the unit of scope.

**The exemption narrows the check; it does not disable it, and that is asserted rather than claimed.**
This check has earned 30 true positives — it is what measured the mechanism/judgment partition failure
at the IC tier, wider than the cold read that opened it. `conform-invokes-spawner` is a tier-3 handbook
that plainly invokes a spawning skill with no escalation vocabulary anywhere; it MUST still fail, and
it is registered so it must keep failing. `conform-routed-escalation` is the same handbook with the
step re-homed, built deliberately in the hard shape measured on the real tree.

Result on a business-site project: **36 failures → 0, exit 1 → 0.** `INV-VERIFY` passes and the sweep's stated
blocker is gone. Discharges that project's deferred row 3, which correctly named this repository as its
home. **Not run:** the sweep itself is user-invoked and never auto-fired.

**New finding, not fixed, and it gates nothing.** `bin/baseline` reports `operating-principles` as
`1 openers / 0 closers — orphan opener`, a sweep hazard. **`wf-census` — the reader `INV-MARKERS`
actually gates on — reports `0 unpaired`, and hand-verification says wf-census is right**: the file
nests an `origin: user | immutable: true` block inside an `origin: workforce | modifiable: true` one,
and `<!-- /origin -->` closes both families with textually identical bytes, so a family-keyed counter
cannot attribute the closers. Two readers of one grammar disagreeing is the class this repo already
holds an assertion against for `wf-conform`/`wf-checkrun`; `bin/baseline` is a maintainer tool and was
never brought under it. Recorded rather than fixed because narrowing a counter changes a number on
every tree already measured.

**Closed 2026-08-05 — the optimization pass catalog, and the class that refused to
generalize.** Records in the `plan/transactions/` entry of 2026-08-05 (a client time entry),
`plan/marker-grammar-2026-08-05.md`, `plan/dead-script-2026-08-05.md`, and
the `plan/` mock-audit record of 2026-08-05.

Origin: a user submitted a real `/org` transaction that worked and cost 3 agent runs, ~14 minutes and
a user round trip to log 70 minutes of time. **Every blocker in it was false** — the org file already
carried both IDs the second agent was spawned to resolve, and `is_billable` was documented in four
files. Cause: one self-contradicting paragraph at `business-books.md:49`. The ask that followed was for
a *system* rather than seven instance fixes.

| | |
|---|---|
| **the founding class does not generalize, and that is the finding** | "an agent that is really a script" was the obvious first pass. Three `id-lookup` agents on one tree are **byte-identical on every mechanically keyable field** — `allowed-tools: Read, Grep`, `context: none` — and semantically different; `zoho`'s encodes a **user directive** (*"FORBIDDEN … Per user directive"*). `DEF-2026-08-05-mechanism-partition-ic-tier` had already measured the class at **5 true of 22**, and the written cure would have destroyed capability in the other 17. **Detection generalizes; remediation does not.** The catalog's default verdict is `REPORT` because of this number, not out of caution |
| **`PASS-MARKER-GRAMMAR` — three of eight readers could not see a sacred block** | five accepted `immutable: true` in any field position; three required it last. The three were the ones deciding whether a user directive gets a **checksum**, is **asserted intact**, and is **protected from a cut** — and one of the blocks they could not see is `fixtures/scripts/census-sacred-orders`, a registered fixture whose whole purpose is asserting field order does not matter |
| **the assertion written to prevent exactly this compared spelling** | `"remainder: the marker grammar is bin/check's, not a second one"` matched wf-remainder's regex **source text** against a literal copy of bin/check's — 2 of 8 readers, and a *faithful copy of a wrong pattern satisfied it exactly*. wf-remainder's comment said *"COPIED FROM bin/check … One grammar"* and was **true**: the copy was faithful and the source was the outlier. Replaced by an `ast` walk that compiles every reader's pattern and runs it against a corpus — it tests what patterns **accept**, covers all eight, and picks up any reader added later with no registration step |
| **`PASS-DEAD-SCRIPT` — a blocking gate that never stats a file** | `manifest()` compares `script:` tokens string to string, so a `SKILL.md` naming a deleted script yields the same token on **both sides** of the T7b diff and the reduction gate passes clean. Two filters, both forced by hand-verification: a bare filename is a **mention** (184 tokens → 79), and `MISROUTED` (basename resolves elsewhere — real) is never merged with `UNRESOLVED` (may name a file in another repository — on the real tree, `src/stealth.ts` belongs to the `playwright-mcp` server) |
| **the admission rule is enforced, not stated** | *no pass enters the catalog without a `defect` citation that resolves.* `bin/check` parses the table and fails on a citation that does not resolve or a token with no detector — **proven by breaking the citation rather than the row**, because a row that still reads like a pass while its evidence points nowhere is the shape a reader skims past |

**The intake is the point, and it is new.** `plan/transactions/` — paste a transcript, unedited, and
say *"review this transaction"*. A real transaction is the cheapest source of a defect class this
project has and the only one that reports on the system **as a user meets it**; `bin/check` asserts
text and `bin/baseline` measures a tree, and neither exercises a procedure. It is load-bearing rather
than decorative because the admission rule requires a citation and a transaction record is one.

**What the mock audit found, including against the patch.** `PASS-MARKER-GRAMMAR` fires on **zero**
real blocks — 116 before, 116 after, and `.immutable.sha` byte-identical. The hole is entirely latent.
Stated plainly because the pass is justified by a fixture and a cross-repo scan, **not by this tree**.

And the scope decision was validated by measurement rather than argument: the first draft of the fix
widened on **indentation** as well as field order. Measured, that would have added exactly two blocks —
both the same template placeholder line containing a literal `YYYY-MM-DD` — so T7b would have begun
refusing cuts to protect a date format string. **New finding in the other direction: `wf-census`
reports 118 sacred blocks on that tree and two of them are not sacred blocks.** The tolerant readers
over-count. Not fixed here: narrowing changes a count on every project already audited, which is a
ruling and not a widening.

*Four external traditions were checked and converge — [qntm's ratchet](https://qntm.org/ratchet) and
its productions, OpenRewrite's **"do no harm"** recipe conventions, the compiler split of **legality
from profitability**, and fitness-function-driven development. The ratchet literature's own warning is
the one this catalog most needs: a ratchet freezes debt without draining it, and rule catalogs only ever
grow because nobody wants to propose fewer rules. `ablate` applies to `passes.md` too, and the file says
so.*

**The indentation ruling, taken the same day.** Left open for one round, then answered by reading the
instances: both are a **four-space indented markdown code block** showing the format, with a literal
`YYYY-MM-DD`. In markdown an indented line *is* a code block. **And `bin/baseline` had already made
this ruling and measured it** — 68 naive against 37 anchored, 46% inflation, *"the mentions are
REPORTED rather than dropped; a number that shrank without explanation is its own defect"* — and the
other four readers never got it. Counters and guards narrowed to column 0; **the one MASK
(`wf-claude-md`) stayed tolerant and is exempt by name in `bin/check`**, because the asymmetry runs the
other way: over-masking costs a surviving duplicate, under-masking deletes a line inside a user
directive. a business-site project: `118 sacred blocks` → `116 sacred blocks · 2 indented mention(s) not
counted`. **Proving it found that the check had no floor** — the first payload broke the file's syntax,
`_marker_patterns` swallows `SyntaxError`, and the check reported clean on an empty set. It now
requires 7 line-anchored readers and names the number when it does not get them.

**The carve-out that caused the transaction is amended** —
a business-site project's `.claude/workforce/personnel/DEF-2026-08-05-timesheet-carveout.md`. `business-books.md`
step 5 read *"`/timesheet` is not yours to invoke"* unconditionally and then, **in the same numbered
step**, applied the correct DATA/JUDGMENT test to `/zoho` and `/ynab`. The class fix already existed —
`DEF-2026-08-04-skill-spawn-class`, opened by three cold readers, **one of them `business-books` asking
about this exact skill** — and the handbook hard-coded an exception to it. The dominant failure, re-run:
the class fix was written and one caller kept a local override that made it untrue. Both halves amended
(`business-lead.md` carried the matching re-homing, and one side alone would leave the two handbooks
disagreeing about an edge, which the Chain-of-Command Gate treats as a STOP). Both are now UNRELEASED
pending re-probe, and both `contract-stamp` values are stale by design.

**The ratchet exists** — `wf-ratchet`, keyed on findings and never on a count, with four verdicts and
two paired fixtures. `ratchet-regression` and `ratchet-inherited` are the **same tree and the same
finding**, differing only in `captured-passes`: one exits 1, the other exits 0. That pair is the
discrimination two integers cannot make, made re-runnable. `INHERITED` is the clause that lets the
catalog grow — without it every new pass reads as a decline and never adding one is the cheapest way to
stay green. `NO BASELINE` prints distinctly, because *"nothing got worse"* and *"nothing was compared"*
are different results. **Its check was VACUOUS on the first `bin/prove` run**: it asserted the word
`INHERITED`, which survives in the docstring, so deleting the logic left it green. It now asserts the
discriminating expression instead — the second time in this change that proof-by-breaking caught a
check testing vocabulary rather than behaviour.

**Closed 2026-08-05 (same day) — a detector ships with its fix, and the reservations that prevented
it.** Record in `plan/dead-hook-apply-2026-08-05.md`. Two user directives, both captured verbatim.

The catalog had shipped **six `AUTO` preconditions written and none implemented** — detection wired
into `audit`, every finding handed back, and a closing report naming *"no pass has ever auto-applied"*
as a status rather than a defect. That is this project's dominant failure **one level up**: there,
doctrine with no enforcement; here, enforcement with no remedy. Both feel complete and neither is. The
user's correction: *"You always have to produce the autoapply mechanism. Otherwise, we'd be dealing
with going around and around, wasting tokens and time and confusing people who are applying workforce
to their projects."*

| | |
|---|---|
| **`wf-apply` — the mechanism** | display by default, `--execute` is the consent, reversal written **before** the edit. Six preconditions checked as **fields on the pass** rather than described, so a reader can audit the claim. Wired into `audit.md` Step 1b |
| **`PASS-DEAD-HOOK`, the first AUTO pass** | removes a registration whose command resolves to nothing. Precision **1.00 as a property of the detector**, not a sample: `wf-census` already separates `DEAD` from `UNDECIDABLE`, and a bare `jq` on `PATH` is left alone. Measured on a copy of the real tree: 63 hooks → 60, JSON valid, sidecar records the whole prior entry, second run applies 0. **These are the three `code-evaluator` registrations the user reported in the first message of the session** |
| **`PASS-STALE-CANARY`** | found by the sweep the user then asked for — *"make sure that there aren't other situations existing right now that are discovered and not applied."* an apps project carried **4 live collisions** that were workforce's OWN throwaway canaries, self-declared *"safe to delete once platform-local.md records a measurement"*, blocking the census, with nothing anywhere to remove them: `sweep` covers a user's skills and `bin/check`'s fixture-lifecycle rule is repo-side only. 4 → 0 |
| **`REPORT` became a measured verdict** | declining to auto-apply is often correct, but only with a number and the tree it came from. `PASS-DEAD-SCRIPT` records `0.50 — 1 true of 2; the false one names a real file inside the playwright-mcp SERVER`. `bin/check` fails on a `REPORT` row with no measurement |

**Then the second directive removed the reservations themselves** — *"If there are any directives that
would get in the way of any sort of manipulation of claude's claude.md, skills, hooks, scripts, from
being created, edited or deleted, those directives need removed. We have a backup system as part of
audit. There should be no percieved reservations from making those changes during audit, period!"*

Stated on being shown a pass that had to **argue its own legality** — `PASS-DEAD-HOOK` was written to
justify deleting a line pointing at a file that does not exist, by proving the edit behaviour-neutral,
because `audit.md` said *"Report, never rewire"* and `hooks.md` said *"report; do not repair. It is the
user's."* **The backup is the authorization**, and it was already a precondition of the Atomic-or-Absent
gate. Those two passages are amended, the `workforce-owned` precondition is gone, and `verify.md` now
names a remedy that exists. Two things survive and are not reservations: a sacred block is never
reworded (the file around it may be freely edited or deleted once extracted), and every write reports
what it did.

*Three checks in this change were **VACUOUS on their first `bin/prove` run** — they asserted a word that
survived in a docstring while the mechanism was deleted. Each now asserts the discriminating expression.
That is the second-order version of the same failure: a check that tests vocabulary rather than
behaviour is doctrine wearing enforcement.*

**Closed 2026-08-06 (latest) — the only destructive command asked for consent three times, and the
tool that measures enforcement was undercounting itself by half.** User directive: *"the sweep should
happen automatically without confirmation."*

**`sweep` is now consent-on-invocation, like `audit`.** It carried *two* display modes and one execute
path: display-by-default printed a plan, `--review` printed the same plan while calling itself *"the
only preview of a deletion this project offers"*, and the deletion then needed `--execute` on top of
both. The chain a user actually walked was **`audit` defers → `/workforce sweep` prints →
`/workforce sweep --execute` acts** — three gestures for one act a prior `audit` had already decided,
gated and staged.

The distinction that makes this safe rather than convenient is now written down in both files: **display
mode is for commands that DECIDE as they run** — `hire` authors, `ablate` chooses, `discharge`
classifies — and a preview shows the user a judgment they have not seen. **`sweep` decides nothing.**
Its removal set is every COMMITTED `T7c` row a prior run wrote, and step 4 re-asserts every precondition
against the tree as it stands now. **No gate was relaxed to pay for the missing flag**, and the text
says so in the terms a future edit would have to break: *"A deletion this command performs is authorized
by those gates passing, and by nothing else"* and *"the honest fix is a gate this command is missing,
never the flag back"*. `--execute` survives as a **reported** no-op — a flag that looks like it did
something is how a user learns a mode that does not exist. Consent-on-invocation is also distinguished
from auto-firing in three places, because "no confirmation" is one edit away from "something else may
start it": nothing but a human typing the command begins a sweep.

**Then the enforcement measurement turned out to be measuring half the tree.** `bin/coverage`'s
`VAR_TO_FILE` — the map from a `bin/check` variable to the file it reads — was hand-written, and
`bin/check` carried `_VARMAP`, a second hand-written copy, with a drift check comparing the two *to each
other*. **43 entries against 90 real `read()` bindings.** `sweep.md`, `SKILL.md`, every `wf-*` script,
both installers and 42 more were invisible to it, so each stamped itself `0 assertion(s) in bin/check
name this file` while assertions named it. Measured: **304 attributed assertions → 367; 38 zero-assertion
files → 31.** Both maps now DERIVE from `bin/check`'s own `x = read("path")` assignments — the constant
is stated once, in the assignments, and the drift the old check watched for cannot be expressed. The
derivation refuses ambiguity rather than resolving it: a variable bound to two different files exits
with the conflict named. *The hand-written 43 contained zero entries the derivation does not produce and
zero that disagree with it — it was pure duplication of a fact stated a file away.*

**The guard against exactly this had been vacuous for an unknown number of runs.** `bin/check` already
asserted *"every shipped-file variable used in an assertion is attributed"*, and its comment correctly
described the failure it prevents. It walked `_tree` — **and the marker-anchor lint 100 lines above it
rebinds `_tree` to each shipped hook script's AST.** By the time the guard ran, `_tree` held the last
hook script, a file with zero `check()` calls, so the set of names it collected was **empty**: every
membership test was against nothing and 23 unattributed shipped files passed. MEASURED: 0 names
collected against 90 bindings.

This is the second vacuous blocking check found inside `bin/check` in two days, reached a different
way — `_HDR_RX` was a pattern matching nothing; this was **a name overwritten between the parse and the
read**. The fix is a dedicated `_chk_tree`; the *guard* is a static scan over this file's own AST for
any name bound to a parse of `bin/check` and also bound to some other parse, wherever the two sit — the
original had 140 lines between them. **It had to be static**, because the runtime symptom of this bug is
a green run, which is why nothing that only fails loudly would ever have caught it. Its `bin/prove` case
reproduces the original bug rather than deleting the fix: append a rebinding, and the guard fires.

Six new assertions, **all six proven by breaking**, and `bin/prove` is 188 of 188 with zero VACUOUS.
`bin/check` 836 · `conformance` 17 fixtures / 85 assertions · `script-conformance` 95/0 ·
`idempotence` 8/8 · `baseline` unchanged (the one unpaired-marker hazard is pre-existing, in
`operating-principles`).

**Closed 2026-08-05 (latest) — the three places that still CREATED the file it deletes.** The
evacuation directive landed with `wf-apply` deleting `CLAUDE.md`, and **three producers were still
writing one**, which nothing noticed because each read sensibly on its own:

| | |
|---|---|
| both **installers** | refused a project install without a `CLAUDE.md`, and `install` carried 80 lines of bootstrap that launched Claude Code to interview the user and write one. The precondition was worth keeping — refusing to scatter an install into a non-project directory is real — but the PROXY was wrong. Now both **bootstrap `.claude/settings.local.json` with `{}`** when neither settings file exists. **Create-or-merge, never refuse**, which is how claude-enforcer has always done it; refusing on an absent `.claude/` would be the same mistake with a different filename |
| `wf-claude-md` **--execute** | CREATED a `CLAUDE.md` containing the generated region when absent. Under the new directive that has one audit writing the file it then evacuates, and **putting it back on every later run of an already-evacuated project** |
| `audit.md` **Step 1a** | *"Write `CLAUDE.md` if absent — the project needs one regardless."* The charter holds those answers; nothing downstream needs the file |

**The load-bearing case was the standing cold-reader request**, and it is the one piece of `CLAUDE.md`
content that genuinely needed always-on presence. § Off-the-Street Release Gate rule 3b depends on it:
without the asking, spawning goes `UNAVAILABLE`, every handbook registers unprobed, and **nothing says
so**, because `UNAVAILABLE` is neither pass nor fail. Deleting `CLAUDE.md` would have removed it
silently.

It moved to **`wf-standing-request`, a `UserPromptSubmit` hook** — and it is strictly better there.
`CLAUDE.md` is injected once at the head of a conversation, so the request was faintest exactly when a
long audit was doing its spawning; the hook re-injects every turn. **The directive's own reasoning is
the argument for the file.** The text is stated once and `wf-claude-md` imports it; two canonical
askings would drift, and the drift would be invisible until a run degraded for no visible reason.

*Two assertions and one fixture encoded the superseded behaviour and were **inverted rather than
deleted** — `wf-claude-md creates CLAUDE.md when absent`, `the cold-reader remedy has a producer in the
region generator`, and `claudemd-absent`. The old behaviour is exactly what a future edit drifts back
into, because its own justifying comment reads well and the directive superseding it lives in another
file.* One check was **VACUOUS on its first prove run** for the fourth time this session: it asserted
`ABSENT IS THE GOAL STATE`, which `--evacuate` also says about an already-emptied tree, so the creating
code could be restored with the check still green. It now asserts the full banner.

*And `__pycache__` leaked into `workforce/bin/` a second time — same cause as `wf-apply`, importing a
sibling to avoid restating a constant. Fixed at the cause in both.*

**Closed 2026-08-05 — CLAUDE.md is evacuated, then deleted.** Record in
`plan/claude-md-evacuation-2026-08-05.md`. A third user directive the same day, and it **supersedes the
2026-08-03 one rather than restating it**: that said "very sparce or next to nothing" and produced the
generated region; this says **zero**.

**The rationale is ATTENTION, not bytes**, which is a different argument from the one the byte budget
makes. `CLAUDE.md` is injected once at the head of a conversation, so as context grows it competes with
everything newer — *"CLAUDE.md is only effective for the first part of the conversation."* A component
does not decay that way: a handbook arrives with the spawn, a skill with the invocation, a hook on the
call it guards. **Stated as a rationale and never as a blocking check**, because fact 6 is `DOCUMENTED`
and `platform.md` already records that "the injection cost is not measured" — there is no measured fact
about attention decay either, and `platform.md` § MEASURED vs DOCUMENTED bars one from gating.

| | |
|---|---|
| **the split that makes it safe** | WHICH destination a line belongs to is **JUDGMENT**, decided during the audit — Core Principle 8 forbids a decision tree, the same reasoning that kept the mechanism/judgment cut out of a script. WHETHER it arrived is **MECHANICAL**: `wf-claude-md --evacuate`, a per-line ledger, exit 1 while any line is `UNPLACED` |
| **it is T7b pointed at a different file** | the remainder test applied to `CLAUDE.md` — a transform with a verification, never a deletion with a rationale |
| **`PASS-CLAUDE-MD-EVACUATED`** | `AUTO`, deletes only on a proven-empty ledger, stores the whole file in `files_removed` first. **Both real trees REFUSE today** — 70 and 191 unplaced. That is the honest state of those projects, not a defect in the pass |
| **the straggler clause, honored literally** | `.claude/workforce/` is a destination, so a rule that fits no handbook, skill, script or hook lands in the org process |

*One accounting flaw, found by the fixture rather than by reading: the first ledger counted only the
`USER` bucket, so a two-rule fixture reported **one** directive line — the rule already living in a
handbook had been classified `DUPLICATED` and stopped being visible. But `DUPLICATED` means already
relocated; it is the success case, and omitting it made a completed evacuation look partial.*

`bin/prove` breaks the **refusal** rather than the feature: the ledger still computes and still prints
`UNPLACED`, it just stops exiting non-zero — so the gate would proceed to delete a file whose direction
reached nothing. **The regression direction is a silent loss**, which is the one this cannot absorb.

**The detection gaps were closed by measuring them, and the measurement is the finding.** All four were
run against both real trees on this machine, and **every one has an empty defect population**:

| gap | measured | disposition |
|---|---|---|
| `/command` naming a deleted skill | **0**, both trees | **blind spot closed in code** — `wf-conform`'s bare `continue` now reports, behind three filters (personal skill, harness built-in, path fragment). Every candidate on both trees was one of those three: `.../prose-evaluator/AGENT.md` and `<run-id>/business-correspondent/OUTPUT.md` both match the command grammar |
| `permissions.allow` naming an absent path | **0**, both trees | correctly absent |
| stranded `.settings-owned.json` entry | **0**, both trees | correctly absent |
| `## Mechanicals` row whose command is gone | **0** of 45 and **0** of 6 | correctly absent |
| dangling agent symlink | **0**, both trees | detected already; no remedy, and none owed |

**Absent, not deferred.** The admission rule is that no pass enters the catalog without a defect
citation that resolves, and a detector with no instance is the speculative guidance Core Principle 9c
prices at every spawn forever. **A measured zero is a closed item**; re-open any of them the day a
transaction produces one, which is what `plan/transactions/` is for.

*Each of these took two or three attempts to measure honestly. The first pass at `/command` reported
20 findings, all path fragments; the first at `## Mechanicals` reported 13, all agent names from the
roster table because the regex was not scoped to the section. **The instrument was wrong before the
tree was**, for the fourth and fifth time in this session.*

**Step 6b now consumes what Step 1b produces** — every surviving `REPORT` finding becomes a queue row
with its measured precision as the reason. Without it a finding printed at close and stopped, which is
`INV-CLOSE`'s exact shape arriving through a new door. **The ratchet counts `REPORT` findings only**,
and that is correct rather than thin: an `AUTO` pass fixes its findings instead of carrying them, so
there is nothing left for a baseline to hold.

The remaining **instance defects** from the originating transaction are in its own record.

**Closed 2026-08-05 — four defects from a real authoring run.** Record in
`plan/authoring-run-defects-2026-08-05.md`. Each was verified absent before being fixed; none had any
mechanical guard.

| | |
|---|---|
| **`tools: All tools`** | a DISPLAY string the harness generates when `tools:` is empty. Written literally it is a one-entry allowlist naming a tool that does not exist — **the agent can call nothing while its frontmatter reads maximally permissive.** Refused on every tier. `platform.md` fact 20. **Caught because an authoring agent declined the instruction and checked the harness** |
| **staging diverged after T5** | an author outlived its own registration and produced a second, never-probed, SHORTER draft of a live employee. T6 compares and passes; **nothing looked again after T6.** The unprobed draft is the one a later reader prefers — 149 lines against 171, under the ceiling. Verification that has been watched failing beats a line count |
| **the brief never said WHEN** | an agent found this run's own T5 registration, could not account for it, and **tried to `rm` it**; a permission classifier refused. Attribution is the DOCUMENT by omission. **One missing sentence produced two of these findings** |
| **22 failures discounted by a class that does not exist** | *"the documented false-positive class"* — grepped, zero hits in the distribution. The uncited-refusal shape moved onto the failure count. The remedy is `wf-conform.advise()`, where the knowledge is testable, not prose at report time |



**Closed 2026-08-05 (later) — the first `dev audit`, and everything it found.** Records in
`plan/dev-audit-2026-08-05.md`. Asked to run the audit against this repository, three blockers
surfaced, none of which any instrument here could have reported:

| | |
|---|---|
| **`dev` was declared and unimplemented** | it existed in `SKILL.md` and `intent-router.md` and NOWHERE else — `audit.md` mentioned neither `dev` nor self-exclusion, so the documented way to point this tool at its own repo had no defined behaviour. The signature defect, in the escape hatch of the command that exists to find it |
| **a collision is a disagreement, not a count of paths** | 4 "live collisions" were byte-identical copies of shipped canaries in two scopes. Split by CONTENT now; identical is an advisory DUPLICATE, differing still blocks, unreadable falls to the blocking side. **Third instance of a class `wf-census`'s own docstring already recorded twice** |
| **a test corpus is not project content** | both "sweep hazards" were fixtures BUILT TO BE MALFORMED, and half the files carrying sacred blocks were test data. `.censusignore` — declared never inferred, every exclusion counted, every dead pattern named |

**Three producer-side fixes followed**, each closing where the defect was made rather than where it
showed: both installers report the cross-scope duplicates they create; `REPO_URL` became overridable
so the installer is testable at all (**and it then ran end to end for the first time** — 92/92, with
the new NOTE firing); and `bin/check`'s drift remedy stopped naming the action that silently installs
older code.

**Step 2 onward is DECIDED, not deferred: claude-workforce is not staffed.** Leaving it as "a design
question" would have been the exact defect this session added enforcement against three commits
earlier. The evidence: the census finds **1 skill** (`workforce` itself, RETAIN); verification here is
already mechanical and comprehensive; fact 6 injects every registered handbook into every spawn **in
the repository that spawns most**, and this session spent four commits cutting that cost 88%. Core
Principle 7 — an agent is not the goal. Reversible by running Step 2 whenever work here stops being
verifiable mechanically; what is recorded is the reason, so the next run reaches a determinate answer
instead of re-opening it.


**Closed 2026-08-05 — four defects, and three of them were invisible to every instrument here.**
Records in `plan/prove-sigterm-restore-2026-08-04.md`, `plan/marker-integrity-and-succession-premise-2026-08-04.md`,
`plan/inert-permission-grants-2026-08-04.md`, `plan/closing-report-deferrals-2026-08-05.md`.

| | |
|---|---|
| **`bin/prove` could corrupt the tree** | it was the only script mutating the repo IN PLACE, 181 s sequential — longer than the 120 s Bash timeout, so it was habitually backgrounded, and SIGTERM does not run `finally`. Now breaks a **private copy per worker**: 60–88 s, parallel, and safety no longer depends on runtime. Found by the user noticing five orphaned waiter shells in an exit dialog |
| **`A == B` cannot see a marker** | `wf-remainder` had ZERO marker awareness. A cut is a SECTION-shaped span; a marker block is a DIFFERENT span, so a heading drop swallowed a sacred block whole. Ten of 32 real reductions broke marker integrity while passing the manifest check |
| **a declared succession retires nothing** | rule 7 stands down on *"a retired owner never runs again"* and nothing established it — `claude-enforcer` is live. The window between T7b and the sweep is now **reported**, not assumed shut |
| **a permission grant that grants nothing** | `Write(path)` is not matched by file permission checks; only `Edit(path)` is. **Doctrine could not fix it** — rules concatenate, so a correct grant never retracts a dead one. `wf-permissions` is the mechanism; `audit` Step 0.8 runs `--apply` unasked |
| **"Two things I did not do" is a deferral** | *the user's own correction.* A proposal narrated in the closing report was never a queue row, so `INV-CLOSE` never classified it and `INV-DEFERRED` never counted it — the run hands back work in prose while every invariant passes. **A proposal about the project's own org shape can never be QUEUED** |

**`bin/sync --personal` now exists**, because the maintainer loop had no way to refresh the shadowing
copy from local source: `install` fetches from GitHub (installing *stale* code during development, and
looking like success), and deleting the personal install removes `/workforce` from every other project.
The drift is a red baseline, and `bin/prove` refuses on one — so proof-by-breaking was blocked for the
**second** recorded time, from a different cause.

*The standing lesson, again: every instrument here was green at the start of all four.* Three were
found by the user — an exit dialog, a startup warning, and a report that read wrong to them.

## Superseded — open as of 2026-08-04

**Closed 2026-08-04 (latest) — the handbook verification gap. A check is not a check until it has been
seen to fail.** The entire mechanical coverage of `## Verification` — the section `verification.md`
opens by calling the highest-leverage one in any handbook — was `wf-conform`'s **"is not empty"**,
which the word *"yes"* satisfies. Nothing resolved the named check against disk and nothing ran it.
`verify.md` declared the question out of scope: *"whether a `## Verification` check is real or
decoration."*

**That sentence was half right, and the half it got wrong was already answered one file away.** "Is
this check real?" is judgment; **"has it ever been observed to fail?"** is binary. `verify.md` has
required a recorded negative-test result for every `mechanical` invariant since it was written —
*"a validator nobody ever saw reject anything — indistinguishable from `exit 0`"* — and the rule had
never reached the handbooks. **The doctrine existed, applied to the wrong population.**

`content-writer` is the worked example, and it passed everything: three commands of the form
`bash <hook> <draft>` against hooks that read their payload on **stdin** and ignore any path argument.
**All three resolved, all three ran, all three exited 0 — including on a file of pure em-dashes.**

| | |
|---|---|
| `wf-checkrun` | new. RESOLVED (every handbook, any shape) · `--run` RUNS · `--prove` **DISCRIMINATES** — the negative must exit non-zero |
| the declared form | `- Check:` / `- Negative:`, mirroring how `## Probe` declares a task and the shape of a correct result. Undeclared is **reported, never failed** — the grandfathering `wf-conform` learned from 9 false failures |
| `wf-conform` | gained "names at least one literal invocation" and an **advisory** channel that reports without setting the exit code |

**Four defects in the patch, none found by re-reading.** `0 resolved · 19 dead` where all 19 were on
disk (a both-ends `strip()` eating the leading dot of `.claude/`); three false-positive classes at
once (`/text-eval` is a slash command); the first draft **short-circuited before the founding defect**,
so it would have missed the one case it was written for; and `0 VACUOUS` beside `0 ran` reading as
clean when it means **nothing executed** — `INV-BATCH` one level down.

**And it exposed a live bug in `wf-conform` by reading the same bytes.** A handbook mentions
`` `## Verification` `` in prose above the real heading, so `body.split(...)` handed **every** reader
the tail of `## Procedure`. The old not-empty assertion **passed on the wrong segment**, which is why
it survived as long as the check existed. Fixed as a class — one line-anchored `section()` in both
scripts, covering `## Directives`, `## Procedure`, `## Invariants`. Resolved tokens on the real tree
went 13 → 15.

12 assertions, **each proven by breaking it**; 8 script fixtures; 5/5 writers idempotent. Record in
`plan/handbook-verification-gap-2026-08-04.md`.

**A fifth defect shipped, and the user found it by asking a question.** *"It won't run like that
live, right?"* — after the change was on `main`. The new § handed a reader **one code block with both
invocations**, so a host following it would have swept every governed handbook **executing shell
drawn from those handbooks**, under a command `SKILL.md` classifies read-only with no `--execute`.
The prose beneath already said *"the bare pass runs nothing — `--run` is the gesture"* and **it did
nothing: a caveat under a command block does not gate the command block.** The dominant failure mode
of this project, reproduced by the change that added a gate to `## Verification`. `verify` now
resolves only; falsification is `--agent <name> --run --prove`.

**What it says about the loop, and this is the part worth keeping.** `bin/check` (711), `bin/prove`
(90/90), `bin/script-conformance` (55), `bin/idempotence` (5/5) and a mock audit against a real tree
**all passed on a procedure that told a host to execute arbitrary handbook shell under a read-only
command.** Every instrument here measures the scripts and the text; **none reads a procedure the way
the model executing it will.**

**Closed the same day — the cold-read round. Two readers, 32 findings, on a change that was green
everywhere.** Asked to make a commit with nothing wrong in it, the honest move was to stop
self-certifying: one reader executed `verify.md` as a procedure, one adversarially ran `wf-checkrun`
against trees built to defeat it. **Seven findings were mine, seven were pre-existing, and all
fourteen were fixed in the same change.**

The four that matter most, each measured, none reachable by re-reading:

| | |
|---|---|
| `--run` executed `Check:` lines inside **example fences** | a handbook *documenting the format* had its example run and a file created in the target tree |
| `<DRAFT>` bypassed the placeholder guard | lowercase-only; `<`/`>` are shell **redirections**, so it wrote a file and blamed the employee for the syntax error |
| **`--root ""` examined a tree nobody named** | `CLAUDE_PROJECT_DIR` is **unset** outside a hook, so every shipped block expands to `--root ""` and `abspath("")` is the CWD. `wf-conform` exited **0** reporting `0 governed · 0 failed`. Guarded in all five scripts |
| the web-facing IC template was **unregisterable** | it said "no `tools:` field"; `SKILL.md` rule 3 refuses an IC without one. Identical text in `verification.md` — Core Principle **7c**, a ceiling added on one path and carried to none |

*And three of my own fixes were caught mechanically rather than by me:* I nearly shipped a
command-line invocation of **`wf-protect-directives`** — a stdin hook that always exits 0 — into the
file that exists to catch exactly that; my grep then told me the bad edit had not landed **because the
quoted path did not match my pattern**; and two assertions I wrote were **vacuous**, one because it
tested a mention rather than an instruction, one because a comment carried the phrase it keyed on.
`bin/prove` reported the vacuity, which is the whole reason it exists.

*A fifteenth came from auditing the fixes themselves:* correcting `wf-checkrun`'s byte-exact heading
left `wf-conform` strict, so **the two readers of one section disagreed about whether
`## Verification (mechanical)` had a section at all.** And `wf-conform` was already contradicting
itself — its presence check is `body.find`, a **substring** match that accepts the decorated heading,
while its extraction was byte-exact, so **it reported the section present and examined none of it**,
silently skipping every content check it owns. 9 checks before, 12 after. One grammar now, asserted
identical in both scripts.

**Round two — the fixes had defects of their own, and the two worst were mine.** A second pair of
readers, aimed at what round one broke.

**The empty-`--root` guard broke every shipped invocation.** `CLAUDE_PROJECT_DIR` is unset outside a
hook, so every `--root "${CLAUDE_PROJECT_DIR}"` expanded to `--root ""` and the new guard refused it —
**16 call sites across 9 files.** A fix at the instance, in a change about fixing classes.

**And the fence fix was defeated five ways**, each executing a command: a nested fence, a
four-backtick wrapper, an **unclosed** fence, ```` ```markdown ```` opening with ```` ```bash ````,
and **an HTML-commented-out check.** A regex over delimiter PAIRS cannot see any of them; it is now
one line scanner with fence state, applied once instead of at three points on three inputs. Two
consequences of that same root: a **fenced example section won over the real one** (the illustration
ran; the real `Check:` was never read), and an unclosed fence **declassified a governed handbook** —
`! dead` printed with **exit 0**.

**`handbook.md` — the PRIMARY authoring path — never got the `tools:` ceiling.** It still taught "No
`tools:` field by default" and a `ToolSearch` load step, **so the canonical authoring procedure
produced an IC `SKILL.md` rule 3 refuses to register.** Round one carried the ceiling to two files and
not to the one that authors handbooks; the correction note I wrote cited Core Principle 7c by name
while the instance survived one file away. Alongside it: **the `tools:` half of that BLOCKING rule had
no enforcement anywhere**, 16 fixtures encoded the pre-ceiling shape, and the **shipped CEO template
failed the shipped checker**.

*Also fixed:* a glob (`src/**/*.css` — our own example) reported `dead`; `--agent` selected N
handbooks and `--run` executed all of them; a `Negative:` failing because its **input was absent**
counted as `discriminates`, which was the **default** for anyone following the contract.

**730 assertions · 65 fixtures · 5/5 idempotent.** Records in
`plan/handbook-verification-gap-2026-08-04.md` §§ The cold-read round, Round two.

**The rule round two adds, and it is the sharpest one here:** *an assertion that greps for a literal
proves the code contains a string, not that the behaviour holds.* `bin/check` asserted "declarations
are read outside fences" by grepping for `decl = FENCE_RX.sub` — and all five escapes worked.
**Only a fixture that runs the thing against a tree built to defeat it proves behaviour.**

**Round three — the scanner still had three escapes, and two round-two fixes were false positives.**
A third reader fuzzed 20,000 documents to prove offset preservation, then executed commands through
a **closing fence carrying an info string** (CommonMark says closers carry none, so ` ```bash ` inside
` ```markdown ` is content), through a `-->` landing on a fence-opener line (comment-blanking ran as
a **separate pass before** the fence scanner, so each layer ate the other's delimiters), and through
a **4-space indented block** — never masked at all. Now **one left-to-right pass** tracking both
states, with an `ambiguous-markup` verdict that **refuses to execute declarations from markup it
cannot resolve** rather than guessing.

The two false positives mattered as much: **`<script>` in a quoted grep pattern** read as an unbound
placeholder (blocking, *and* it skipped the real check), and **`npm run build && test -s
dist/bundle.js`** reported the build artifact as a dead check — *the most ordinary shape a real check
takes.* Prose- and fence-derived `dead` rows are now heuristic and non-blocking, per `discovery.md`'s
tier rule, which this script had been ignoring. And the CEO template round two added carried
`<run-id>`, making every generated CEO handbook a blocking finding.

**`bin/prove` reported VACUOUS twice more, and was right both times.** An assertion keyed on
`'"ambiguous-markup"'` also matched the glyph map, so deleting the `rep.add` left it satisfied.
**A prove payload and its assertion must name a literal that appears ONCE** — three assertions in
this work failed that, and `bin/prove` is the only thing that has ever caught it.

**737 assertions · 103 prove cases · 65 fixtures · 5/5 idempotent. Three rounds, three cold readers,
~70 findings, 40 defects fixed.**

**Round four ended the approach rather than extending it.** A fourth reader's diagnosis: *"all five
are one defect — `mask_regions` is a hand-rolled block-structure parser."* Three rounds had each
patched that scanner and each found new escapes (list-item indent, fence opacity, inline code spans,
delimiter order, tabs). A fourth patch would have been the fourth instance of one mistake.

**So a declaration is now a TOP-LEVEL list item — column 0, `-` or `1.`.** An indented illustration,
a tab-indented one, and a prose paragraph beginning `Check:` are excluded **by grammar**, not by
parsing correctly. **Safety stopped depending on the scanner:** its remaining errors can HIDE a
declaration (reported `undeclared` — the safe direction) but can no longer RUN one. Four genuine bugs
went with it, including a comment closer that counted regardless of position — so a command a human
had **commented out** executed.

**The mistake I made four times, now linted.** `bin/prove` reported `VACUOUS` in three separate
rounds and was right every time: a `del` payload appearing twice deletes the wrong copy, so the case
reports on a mutation that changed nothing. `bin/check` now **parses `bin/prove`'s own CASES table**
and fails any payload that is not unique in its target. Proven by duplicating one.

**743 assertions · 67 fixtures · 5/5 idempotent. Four rounds, four cold readers, ~84 findings,
52 defects fixed.**

*Two things a future session should not have to rediscover.* The declared path — `Check:`,
`Negative:`, `--run`, `--prove` — is **unexercised in production**: no handbook on any real tree
declares one yet, and **every defect in rounds two, three and four lived on that path.** And
`mask_regions` remains a hand-rolled parser that will still be wrong about some markdown; closing
that properly means a real CommonMark parser (no stdlib one exists) or moving declarations out of
prose into a structured sidecar. Neither is in this change.

**Round five was a RELEASE GATE, and it said NOT SAFE TO COMMIT.** It was right. Round four's claim —
*"safety no longer depends on parsing markdown correctly"* — had a hole: **the grammar is applied to
the masker's OUTPUT**, so a masking bug still promotes an illustration to column 0. CommonMark allows
spaces in an **opening** info string and none in a closer; the scanner required one token for both, so
` ```markdown title="x" ` was not an opener and `--run` **executed a line written "illustration only —
do not run."** One such fence trips `ambiguous` and blocks; **two close the parity and execute
silently** — so consistent mkdocs-flavoured fences are the unsafe case, not sloppy ones. **`bin/check`
was asserting the buggy regex**, so the fix had to rewrite the assertion too. Opener and closer now
have different grammars, and the tension resolves toward masking: a permissive opener can only HIDE a
declaration, never run one.

Three more executions in the same category — a `## Verification examples` heading capturing the real
section (prefix match + `re.search` took the first), a `- Check:` inside `<details>` (HTML blocks are
literal content and nothing masked them), and `--quiet --prove` swallowing the `NOTHING RAN` verdict.
Plus `verify.md` calling three rows blocking that the code emits as sentences — `!` on screen beside
`0 blocking finding(s)`.

**743 assertions · 103/103 proven · 70 fixtures · 5/5 idempotent. Five rounds, five cold readers,
~93 findings, 61 defects fixed.**

**The standing lesson:** an instrument written by the author of the thing it measures reports the
author's understanding back to them. `CLAUDE.md` § Cold-reader agents is not a nicety — on this
change it was the difference between **0 findings and 93**, across five rounds in which every
instrument in the repo was green at the start of each one.

**And the lesson round five adds:** round four's structural fix was right and its *claim* was too
strong. **A claim that a class of defect is closed is itself a claim to be tested**, and nothing in
this repo tests it — only a reader trying to break it did.

**Rounds six and seven ended with the executing path WITHDRAWN, and that is the finding.** Round six
produced the worst reproduction of the feature — a handbook stating it had **no automated check**,
its contract shown inside a `<details>` marked *"illustration only — DO NOT RUN"*, **executed
`rm -rf`** and was reported RUNS *and* DISCRIMINATES at exit 0. Round seven reproduced it verbatim
with the trigger moved from a blank line to a `` `</details>` `` inside a code span, plus same-tag
nesting and a `###` subsection.

Three readers independently reached the same diagnosis: **deciding whether a line is an instruction or
an illustration is markdown block parsing, and a hand-rolled scanner keeps losing to it.** There is no
CommonMark parser in the stdlib.

So `--run` and `--prove` are **removed**, on this measurement taken before deciding:

```
handbooks declaring a Check: on the real tree ... 0
shipped invocations of --run/--prove ............ 1
live blocking findings caused by my own masking . 1   (a false positive on a real handbook)
```

**The executing path was used nowhere, and my attempts to make it safe were breaking a real tree.**
What survives is the half with a track record — resolution, which found real dead checks — plus
declaration reporting. **The doctrine is unchanged**; the third state is now established by a person
at amendment time, recorded in the `AMD`, and `amend.md` § Step 6 says so with the reason. The named
next step is a **structured sidecar**: commands in a file whose parsing is unambiguous.

18 fixtures and 11 assertions retired with it; two replaced them — *the executing path is absent* and
*the reason is stated*, because a capability withheld without its reason reads as an oversight and the
next author re-adds it.

**736 assertions · 95/95 proven · 55 fixtures · 5/5 idempotent. Seven rounds, seven cold readers,
~111 findings.**

*The lesson worth carrying:* **"I can make this safe" is a claim, and six consecutive cold reads
falsified it while every instrument in this repo stayed green.** The instruments never disagreed with
me once.

**Rounds eight to twelve — the debris of the removal, and the first SAFE verdict.** Withdrawing a
capability leaves more wreckage than adding one, and it is all one kind: *text still describing the
world before the removal.* Two printed flags in the tool's own output (one telling the operator
`--run` would execute), a comment describing deleted code, six doc sites, four statements about an
unreachable branch, a fixture whose note claimed a fix it never received.

Three findings in that stretch are worth a future session's attention:

| | |
|---|---|
| **naming your own gate in a sentence turned the gate off** | the heuristic prose pass claimed the path first, so the mechanical `dead` verdict was never printed — exit 0, `0 blocking`. The module docstring's own opening complaint, reinstated |
| **no fixture reached it** | all nine dead-check fixtures had a `## Verification` containing *only* the `Check:` line — the one shape where the collision cannot occur. **A fixture written by the author of the extractor inherits the author's blind spot** |
| **over-masking is worse than under-masking** | a wrapper swallowing a whole section gave `no-section … wf-conform owns this verdict` at exit 0 — and wf-conform *disagreed*. A false CLEAN beats a false finding only if you never read the report |

**736 assertions · 95/95 proven · 58 fixtures · 5/5 idempotent. Twelve rounds, twelve cold readers,
~170 findings, one SAFE verdict.**

**The measurement that justifies the standing cold-reader request:** every instrument here was green
at the start of every one of those twelve rounds, and they never disagreed with me once — on any of
the ~170 findings.

**Closed the same day — the canary lifecycle, and `bin/prove` ran for the first time.** The block was
`fixtures: every live fixture declares the fact it measures`, failing before any of the above began.
`bin/prove` refuses on a red baseline, so **the project's proof-by-breaking discipline had no working
tool behind it** — the exact state `bin/prove` was written to end.

**Two populations had appeared in one directory and nothing could tell them apart.** A canary now
**ships** (manifest `canary` flag) and **re-measures per host and per harness version**
(`platform.md` § Staleness), so its job recurs and it is never residue. A hand-placed probe answers
one question and *is* residue — `wf-reload-probe` says so in its own frontmatter. Assertion B now
exempts manifest-declared canaries; the four shipped ones declare `measures-fact:` in **source**.
Their descriptions had said *"Safe to delete once platform-local.md records the measurement"* — **the
one instruction that would have undone the exemption.**

**The defect underneath was worse than the block.** The assertion globbed `.claude/agents/wf-*.md`
and `.gitignore` ignores `/.claude/`, so **a fresh clone has zero fixtures there and the check passes
reporting nothing.** It could only ever fire on a machine where an install had populated that
directory. Same family as the personal-install check that compared zero files and reported green; it
now reads the tracked manifest source, with an anti-vacuity guard.

*I had the blast radius wrong and said so:* fact 1's heading carries `✅` but not the literal
`MEASURED` that assertion B matches, so only `wf-ceiling-probe` collided — one fixture, not four.

**`bin/prove`: 90 of 90 proven by breaking, restored clean.** Unblocking it re-proved the **75 prior
cases that had been unrunnable behind the same red baseline**, each of which was until now a claim in
a commit message. Record in `plan/handbook-verification-gap-2026-08-04.md` § The canary lifecycle.

**Closed 2026-08-04 (latest) — the mechanism layer. Skills own MECHANISM, employees own JUDGMENT.**
A new user directive, and the organizing principle of conversion: *conversion **separates** a skill, it
does not absorb one.* Judgment moves up into a handbook; mechanism — data acquisition, data management,
connections to external tools — stays exactly where it is and keeps working.

**It retires the sentence that deadlocked the last run.** *"38 skills' judgment cannot fit into nine
handbooks against a 150-line ceiling"* measured the wrong thing: the handbook was never where the
mechanism was going. No cap was widened; the axis was wrong. `conversion-taxonomy.md:42` had said
PROMOTE reduces a `SKILL.md` "to its mechanical remainder" since the beginning — **and it had never
run**, so 31 skills were classified PROMOTE and 0 were reduced.

| Piece | |
|---|---|
| `wf-remainder` | `--apply … --drop <heading>` **performs** the cut, recomputes the manifest, and **writes only if the surface is unchanged**. A cut that would drop a command is REFUSED with the file untouched — a re-cut, never a stop |
| `audit` Step 6 | conversions **reduce at T7b, in-run, unasked** — the step that did not exist. The reduction was specified from the beginning and no procedure ever invoked anything |
| **T7b / T7c** | an insertion in the T-order, nothing moved. T7c marks for the sweep **only if the remainder is empty**, so deletion becomes the exception |
| `wf-unique-persona` | the last `skill-builder` guarantee with no successor here. `enforcement.md` already called the edit-time gap real; Phase A lint fires at *authoring* time |
| `## Connection` | server, auth mode, read/write verb split — `invest-analyst` denying twelve Alpaca verbs by name is the evidence |
| row 18 `INV-REMAINDER` | promoted · reduced · deleted · **surface changes**, printed separately |

**The cut is a judgment, not a lookup** — the user's own framing, and Core Principle 8. The section
table is evidence a classifier weighs; the cut is recorded per skill with its reason, and **the
interface is part of the judgment**: each reduced skill declares its invocation and return shape, and
the handbook references that rather than restating it.

**The mock audit found a defect in the patch, in the first population it touched.** `wf-remainder`
scored `browser` at **zero surface** — a skill consisting *entirely* of live diagnostics
(`ps aux | grep …`, `kill $(pgrep -f …)`) in **fenced bash blocks**, under headings not in
`MECHANISM_HEADINGS`. So T7c would have marked a working skill for deletion: **a skill made of nothing
but commands, scoring as having no commands.** Under-capture is the failure mode `wf-remainder`'s own
docstring designs against, and it shipped anyway — no fixture caught it because every fixture was
written by the same hand as the extractor. Only a real tree had a `browser`.

Fixed (every non-blank, non-comment fenced line is a `run:` token), and the measurement flipped:
**0 of 48 skills have an empty remainder**, against 31 that the old unconditional T7 would have marked.
That also makes a business-site project's sweep-deletes-nothing outcome **legitimate for the first time** — the
previous zero came from `0 converted`, a run that stopped; this one is measured per skill.

*Also fixed here:* `INV-BATCH` printed `batch cost 0 (no conversion executed)  UPHELD` on a run with 38
eligible. Row 14 is *"printed its arithmetic **and ran in this run**"* — the arithmetic half was checked
and the did-it-happen half skipped, so the row that exists to catch a stopping run certified one. **A
cost of zero is evidence the batch did not run, never evidence it was cheap.**

684 assertions, 62 proven by breaking, 46 script fixtures, 4/4 writers idempotent. Records in
`plan/mechanism-layer-2026-08-04.md` and the `plan/` mock-audit record of 2026-08-04d.

*A second defect, found the same way — by running it twice.* `bin/script-conformance` ran every case
**in place**, so `remainder-apply-good` passed on the first run and failed on the second: the section it
removes was already gone. Until a shipped script wrote to a tree, nothing could distinguish a passing
fixture from a self-consuming one — **a fixture that only works once is a single observation, not a
regression test.** Every case now runs against a copy; proven by running three times.

**Still open from this:** `wf-unique-persona` has never fired on a real collision, no skill anywhere
declares a `## Connection` yet, and the mock audit was **author-run, not cold-read**.

**Closed 2026-08-04 (latest) — the run finished, and handed the remainder to a queue. `/workforce
discharge`.** The business-site project audit completed every step: 9 employees registered, 9 cold reads PASS,
canary PASS on the first attempt from shipped fixtures. It then closed with **six deferred rows, four of
them malformed against `deferred.md`'s own blocking rule** — two discharged by `/workforce sweep` (this
run's own command), two by *"dispatching `automation-engineer`"* (an employee this run hired minutes
earlier). **The user asked for all of them directly and they were done with no issue**, which is what
makes every one of those refusals *invented at close* rather than derived.

**`INV-DEFERRED` passed on all six and was right to.** It counts carried / discharged / added / aged —
**the arithmetic of a queue, never the legitimacy of a row.** Four malformed rows move none of those
four numbers. This is the fourth side of the "a run that stops early" defect and the one that survived
rows 14, 15, and 16: *counting a backlog correctly is not the same as being allowed to have one.*

Two things the run got wrong that are worth keeping separate:

| | |
|---|---|
| a refusal that **cites nothing** | *"a behavior change beyond what an audit may make unasked"* is in no shipped file, and `audit` auto-executes — running it **is** the consent. The companion refusal cited a real rule about `audit`, from a step that is not `audit` |
| **dispatch confused with work** | fact 3 delays resolving an employee **by name**; its handbook is on disk immediately. Two rows read the delay as the work being impossible, with all but eight of the spawn budget unspent |

`discharge` is its own command, not part of the sweep — rows 1 and 2 were *blocked by* the sweep while
also being the work that unblocks it. It runs at **Step 6b, before** the sweep (renumbered 6c), because
a `NOT UPHELD` row aborts the sweep and discharge is what repairs one; the first draft placed it at
Step 7a and **reproduced `invariants.md`'s own recorded defect** — a gate firing strictly after the thing
it was meant to stop. `bin/check`'s ordering assertion is position-aware for exactly that reason.

Three outcomes and no fourth: **DISCHARGED** (the default), **DECIDED** (a preference, put to the user
once and acted on — *"a user decision"* is **no longer a queueable category**, because the queue was
where decisions went to not be made), **QUEUED** (another repository, or a measured host limit). Row 17
`INV-CLOSE`; five assertions, each proven by breaking; record in
the `plan/` mock-audit record of 2026-08-04c.

*Also settled, because it looked like this and was not:* **the sweep deleted nothing because nothing was
marked.** Its input set is exactly the T7-marked skills, and `INV-SUCCESSION 38 eligible · 0 converted`
means zero transactions ran. Not the registration delay — **T6 registration-verify is a file read, not a
spawn.** The two get conflated because both say "registered."

**Still open from this:** no `discharge --execute` has ever run — the classification is exercised, the
work is not. The `DECIDED` prompt has no implementation walked against a host. The mock audit was
**author-run, not cold-read**, so the absences are untested. And the 38 unconverted skills are the run's
own shortfall, which discharge does not fix and must not claim to.

**Closed 2026-08-04 (late) — the "a run finishes" patch WAS exercised end to end, and it failed on a
third axis.** The real business-site project run converted **0 of 40 eligible**, printed `INV-BATCH … DID NOT
RUN` beside `cap 200 · spent 8 · headroom 192`, and told the user to start a new session. Its own
account: *"The spawn budget was never the constraint — 192 of 200 left. The authoring context was."*

**It had 192 authors available and dispatched none.** `audit.md` Step 5 read *"Then author. Per
employee"* with no dispatch, so every draft accumulated in one window and the roster genuinely was
impossible — from a limit the design created. The vendor docs settle it: a subagent *"runs in its own
context window … and returns only the summary"*, and agent teams exist for work that *"exceeds your
context window."* Authoring is now **by dispatch**, and context capacity may never be a reason to stop.

Fact 8's REPEAT OFFENDER pattern, **third axis** — org-design, then spawn cap, now context. The general
rule landed with it: *the capacity that stops a run must be a number this run printed.* And the exit
itself is closed: `invariants.md` had said 0-converted *"is NOT UPHELD, not a plan"*, and the run printed
exactly that and stopped. **Saying a state is wrong is not forbidding the exit that reaches it.**

**Also closed — the canary could not succeed on a first run, by construction.** Step 0.6 wrote the
fixtures; Step 4b spawned them the same session; fact 3 makes that impossible. Both attempts UNAVAILABLE,
13 handbooks DEGRADED, and a deferred row discharged by *"`/workforce verify` from a fresh session."*
The four fixtures now carry a `canary` manifest flag and **install to `.claude/agents/`**, so the first
audit finds them registered. **Measured 2026-08-04 on 2.1.221, both directions** — a spawn ~40 minutes
after writing them *in the same session* returned `Agent type not found` (fact 3, the expected
negative); fixtures present *before* a session resolved on the **first** attempt and both assertions
passed: `A=has-agent | B=has-agent | C=no-agent` and `CEILING=agent-withheld`
(`measurements/2026-08-04-canary-from-shipped-fixtures.md`). `staging.md` had accepted the loss outright — *"the next run finds them
registered"* — and the next run is a new session, which was the whole complaint.

*The lesson worth keeping: `bin/check` at 644 assertions, `bin/prove` at 37, and a walk-through against
this project's real numbers all passed while the run remained unable to finish. **Only running it found
it.** The mock audit is in the loop for this reason and it was skipped for the patch that most needed it.*

**Still open from this:** the three findings the run reported and nothing acted on — 3 dead
`code-evaluator` registrations (the doctrine now says workforce owes that capability under succession;
no run has executed it), `lab/CLAUDE.md` costing 7,680 B on every spawn, and zero mechanical enforcement
of *"the business offers no SEO or social-media services"* against four such skills in the roster.

- ~~**The "a run finishes" patch has not been exercised end to end, and that is the next thing to do.**~~
  It is proven at the text layer (621 assertions, 14 of them proven by breaking) and walked against
  a business-site project's real numbers, but **no audit has actually run under it.** The user's plan is to reset
  a business-site project and re-run; that run is the measurement. Two specific unknowns: whether Step 6a's
  *second* canary attempt resolves on a cold host — the walk-through hit the `PASS`-on-first path,
  because the prior run's fixtures were already registered — and whether 37 conversions in one run stay
  inside the real spawn budget, which is fact 8 and still `unverified`. **The batch is bounded by
  measurement now, not by a guess, so an overage is a finding rather than a stop.**

- **The sweep has still never run — and it is now the ONLY thing in the transaction that hasn't.**
  Every gate in front of it is satisfied against an apps project: backup verifies, journal
  15/15 COMMITTED, the T7 `.orig` on disk and hash-matched (`f76a1787…` across live file, `.orig`, and
  journal row), markers and directives clean, **13 of 13 handbooks cold-read and released**, the tier
  canary PASSED on 2.1.221 and recorded in `platform-local.md`.

  **It cannot be run from this repository's session.** The canary fixtures and the project's skills
  resolve per project, so a sweep from here proceeds DEGRADED on the one gate protecting the only
  destructive act. Run `/workforce verify` then `/workforce sweep` from a session whose cwd is that
  project. `DEF-Q-005` was corrected the same day: it named two hooks, there are **four files**
  (`protect-directives.{sh,ps1}`, `unique-persona.{sh,ps1}`) behind 2 registrations.

- **The probe gate has now run for real, and it earned its keep.** Thirteen cold readers, three defects
  that authoring and a full audit had both missed: a flat contradiction in `eng-app` (`is a PASS` vs
  `never PASS`, both applying to one order), a missing allocation rule in `eng-lead` **plus a `## Probe`
  criterion the real build file cannot satisfy**, and `content-writer`'s three verification commands
  that **exit 0 on any input** — the prose-quality employee had no working quality gate, and the audit
  had granted `permissions.allow` entries for checks that cannot check.

- ~~**`/workforce hooks` is specified, asserted, and unrun.**~~ **Run 2026-08-03 against
  an apps project, display mode, and its first execution found a defect in itself.** Step 2
  hardcoded `.claude/skills/workforce/bin/…` — a **project**-scope path — while workforce was installed
  at **personal** scope there, which is the ordinary case and the one `verify`'s own header reports.
  The hook was not at the assumed path, the command correctly refused rather than create dead wiring,
  and it would have refused **forever on every personal install**. *A path assumed rather than resolved
  is the same shape as an absent producer: the consumer named, the lookup not.* The run also censused
  **9 orphaned hook files** on disk registered nowhere — reported, never deleted.

  **Corrected 2026-08-04 — this entry said "Step 2 now resolves project-then-personal per `scopes.md`,"
  and both halves were wrong.** `scopes.md` defines skills as enterprise > **personal** > project, so
  project-first is the inverse of the file it cited: it can return a copy that is *shadowed*, wiring a
  hook to one install's script while the session runs another install's instructions. And it was a fix
  **at the instance** — **eleven other shipped sites** carried the same bare project path and were never
  touched, so a real `audit` against a personal install died at every scripted step. That is the
  class-fix rule violated in the same week it was written down. `scopes.md` § Resolving the shipped
  scripts now owns the one resolver; six assertions guard it, each proven by breaking.

- ~~**the catalog reconciliation that must precede the sweep**~~ — **run 2026-08-03**, and it was the
  precondition closest to doing real damage. All three evaluators in an apps project read **`v0`,
  never reconciled**, with the predecessor's catalogs still on disk. The sweep would have frozen them
  there permanently while every visible number looked fine.

  The one genuine pairing — `text-eval` against `creative-integrity/text-tells.md` — came back
  **0 missing**: 125 mechanisms present against the predecessor's 109. **The first comparison also
  reported a 20-mechanism gap that was false**, from pairing `code-evaluator` with skill-builder's
  *Discovered Patterns* build log, which is not a catalog. Verified before recording, per this file's
  own rule about a census being a claim about the census.

  Anchors are now written for all three, because **`v0` and "reconciled, nothing to add" are opposite
  facts about the same zero** and nothing could tell them apart. `wf-conform` fails an evaluator with
  no anchor.

- ~~**Two structural gaps remain open**~~ — **both closed 2026-08-03 (evening).** A retraction now
  carries its own check: a blanket `never write "X"` declaration makes X a retracted claim, and any line
  asserting X without a retraction token within a **two-line window** fails. The window is the point —
  the first run flagged `platform.md:211` for carrying the phrase while the word *retraction* sat on
  210, which is this project's own hard-wrap hazard reproduced inside the check written to catch it.
  And `CANONICAL_HOME` now maps each marker family to the file that owns its populated block; a second
  one fails. It found `ORG-CHAIN` defined in two files **disagreeing on the escalation line** — one said
  return "to your caller", the other "to your manager" — where an author followed the template and
  `org embed` then overwrote it, because the marker says "safe to replace" so the generator always won.

**Closed 2026-08-03 (evening) — the day's dominant defect shape, and the instrument for it.**
Four defects in one day had one shape: **a consumer named, a producer assumed.** `.directives.sha` had
two files naming `/workforce checksums` as the *remedy* for its absence and no procedure creating it.
`platform-local.md` was read by audit's own canary table and written by nothing. The `.orig` was cited
by a journal row whose gate checked the journal rather than the disk. `.current-run` was read by
`sweep` step 1 and written by nothing — invisible because the one real project happened to have one.

**Re-reading cannot find these: an absent producer leaves no trace in the file that consumes it.**
`bin/check` now enumerates every `.claude/workforce/*` artifact any shipped file reads and requires a
named producer for each, plus a second assertion that the named producer still mentions it. Its first
run found three. A new artifact must be added to the map, which is the moment its author is asked *and
what writes it?* — the same reason `Class fix:` is a field rather than a habit.

**Also closed 2026-08-03 (evening).** `Class fix:` is now a mandatory, checked field on every DEF
record — the rule "fix the class rather than the instance" was stated in three files and violated three
times in one session anyway. CLAUDE.md is now generated into a marked region with proven duplication
removed (`references/claude-md.md`), after `wf-context` measured **IDENTITY at 89% of everything an
employee receives before its task**. An IC may no longer be told to invoke a skill that spawns, which
is a tier ceiling with a documented route around it. And `audit` now runs `wf-claude-md` and
`checksums`, and writes `platform-local.md`, `.current-run`, and the personnel index — five artifacts
that had readers and no writer.

- **The department cap may be narrower than a real project.** a business-site project's skills describe five
  coherent domains — content, engineering, finance/ops, comms, meta-tooling. `org-design.md` calls two to
  four the normal answer, so the cap forces a merge the evidence does not support. Whether the cap or the
  guidance is wrong is **unsettled** — deliberately left open rather than resolved by widening a cap on
  one project's evidence. A project hitting it on the first real target is evidence about the cap, not
  about the project.
- ~~**Fact 13b — an MCP grant for an absent server — has a fixture and one spawn left.**~~ **Closed
  2026-08-03 — the spawn landed later the same day** (`measurements/2026-08-03-mcp-absent-server.md`,
  Claude Code 2.1.221): the absent entry is dropped SILENTLY and the rest of the grant survives, now
  ✅ MEASURED as fact 13b in `platform.md`. The fixture is gone, its job done. *This entry outlived its
  own closure by a day — found 2026-08-04 by a dev audit, the "goes stale silently" failure this file
  names about itself. What stays worth keeping: splitting 13b out of fact 13 was itself the finding —
  the open case had been living inside a MEASURED fact as a paragraph of caveat, where nothing could
  see it.*

- ~~**A grant naming an MCP server the host has not configured is untested.**~~ *(superseded by 13b above.)* Fact 13 measured the grant
  grammar against a server that exists; the absent-server case is the one that matters for anyone else
  running this project, and the expected failure is silent. `verification.md` § When the server is
  absent states the rule (check first, never grant blind, prefer the tier-1 command) — but no procedure
  step *verifies* the server is configured, so today it rests on an author reading that section.
- **`background: true` in *frontmatter* is still unmeasured.** Fact 2 measured the Agent tool's
  `run_in_background` *parameter*, which may not be the same thing. `wf-canary-*.md` in
  `.claude/agents/` are the fixtures for it. The design never blocks on `background:`, so this is a
  loose end rather than a risk — but do not delete the fixtures until it is closed. *Narrowed
  2026-08-03: the [agent-teams reference](https://code.claude.com/docs/en/agent-teams) names "a subagent
  definition that sets `background: true`" while documenting that an in-process teammate's background
  request **errors**. So the frontmatter field is real and read — what stays unmeasured is what it does
  on an ordinary spawn, which is still the question the fixtures exist to answer.*
- **Fact 3's trigger is not wall-clock.** The old ">4.5 minutes" lower bound was falsified on
  2026-07-29: four fixtures were listed 3m06s after being written, across a user-turn boundary. A turn
  boundary is now the leading candidate; `wf-reload-probe` is retained to separate it from elapsed time.
  Nothing in the design waits on the trigger, so this stays a loose end.

**Closed 2026-08-03 — the tier ceiling did not survive a named-teammate spawn.** Fact 2d was recorded
correctly and its consequence was not followed through: the IC template shipped `disallowedTools: Agent`
and **no `tools:` line at all**, so every generated IC was uncapped as a teammate. `bin/check` actively
forbade the fix — `templates: no tools: field offered` — and `SKILL.md` rule 6 STOPped on it.

The ceiling is now **both lines together**, because the two spawn forms discard different halves. Rule 3
blocks on both, rule 6 permits the companion, the prohibition became tier-scoped (delegating tiers still
carry no `tools:`; the IC block must), and six assertions were each **proven by breaking them**. Nine
live ICs in an apps project were remediated with the default grant minus `Agent`.

Three things about how this was found are worth keeping:

| | |
|---|---|
| it came from **reading the vendor's docs**, not the code | fact 18 — `skills:` and `mcpServers:` are dropped for teammates — is documented intent, and no instrument here would ever have reported it |
| the shipped panel agents were **never exposed** | they carry explicit allowlists, so every example on disk was correct while the template that generates employees was not. This is why re-reading found nothing |
| a correct fact had a **wrong consequence** | fact 2d said the harness ignores `tools:`/`disallowedTools:`. The same measurement shows `tools:` was honored exactly; only the denylist vanished. The error made the ceiling look unreachable instead of half-reachable, which is the difference between "no fix exists" and a one-line fix |

**Still open from this:** `skills:` has no frontmatter workaround — a teammate-spawned employee gets a
handbook body referring to operating principles it never loaded. `handbook-templates.md` states the
writing rule (degrade loudly, name the constraint) and marks it **advisory**, because nothing on disk
can detect which spawn form a future caller will use.

**Closed 2026-07-29 — the pre-run diagnosis against a business-site project** (45 skills, 31 of them
skill-builder-owned, 57 in-skill `AGENT.md` files). Six seams found before running anything; five fixed,
plus two the fixing surfaced:

| | |
|---|---|
| model budget had no model IDs to propose | statics now shipped in `org-config.template.md` |
| …and `bin/check` forbade putting them there | the template is the sanctioned home per `platform.md` § Derived constants; it is now in `CONST_EXEMPT`, which is why the cells were empty |
| the backup ran *after* the first writing gate | Step 0.6 writes fixtures, so a Step-6 backup archived a tree this run had modified. The rule is now "before the first write of the run" |
| concurrency cap was a *blocking* check on unmeasured fact 8 | `delegation-budget.md` now reports and convenes the panel; promotion waits on measurement |
| forcible catalog append vs immutable blocks | `evaluators.md` § When the catalog cannot be appended — skipped and reported, never forced |
| RETAIN rule 7 assumed single-origin files | multi-origin sandwiches land on RETAIN by conservative tie-break, and the report must say which |
| Step 1b censused only the resolving directories | it now censuses `AGENT.md` under `.claude/skills/**` too; a name occupied anywhere in the union is occupied |

The two that were *not* introduced by a missing rule but by a rule that was written and never enforced —
the model-ID exemption and the backup ordering — are the ones worth re-reading: both had correct doctrine
and an implementation that contradicted it.

**Closed 2026-07-29.** Fact 2c (`disallowedTools` overrides `tools:`) is measured — `wf-ceiling-probe`
returned `HAS_AGENT: no` against an identical `tools:` line that was granted `Agent`; evidence in
`measurements/`. The live-reload re-measurement is done, the retracted "restart required" claim is swept
out of all seven files that carried it, and fact 4b (an explicit `tools:` list is exact, not a filter)
came out of the same run.

**Also closed 2026-07-29.** Fact 13 is measured (`measurements/2026-07-29-mcp-grant.md`): both
server-level MCP grant forms resolve and arrive **loaded**, so the shipped web-facing grant works. The
run also falsified a recommendation written earlier the same day — adding `ToolSearch` to an MCP grant
*defers* tools that were loaded without it — and confirmed that `tools:` is a real ceiling for MCP
reach, which `enforcement.md` now carries as a measured *prevents*.

## The audit procedure's history, moved out of the shipped procedure (2026-12-21)

The audit procedure files (`references/procedures/audit.md`, `references/procedures/audit/*.md`,
`references/audit-setup.md`) carried the account of how each rule came to be next to the rule
itself: past runs, measurements on named projects, earlier wording, and who found what. Every
reader of a shipped procedure is an agent executing it, so that account cost context on every
audit and told the executor nothing it could act on. On 2026-12-21 it moved here, verbatim. The
rules, conditions, commands, table rows and cross-references stayed, and where knowing why stops
an agent from undoing a rule, the rule kept a one-line reason in place.

Each passage below is the removed text, sentence for sentence, under the file and heading it was
removed from. A sentence that was shortened in place (a dated aside cut from the middle of it)
appears here whole, as it read before.

### `references/procedures/audit.md`

#### Under `The fast path`

`NO AUDIT NEEDED` stops the run before any step is reached, so a step `wf-due` cannot see never runs on a project whose handbooks are current: 1.105.0 shipped Step 6p that way.

#### Under `Who runs what`

*Measured 2026-11-29 on a business-site project: a run that followed an earlier audit's precedent and handed Steps 1–7 to a Lead ran them in three fresh Lead contexts. Those re-read 576 KB of procedure and chart between them and peaked at 708K tokens, while the main session waited on one agent at a time for 165 of 236 minutes.*

#### Under `The step order`

*(Step 6-G was the git pin-guard install. The install is RETIRED — its script was removed on the user's marks — and the step now REMOVES a stranded guard instead of installing one, through the `--heal` this audit already runs. Measured 2026-10-10: four repositories on one workstation were still running the retired copy on every commit.)*

### `references/procedures/audit/step-0-setup-gates.md`

#### Under `Steps 0 through 0.9 — the setup gates`

`Edit(path)` covers every file-editing tool; `Write(path)` is not matched by file permission checks at all, so it sits in `permissions.allow` reading as a grant and granting nothing — MEASURED 2026-08-04 from the harness's own startup warning, on a tree this project had just written. Nothing shipped wrote permissions before then, so the JSON was hand-composed on every run.

Step 2's design panel and every Phase B cold probe are spawns from this session (Step 4b's tier canary is not: it runs in headless child sessions, `staging.md` § Phase C); until 2026-08-04 each of them read an outcome that no gate produced, and a run that inferred `UNAVAILABLE` from its own ambient instructions degraded everything downstream without ever attempting one.

### `references/procedures/audit/step-1-survey.md`

#### Under ``dev` mode — what it includes, and what it never does`

**`SKILL.md` § Self-Exclusion Rule declares `dev` the only escape, and until 2026-08-05 no procedure implemented it. This file mentioned neither `dev` nor self-exclusion; `intent-router.md` only said never to synthesize the token. So `/workforce dev audit` — the documented way to point this tool at its own repository — **had no defined behaviour**, and running it meant inventing a procedure step, which Core Principle 5 forbids. The consumer-named/producer-assumed shape, in the escape hatch of the command that exists to find it.

#### Under `A declared test corpus is excluded, and the exclusion is counted`

MEASURED 2026-08-05 on this project: both reported "unpaired markers (sweep hazards)" were corpora **built to be malformed** so the census could detect malformation, and **half** the files carrying sacred blocks were fixture data.

#### Under `CHARTER-FIRST — a brand-new project`

*Corrected 2026-09-10: this step said "Run `charter` (`charter.md` § Brand-new project)". **There is no `charter` command and no `charter.md` procedure** — so the first-time path, on the emptiest possible project, opened by telling the reader to run something that has never shipped. The ARTIFACT is real and unchanged; only its imaginary producer is gone.* *Amended 2026-08-05 by user directive: this step read "Write `CLAUDE.md` if absent — the project needs one regardless", which would have this run creating the file the same run evacuates and deletes, and re-creating it on every subsequent audit of an already-evacuated project. *Further corrected 2026-09-10: this used to close by saying the standing cold-reader request "lives in the `wf-standing-request` hook, which re-injects it every turn". That hook was removed in 1.30.2 on the user's marks, so the sentence named a live carrier for a thing nothing carries. Nothing is written to `CLAUDE.md` either way, which is what this step is actually about.*

**The budget questions fire in every mode, greenfield included.** claude-enforcer's `INC-2026-06-07-bootstrap-onboarding-skip` records exactly this being skipped on fresh projects — the audience that most needed it — because a blanket "skip the per-skill steps" swallowed the setup with them.

### `references/procedures/audit/step-1b-census.md`

#### Under `Step 1b — Registry census: agents and hooks (before anything is staged)`

This step and Step 3b were the two that used to contradict it.

An unresolved one resolves nowhere, which on a real tree has meant *a correct reference to a file in another repository* as often as a defect — measured 1 of 2 on the first run.

The counts below are `find`, `readlink`, `json.load`, and a group-by. This project's own ledger count has been wrong three times — 24-vs-20, 27-vs-23, and an "index claims 0" a wrong root manufactured — and **every time the hand count was the thing that was wrong, not the target. `conversion-taxonomy.md` already ships the rule: *"No count in this project is hand-derived. Until 2026-08-03 that sentence named a tool the manifest did not ship, and this step hand-derived them anyway.

*Amended 2026-08-05 by user directive (`SKILL.md` § Directives). This read "Report, never rewire… a host's own hooks are not workforce's to manage", and it was the reservation that left `verify.md` naming a remedy no step implemented, three dead registrations printing an error on every `Bash` call for days, and a pass having to argue its own legality from behaviour-neutrality. **"There should be no percieved reservations from making those changes during audit, period.

### `references/procedures/audit/step-1c-objective.md`

#### Under `Step 1c — Draft the Strategic Objective while it is still the template's placeholder`

*Added 2026-09-15. `wf-companion` materialized the placeholder at Step 0.3 and its own docstring called it "the audit's own instruction to fill it"; the phrase "Strategic Objective" did not occur anywhere in this file. On a customer host (1.59.1) a Lead's first probe FAILED against the placeholder and the failure-attribution gate charged it to the handbook; the customer drafted the objective by hand and the re-probe passed.*

### `references/procedures/audit/step-2-design.md`

#### Under `When the evidence exceeds the cap — the evidence wins, loudly`

That gap is where the old design leaked: lane membership used to be a multi-select built from this panel's output, so generative work reached a creative-lane model *only* if some department the panel proposed owned it. Fold image work into `engineering` and there was nothing for the user to check — they were asked about `content`, the image employee fell through to the tier default, and it silently ran on the coding model. Nothing errored, and no question was skipped: the option was never constructible.

### `references/procedures/audit/step-3-dispositions.md`

#### Under `Step 3 — Dispositions (panel) — BROWNFIELD ONLY`

Measured on the first real target: the prior wording — *"spawns subagents as a designed step"* — put **30-plus of 45** in this row, every one of them correct against the rule as written. Because ORCHESTRATOR survives succession, that froze the library *independently* of the succession marker, and it read as a deliberate decision with a reason per skill.

*Retracted 2026-08-04: this read "where it will not fit in one session, say so and split. It named no threshold, so "will not fit" was never computable and the cautious reading — stop — won every time.*

**This is the run's most expensive analysis and it was the only one thrown away. Step 3 plus the Conversion Department is one classifier pass per skill, and until 2026-08-03 every verb here was *report* or *print* — so on the first real audit, 45 dispositions were computed and **two** survived, as ORCHESTRATOR rows in the chart. The other 43 existed only in terminal scrollback. The chart then told its reader to *"see the Dispositions section of the run report"*, which was not a file.

The sum-to-total rule exists because a mismatch is how a preflight state gets pasted in as a disposition — the defect of 2026-07-29.

A sum that overshoots means a state was pasted in as a disposition row; that is what happened on 2026-07-29, and the arithmetic is what exposes it.

#### Under `Step 3a — Convene the Conversion Department`

Measured on the first real target: 5 unpaired findings across 3 skills.

#### Under `Datasets — enumerate, then classify by exclusion`

**The census has carried `credential_shaped` and `host_local_sentinel` on every dataset record from the start, and no rule read either one. Measured on fixture `f11`: 7 state files, of which 2 are flagged — so a run following this step literally would have proposed a data skill for a `.env.example` and for a `.seen-cache`. The flags were right; they were decorative.

Measured on the real target: `references/procedures/ledger.md`, whose first line is *"## Ledger Command Procedure"*, is classed as data — so this step would propose a schema, an owner and a git policy **for a procedure document**, and a data skill's contents never move.

*Added 2026-09-15: a shop project's `email` and `quo` each lack `## Seed`, and before this nothing in the audit said whose work that was.*

### `references/procedures/audit/step-4-chain-of-command.md`

#### Under `Step 4 — Chain of command and Records Owners`

It writes the `WF-HOUSE-RULES` machine-owned region into each evaluator's **`CATALOG-ANCHOR.md`**, which is the one file Step 6-F leaves standing; derives the supersession register from structure — an `origin: user` span's own `supersedes:` attribute, never a prose grep (`evaluators.md` § A register scoped by enumeration goes stale); carries verbatim any register row a person added that it cannot derive; RELOCATES a region an earlier audit propagated into a corpus file, which is how `code-evaluator`'s came to be deleted by the 2026-09-11 migration; and MIGRATES each house-rules text an earlier audit wrote (`## House rules — refreshed by …`, `WF-HOUSERULES:<skill>`), carrying its rows rather than re-deriving them to 0 (DEF-Q-24).

*Until 2026-09-25 this section was the whole mechanism, exactly as § Force-refresh the Core skills was before `wf-companion`: a paragraph instructing a run to propagate, with no script behind it. **MEASURED on one project audited three times — 2026-08-20, 2026-09-14, 2026-09-25 — `grep -rl WF-HOUSE-RULES` over the install's `bin/` returned nothing on every one of them**, and the last run wrote `image-eval`'s region by hand from `code-evaluator`'s.

*Until 2026-09-08 this section was the whole mechanism: a paragraph instructing a run to force-refresh, with no script, no counted line, and no check. The evaluator half of the same idea — `evaluators.md` § Forcible propagation — had all three, and the asymmetry was invisible from inside the text because the paragraph reads exactly like a step that runs. **MEASURED on this repository, audited three times: `.claude/skills/org` carried 11 dispatch rungs against the shipped 15** — rungs 12-15 never reached the dispatcher of the project that authored them, and `personnel-ledger` listed 4 record types against 10. A detector ships with its fix (`SKILL.md` § Directives); so does a refresh.*

Measured on the same repository: `operating-principles` carries 18 numbered items against 13 shipped — five project-specific principles a "successful" force-refresh would have deleted.

*Added 2026-09-16 (customer DEF-Q-21).

### `references/procedures/audit/step-4b-canary.md`

#### Under `Step 4b — Tier canary (the last step before anything is registered)`

*Amended 2026-09-15. Until then this step ran against fixtures Step 0.6 wrote into `.claude/agents/`, so `UNAVAILABLE` was structurally certain on every first audit (`platform.md` fact 3); and from 1.30.2, which removed the fixtures on the user's marks, it was certain on every audit. The runner defines its agents per headless session and writes no agent file (`platform.md` fact 24).*

### `references/procedures/audit/step-5-author.md`

#### Under `The dispatch brief states WHEN registration happens, and what the author may not touch`

**BLOCKING — every authoring brief carries these three lines verbatim. Reported 2026-08-05, and the attribution was the brief rather than the agent:

**What happened without them. An authoring agent outlived its own T5 registration, found `.claude/agents/platform-lead.md` on disk, could not account for it, concluded it was spurious, and **attempted to `rm` it**. The permission classifier refused and the file was intact and hash-verified — so nothing was lost, and the only reason nothing was lost is that a layer outside this project said no.

**The brief said "I will register it" and never said WHEN. An agent that outlives the registration then has no way to recognise the result as expected. `SKILL.md` § Sacred-Directive Enforcement Gates, Failure-Attribution, is explicit that the default subject is the document: the responsible lines could not be located in the brief, so the attribution is DOCUMENT **by omission** and the cure is these lines, not a note about the agent.

Three lines, and the third is the one that makes this a rule rather than a note. Reported 2026-09-17 as `DEF-Q-012` from a live Step 5d split, measured twice in a single run:

**What happened without them, and neither failure lost a word — which is the point. *(1)* Two split authors each wrote `original.md` into the shared scratch ROOT rather than a private subdirectory, and one then extracted the OTHER handbook's text into its grounding files. *(2)* The principal edited a handbook while its author was mid-round, having read an idle `ListAgents` row as "finished" — the rule directly below says liveness is confirmed by the returned artifact and never by a reachability listing, and that rule governs concluding DEATH; it never said the listing is equally worthless for concluding it is safe to TOUCH the file. Both were caught on read-back because both agents verified rather than trusted, and both still produced duplicate relocations of two blocks into two grounding files. **Residue is a defect in its own right** (`SKILL.md` § Directives, 2026-07-30), so "nothing was lost" does not close either one.

*Added 2026-08-04, after a run designed a 45-skill roster, expanded it to ~78 handbooks, and converted **0 of 40 eligible** — reporting `INV-SUCCESSION … NOT UPHELD`, `INV-BATCH … DID NOT RUN` beside `cap 200 · spent 8 · headroom 192`, and telling the user to re-run in a new session. Its own account was exact: "The spawn budget was never the constraint — 192 of 200 left. The authoring context was. **It had 192 authors available and wrote none of them. This is `platform.md` fact 8's REPEAT OFFENDER pattern on a third axis — first the org-design path, then the conversion path on the spawn cap, now the conversion path on context — and the pattern is always the same: a capacity nobody measured becomes a gate that defers a run.*

### `references/procedures/audit/step-5-iface.md`

#### Under `Step 5-IFACE — backfill `## Interface` on skills reduced before the producer existed`

On a client website (2026-11-21) a 2026-08-10 audit put it right after the opener of five blocks, and every mirror read CONFLICTED.

### `references/procedures/audit/step-5-stamp.md`

#### Under `Step 5-STAMP — restamp what Step 5 amended, before Step 6 begins`

*Until 2026-09-08 this block prescribed two `wf-census` greps and a human reading the delta, which is how the business-site project incident below was caught — by somebody looking. A remedy that depends on a person noticing is a detector with no fix (`SKILL.md` § Directives), and the counts alone could not see a link that still existed but had been retargeted.

*Measured 2026-09-08 on a business-site project: a `sed -i` restamp across `.claude/agents/*.md` converted three symlinked adopted agents into frozen regular copies. None of them carried a `hired:` stamp, so nothing substituted and the edit was a no-op — and all three links died anyway. It was caught only because `wf-census`'s `aliases` count went 3 → 0 and somebody looked at the delta. the T5 symlink refusal in `SKILL.md` carries the matching rule. Full record: `DEF-2026-09-08-bulk-sed-destroys-agent-symlinks`.

*Added 2026-09-07, the same day the producer was built. `wf-stamp --directives` shipped with `verify` naming it and NOTHING calling it — the producer/consumer defect this project records more than any other, reproduced inside the patch that closed the previous instance of it. Caught by the user asking how a fix reaches another machine: a mechanism only a human types reaches exactly the machines somebody typed it on (`SKILL.md` § Directives, 2026-09-07, three paths or it does not propagate).*

*`INV-SIDECAR` printed as `INV-DIRECTIVES` until 2026-11-13, which is row 2's token for spans extracted before a deletion, a different count.*

*Added 2026-09-05. `wf-stamp` was named in exactly one shipped file, `procedures/hire.md:248`, so **no audit had ever restamped anything** — in a procedure whose Step 5 exists to amend handbooks. MEASURED on a business-site project the day after its 2026-09-04 audit amended all 19 of them: `ok 0 · mismatch 13 · unstamped 2`. Contract-drift detection was off for the entire org, and every surface that reads the stamp — `org index`, `verify`, `review` — was comparing against a hash of bytes that no longer existed. The chart even carried a detail cell reading "(PENDING recompute ... next `org index` restamps)", pointing at a step that did not exist. This is the producer/consumer defect this project records more than any other: six readers of `contract-stamp`, and until now one writer, reachable only from `hire`.*

*Until 2026-09-13 there was no `n/a`, and every Lead landed in `no-sections`. A healthy org read `no-sections 3` — three alarms for three correct charters, printed beside counters whose other values are all failures — and the one count that should have prompted a repair could not be seen against them.*

### `references/procedures/audit/step-5c-recruit-remediate.md`

#### Under `Step 5c — Recruit-remediate: refresh existing bars, staff missing roles`

**MEASURED 2026-09-03 — this step ran correctly and made the org blinder. A design critic's dossier named two failure modes; the mechanizable one became a grep in `## Verification`, the other became nothing, and the handbook was stamped current with `bars amended` incremented. The gate then passed six consecutive page builds that the project's principal rejected, on the dropped mode exactly. Nothing malfunctioned: `verification.md` rejects a non-mechanical check at authoring time, so of two true findings only one had anywhere to go.

### `references/procedures/audit/step-5d-doctrine-refresh.md`

#### Under `Step 5d — Doctrine-refresh: bring existing handbooks up to the installed contract`

Measured 2026-09-01: two contract releases (the v1.3.0 directing-node completeness contract, the v1.5.0 plan gate) had shipped as template text with **zero** deployed handbooks carrying either, across every org this skill manages — and no finding anywhere said so, because handbooks carried no authoring-version stamp.

**and carries the write-it-incrementally clause** — the OUTPUT.md is opened with the REQUEST echo-back and the criterion table before the work starts and filled in as rows are earned, because a run stopped by a turn ceiling, an interrupt or a context limit loses a report that exists only in context (2026-09-24: two ICs on one run hit their turn limit and left no artifact at all, so their work was neither done nor recoverable). *Those are narrow on purpose. The 2026-09-24 incident is easy to over-read into "never use the shell", and the same employee fetched a README with `curl` in the same run and it worked — the defects were a guessed package name resolving to a stdio server and an order naming a tool the callee lacked, and a blanket ban would have cost the working half while keeping both broken ones. *Measured 2026-10-04 on a shop project: 5d wrote "consult the ledger in consult mode" with no command, and a cold reader had nothing to run.

*Measured 2026-09-25 (audit-20260925T180537Z, P2): 5d added the consult and left both untouched. **Do not read this clause as a refusal to relocate**; a run that leaves a 95,832 B handbook in place citing it has inverted the rule. *Stated explicitly 2026-09-24 after an IC in a sibling project was found improvising around a tool it did not hold: the fix for that is the tool-grant check on the ORDER (`procedures/org.md` clause 6), and it is worth nothing if the next heal quietly takes the grant back out. *Added 2026-09-10: measured on an apps project, five of nine governed handbooks granted `Grep, Glob`; fact 13b measured that such an entry is dropped with no signal of any kind, so each was running with less reach than its own frontmatter claimed and the row saying so was advisory-only, which item 4 below forbids treating as a license to report and move on.*

That is worse than a missing path: measured 2026-09-10 on a copy of a business-site project's `security-evaluator`, the migrated copy answered `project · 2 file(s) · 142 line(s)`, and a search for `SSRF` returned one hit — the `description:` line of the surviving `SKILL.md` — and **exited 0**.

*Measured 2026-11-21 on a client website: `swatch-engineer` and `design-critic` read `--kind image`, and this item said such a citation was "NOT healed and not flagged". *This item read `only the three resolvable kinds` until 2026-09-13, and the restriction was correct when it was written: an earlier draft flagged all five against a three-kind resolver, and 5 of 13 flagged handbooks on a business-site project cited only catalogs the resolver did not serve — 38% false positives carrying a remedy that would have replaced a working read with a command that exits 2. The image and ui catalogs shipped on 2026-09-10, `wf-catalog`'s `CATALOGS` table has served all five kinds since, and `wf-conform`'s `CATALOG_KIND` table behind `INV-CATREAD` names the same five (under six spellings, `design-eval` among them); `bin/check` § `conform: a catalog read grounded on a literal path has a detector, and it is advisory` asserted the two tables agree as a set relation until it was retired on 2026-10-14 (nothing asserts it now), so a sixth catalog added to one and not the other fails there rather than on somebody's org. The restriction outlived its reason by three days and named this item as the fix locus while doing it. **Confirm the kind resolves before rewriting a citation**, which is one command per kind and is the standing rule rather than a concession to this history: a citation is healed to a form that has been observed to answer, never to one the table says ought to.

*Measured 2026-10-09 on a business-site project (row 29): 1.76.0 took the ui anchor from 1 in two files to 2 in four, `design-evaluator`'s Check could no longer pass, and only a cold probe found it.*

### `references/procedures/audit/step-5g-edges.md`

#### Under `Step 5g — Reconcile the chain of command, and install the handoff check-in`

Reported 2026-09-07 from a live org whose `test-engineer` reported to `platform-engineer` on disk while the tree drew `platform-engineer` with no reports. *The handoff-clause install stood here and is REMOVED (2026-09-09). It ran `wf-handoff --wire --execute`, and the simplification release deleted that script — so this step instructed every run to execute a command that does not exist, recorded state in a `.handoff-wired.json` nothing writes, and named a reversal nothing can perform. Its rule's spec file, `handoff.md`, went with it. **A rule whose spec, producer and reversal are all gone is not a weakened rule; it is a step that fails on every run** — found by the collision sweep, which asked which invariants cite a spec that no longer ships.*

*`INV-HANDOFF` was printed here beside it until 2026-09-09 and is removed with the step that produced it — a counted line whose producer had been deleted reports a measurement nobody took.*

### `references/procedures/audit/step-5h-pre-simplification-heal.md`

#### Under `Step 5h — Heal an org built under the pre-simplification shape`

MEASURED 2026-09-09 on this repository: `.claude/settings.local.json` held **15 registrations for 9 scripts**, six of them written twice — once against `~/.claude/skills/workforce/bin/` and once against `~/.claude-second/skills/workforce/bin/`. The harness dedupes on the literal command string, so two spellings of one script are two hooks and **both execute**; `wf-standing-request` was observably injecting its block twice into every prompt.

***This sentence used to read `.claude/workforce/**`, whole, and that is why nothing has ever reaped a run directory. Records and scratch live in the same tree and the prohibition swept both in. MEASURED 2026-09-10 on an apps project: **236 run directories, 298 MB, 846 markdown files, the oldest from August**, with nothing in any procedure authorized to look at them — and they were the source of that org's only hard `verify` failure, because the sacred-block scan read a finished run's report as live doctrine. **Report the count and the total size in the Execution Summary, always** — a number nobody prints is how 236 of these accumulated unnoticed.

A run directory can hold quoted sacred spans — the measured case had them in a report — so a target is staged through Step 6-S with its **T2 extraction blocking**, exactly as any other removal target, and Step 6c unlinks it.

### `references/procedures/audit/step-6-e-evaluator-seed.md`

#### Under `Step 6-E — Seed evaluator additions and refresh the house rules`

The evaluator wiring in Step 4 is a DESIGN decision; **this is where the writes happen**, and until this step existed they did not — the append that carries the evaluator skill's own `skills/<evaluator>/references/additions.md` into an installed catalog was prose-only, performed by whoever ran the audit and remembered. `code-evaluator` is the proof: its own additions sat unseeded from 2026-08-06 to 2026-08-25 while its anchor reported the gap every run.

### `references/procedures/audit/step-6-execute.md`

#### Under `Step 6 — Execute`

This paragraph read "which is why `/org` is materialized by its generator rather than copied at Step 0.3" — so creation was owed to an `org index` that is itself a procedure a run performs by reading prose, at the far end of a long execution phase. **MEASURED 2026-09-11: a two-hour audit on a fresh remote project reached Step 6 and `/org` was never written, and every exit code in the run was 0. Step 0.3 now runs `wf-companion --execute`, which creates it from the same canonical span this step refreshes; by the time `org index` runs, `/org` exists and this step is a refresh with a NOOP path.

#### Under `Why the slots sit where they do`

It was added here because the gate was templated and no procedure wrote it; the 2026-08-05 directive then made writing it wrong, and **this Order line kept naming it for a day** — so the step that evacuates `CLAUDE.md` sat eight tokens after the step that wrote ten lines into it, and on an already-evacuated project it would have put the file back on every run. The three rules it carried were already `operating-principles` items 1–4, which is preloaded into every employee.

**Two run-scoped artifacts had readers and no writer**, both found 2026-08-03 by the producer check in `bin/check`:

*`sweep` opened with "Read `.claude/workforce/.current-run`" and **no procedure created it**. The file existed in the one real project because that run happened to write it, so the gap was invisible in practice and total in the specification: a fresh org would have had a resumable sweep pointed at a file that was never made. The index had the same shape — named by three readers, produced by none.*

*`.current-run` was then written "before the first conversion", so a re-audit that converted nothing left it naming an older run, and the house-rules stamp carried that id. MEASURED 2026-10-29 on an apps project (DEF-Q-24 (c)): `run audit-20260911T152332Z` stamped by `audit-20261029T184052Z`. `wf-upstream.current_run` now takes the newer of the pointer and the newest `work/audit-*` directory, so a pointer an older release left stale reads correctly without a re-audit.*

*The Source read `recommended default (first run)` until 2026-11-05, when the shipped default and the recommendation became two models on creative-visual and the advisor. They are one model again on every object since 2026-12-21; the Source keeps the first-run label.*

### `references/procedures/audit/step-6-f-evaluator-retire.md`

#### Under `Step 6-F — Retire the project's evaluator copies`

(Five until 2026-11-10; `image-eval` was removed then, so a project's own `image-eval` is not a copy of anything shipped and this step never touches it.

**Duplicated registrations are their own finding** — a business-site project carried `chain-image-eval.sh` twice on `PostToolUse` before this step existed, which is the double activation this migration exists to end rather than to create.

### `references/procedures/audit/step-6-g-pin-guard-retired.md`

#### Under `Step 6-G — RETIRED, and the retirement is now PERFORMED (the git pre-commit pin guard)`

MEASURED 2026-10-10 across one workstation's projects: four repositories still had `core.hooksPath = .claude/workforce/git-hooks` and a frozen 48 KB copy of the retired script running on every commit — in one of them rewriting manifests inside gitignored directories and re-adding an npm entry to `.github/dependabot.yml` each time the user removed it.

*Found 2026-09-09 by `wf-live`, which reads the tree and reports where a live procedure names something that is not there. The simplification release reported healing 171 dangling references across 31 files and missed four, of which this was one: an audit step that would have told every host to run a command that does not exist.*

### `references/procedures/audit/step-6-h-hooks.md`

#### Under `Step 6-H — Wire the shipped hooks (the heal path)`

*Added 2026-09-07. Step 6-G has read "this sits alongside the settings-hook wiring of the same run" since it was written, and **no step performed that wiring** — the phrase pointed at a sibling that did not exist. Step 6 of `audit.md`, as it then stood, named `! wf-settings-apply --wire-hook <name>` only as the ONE classifier-refused write a run may surface, which is a remedy for a blocked write, not a path a mechanism arrives by.*

This sentence said it selected `Plain Speak` until 2026-09-11, and that style was retired in the simplification release and is pruned by the installer — so the step named a write the producer had stopped performing.

### `references/procedures/audit/step-6-m-model-pins.md`

#### Under `Step 6-M — Reconcile every model pin to its lane (every audit)`

A `model:` line used to move only with a changed cell, and a re-audit offers the recorded value as `(current)`, so a pin no answer reached survived every run. MEASURED 2026-10-14: this distribution's own code employee ran ~57M tokens in two weeks on the code pick its lane had left three weeks earlier, and four more projects carried the same stale pin, one inside a skill-bundled agent no step read.

### `references/procedures/audit/step-6-s-reduce-and-stage.md`

#### Under `Conversions REDUCE — this is the step, and it runs unasked`

*Added 2026-09-05. `## Interface` had been required of every reduced skill since 2026-08-04 and checked by `procedures/verify.md`, and **nothing in the distribution wrote one** — no shipped script contained the string and this step never named it, so no run following this procedure could produce it. MEASURED on a business-site project: 33 reduced skills, five audits, 33 without the section. A requirement with no producer is the defect this project records more than any other, and it is recorded here, in the step that should have carried the producer from the day the rule shipped.*

#### Under `Step 6-S — Stage the removal set (the step the sweep was reading and nobody was writing)`

*Added 2026-08-06. `conversion-taxonomy.md` decided the removals and never named the journal; this Order line never named a step that wrote one. Measured on a business-site project over three consecutive audits: `skill-builder` dispositioned* **removed entirely**, *`.claude/skills/skill-builder/` on disk, **zero journal rows naming it**, and `INV-SUCCESSION sweep NOT executed — removal set is empty NOT UPHELD` printed every run. The gap was invisible from either end — the disposition was right, the sweep was right to refuse an unstaged deletion, and no file owned the space between them.*

### `references/procedures/audit/step-6a-canary-reattempt.md`

#### Under `Step 6a — Canary re-attempt (the step that keeps DEGRADED from leaving the run)`

*Added 2026-08-04. Step 4b ran the canary at the one moment it could not succeed, and Step 7 queued three rows — `verify`, the fixture sweep, and `amend` — asking the user to finish in another session what a second attempt would have closed here. The record of that decision is directly overhead at Step 7: "Found 2026-08-03 by being asked whether one audit run does all of this in one session. **It was asked, and the answer was to queue the rows more carefully rather than to attempt the measurement again. Rows 1, 2, and 3 of a business-site project's `deferred.md` are all this one gap.*

### `references/procedures/audit/step-6b-discharge.md`

#### Under `Step 6b — Discharge the queue (before the sweep, because it is what unblocks it)`

*Added 2026-08-05. The pass catalog shipped with detection wired into Step 1b and nothing consuming it at 6b — findings printed and stopped. That is the same handing-back the queue exists to make visible, arriving through a new door.*

### `references/procedures/audit/step-6c-sweep.md`

#### Under `Step 6c — The sweep (the only step that deletes)`

*Added 2026-08-07. This step was gated at both ends and counted at neither: row 19 proved the removal set got written, the preconditions below proved a deletion would be safe, and **nothing counted whether one happened. Measured that day — a run staged the superseded generator, hashed its undo, wrote "the sweep is now unblocked", and stopped, citing the invocation's wording. Every invariant it printed was UPHELD.*

*Stated 2026-08-03. The two lists differed with no explanation, and `verify.md` § Detection vs treatment already warns what that produces: "five surfaces each carrying their own copy of the same rule is five copies that drift apart. A reader comparing them could only conclude one was missing a check.*

*This read "recorded and hashed **in the journal**" until 2026-08-03, which is a gate reading the journal to check a claim the journal makes about itself. Measured the same day on an apps project: row 101 marked `skill-builder` at T7, status COMMITTED, `prior-sha` reading `see .orig`, and **zero `.orig` files on disk**. A pointer is not a hash and cannot be compared against anything. **The sweep is the only command that deletes and `.orig` is its only single-file undo**, so the one precondition standing between a deletion and an unrecoverable one could not tell an undo that existed from a sentence saying one did.*

#### Under `After the sweep`

*Added 2026-09-14. A peer host swept `skill-builder` on 2026-08-10, and four audits later seven live instructions still named it: two hook messages, three paths into its deleted `references/`, and a `SKILL.md` naming one of its commands. This section already required the rewrite, but nothing counted what survived, and `--dead-scripts` and `wf-conform` read clean on every run.*

Measured on a sandbox reduction of `invest`, 2026-08-01: the reduced skill kept *"See § News Gather"* — a section that had just become handbook content, in a paragraph that itself correctly stayed as `MECHANISM`.

**Measured on the first sweep ever run: removing ONE `SKILL.md` left 16 surviving files naming the removed command.

### `references/procedures/audit/step-6p-prune.md`

#### Under `Step 6p — Curate, then prune`

*Measured 2026-12-04 on one project: 878 run folders, 14,504 files, 2.0 GB under `work/`, 11,176 of them tracked by git, and reads of those folders returned 321 MB of the 940 MB of tool results in its sessions.*

### `references/procedures/audit/step-7-close.md`

#### Under `Step 7 — Close`

*The user's own words on being handed that report: **"'Two things I did not do' is a 'deferred' action
which I explicitly told you to optimize and find solutions for automatically without user input."** The
rule they are invoking is already in this distribution — a gate may refuse an ACT, it may never defer a
RUN — and it had been applied to the queue and never to the report that closes over it.*

*Measured 2026-08-03, second real audit. `dispositions.md` and `deferred.md` were written because they had been fixed that morning; **every counted line in the report was printed and lost** — `INV-DIRECTIVES`, `INV-EMBEDDED`, `INV-BACKUP`, `EDGES`, `CATALOGS`, `DIRECT`, the Budget Receipt, the Execution Summary. Zero files on the target contained any of them afterward.*

**This is the fourth defect of one shape**, and the previous three were closed the same day: work computed correctly, reported honestly, and given no durable home.

On that run 13 directive files were extracted and the number saying so is gone, so the completeness of the extraction is now unverifiable from the tree — for exactly the population the gate exists to protect.

#### Under `BLOCKING — the closing report carries NO "what I did not do" section`

*Added 2026-08-20 after two runs handed the length back — one as an optional "want me to take these on?" list at the close, one as a Leave-as-is / Trim-under-150 picker mid-run. Both are the deferment queue the 2026-08-10 directive forbids, and Trim is a directive-one violation on top of it.*

*Added 2026-08-08. A run on an apps project closed with a section titled "The one thing you need to do" that pasted a `hooks` block, named `/workforce verify` and "a later `/workforce audit`", and deferred the CLAUDE.md evacuation behind all three — every gesture a hand-back the gates above already forbid in prose, reassembled because none of them named the paste-block or the homework-chain by shape. The user's words on it: the deferral is "a 'deferred' action which I explicitly told you to optimize and find solutions for automatically without user input."*

*Added 2026-08-07. The section rule was written against a heading, and the next run wrote a paragraph.*

*Added 2026-08-03. The `PASS (on record)` row above requires that file, and **nothing in this project ever wrote it** — `verify` prints the row and says explicitly that it reports the fix rather than applying it, and `amend` clears the marks once the file exists. So a canary could pass on every run forever and the next run would still have to re-measure, because the only durable record of the measurement was a paragraph in a report. A fact measured and not written down is a fact this project does not have.*

#### Under `The another-repository rows LEAVE — `wf-upstream`, run in the same step that writes them`

*Added 2026-09-25. The carve-out that lets an other-repository row survive also names its own gap — "the closing mechanism was a person noticing the paragraph and opening a session by hand", which `deferred.md` calls **a rule with a reader and no producer**. MEASURED on a course project the same day: seven surviving rows, every one a workforce defect, THREE of them carried through three or more audits. Row 7 — no shipped script writes the `WF-HOUSE-RULES` region — was re-verified and re-filed on 2026-08-20, 2026-09-14 and 2026-09-25, and the third run wrote the region by hand rather than file it a fourth time. Nothing on the workforce side had ever read any of it.*

*A third row — the `wf-canary-*` fixtures left in the user's `.claude/agents/` — was dropped 2026-09-15: the canary writes no agent file, so there is nothing to sweep.*

*Rewritten 2026-08-04. These three were queued unconditionally, and the note that stood here read: "Found 2026-08-03 by being asked whether one audit run does all of this in one session. **The question was the right one and the answer was the wrong shape** — it improved the bookkeeping of work being postponed instead of attempting the measurement a second time. All three rows in a business-site project's `deferred.md` were this, and every one of them would have been discharged by Step 6a.*

*Measured 2026-08-03, first real audit. The canary returned `UNAVAILABLE`, the closing report printed the line above correctly — and **no `deferred.md` was written at all**, so the only record of the follow-up was a sentence in a chart the user would have to re-read. Four `wf-*` fixtures were left in their agent roster with nothing tracking their removal, which is precisely what `staging.md` refuses to do to somebody else's project. `deferred.md` exists because "a backlog reported only by the command that created a row is invisible to a user who runs a different one" — and this run reported one and created no row.*

*Measured 2026-09-03 on this project: a records agent hit its 40-turn limit mid-run, was resumed, and finished correctly — and no artifact anywhere shows that it happened. An audit telemetry file promised "always on" was written by no run; withdrawn 2026-12-21.*

*Measured 2026-08-03, first real audit: at least five spawns, **zero edge files**. The rule had been stated in the Chain-of-Command Gate since the beginning and nothing wrote one, so the org chart's only mechanical backstop had never once run. Recording is now part of the dispatch act rather than a separate obligation, and this line is what shows whether that held.*

### `references/audit-setup.md`

#### Under `The question budget — one slot, and it is a ceiling`

*Moved off the model call 2026-08-04, for a hard reason and a soft one. **Hard: `AskUserQuestion` accepts at most FOUR objects per call, and the model budget declared five. It could not render as specified, and what a user actually saw was a model budget shaped differently from the effort budget beside it — which is how this was noticed. **Soft: the two budgets must offer the SAME categories. With the advisor among them they never could, because the advisor has no effort object and never will (§ Step 0.4a).

The only sanctioned addition is **charter-first** (asked inline here, not by a command — *there is no `procedures/charter.md` and this line cited one until 2026-09-10*): a bare directory has no evidence to read, so the charter comes from the user.

#### Under `Rendering the calls — one per message, in the table's order`

*Written 2026-09-15 from a customer audit (`audit-20260915T180847Z`, workforce 1.59.1, a cPanel host): the run issued the calls in spec order but put backup, model A and model B in one message and the two effort calls in another, and the answers came back last-first — model B, model A, backup, then effort B, effort A. So the user walked the setup backwards. That the host presents one message's calls newest-first is INFERRED from those answer timestamps, not seen on screen (`platform.md` fact 26).*

#### Under `What "pre-selected" means on screen — a label, never a position`

*The case was left undecided until 2026-09-15, and the customer run above improvised it: the advisor's recorded model, one the pool had since replaced, rendered FIRST as `(current)` and the cheapest pool model was dropped.*

MEASURED 2026-09-17 by `nc-audit`: a full six-question setup returned `INV-BUDGET rendered 6 of 6 owed · 6 messages · in order`. Every recorded value was IN the pool, so each of the six rendered as `(current · recommended)` and this branch was never entered. So the 2026-11-09 retirement of `claude-fable-5-1` arrives here as `claude-fable-5-2`, an in-pool value, not as this row.

#### Under `Step 0.01 — The RUN ORDER: capture the ask verbatim, resolve the root, echo both`

Flags, modes, and dates go through verbatim"**, and until 2026-09-11 no gate received them. So the words landed in the run's own context as ambient instruction, reached no sub-process, and were resolved by judgment with nothing carrying them anywhere.

#### Under `The root is RESOLVED ONCE and never re-derived`

*MEASURED 2026-09-11: an audit invoked from a user's home with a focus on two directories created `~/verify-leads-ops` — a directory holding nothing but `.claude` — and wrote the entire company there. Neither focus directory was inside it. The org was correct, complete, and reachable from nowhere the user worked.

#### Under `Constraints are FORWARDED, not merely honored here`

*MEASURED, reported by the user 2026-09-11: an audit ran their project's e2e suite and wrote junk rows into a live database.

#### Under `Step 0 — Consent  (question 1 of 6)`

*An earlier design made invocation the consent and asked nothing, on the reasoning that the command name is unambiguous and the backup protects what a question would have protected. Superseded 2026-08-01 by user directive. The prior reasoning is recorded here rather than deleted, because the cost it names is real and is now paid deliberately: two of the six questions are gates rather than settings.*

#### Under `Every writing gate declares its `--review` behavior`

Steps 1b and 3b carry that carve-out explicitly, and a pass that found them fixed both — **in `audit.md`, while the writing gates live here**, so Step 0.2 and Step 0.6 kept writing under a mode whose whole promise is that it does not. Step 0.6 wrote agent fixtures into the user's `.claude/agents/` until 2026-09-15, which was the worst version of it: a preview that registers files.

#### Under `How every question is worded — plain language, no exceptions`

*The banned-word list and the wider rule lived in `plain-output.md`, which the simplification release deleted on 2026-09-09 along with the two guards that enforced it. What survives is the table below and the paragraph above it: concrete, local to the six questions this file owns, and checkable by reading them. The rule that governed every reply is gone by the user's own instruction — this is the part that was never about a word list.*

**Plain is not the same as loose, and the first draft of the consent question proved it. It said *"Where one of your existing skills is really just one job, it becomes an agent and the old skill is removed"* — readable, and wrong about the common case.

*Added 2026-08-03 after the first real run. The backup question rendered as **"Archive the tree before anything is written?"** with an option reading **"Costs the sweep: conversions downgrade to register-the-employee-and-leave-the-skill — two live paths for one job instead of one. Every word of that is accurate and it is unanswerable by the person being asked. **No question wording was specified anywhere**, so each question was composed from procedure prose written for agents, and the register came with it. Specifying the words is the fix; a rule about tone would not have been.*

#### Under `Step 0.2 — Backup  (question 2 of 6)`

*An earlier design took the backup unconditionally, with no offer to decline, on the reasoning that a backup you can decline is a backup that will be declined on the run that needed it. Superseded 2026-08-01 by user directive; the risk it names is answered by pricing the decline in the question and degrading the run rather than by removing the choice.*

#### Under `Step 0.3 — Companion skills`

*Corrected 2026-09-16: this step still listed the evaluators as written from `references/evaluators.md` and said "there is no `workforce/skills/`", contradicting § `INV-COMPANIONS` below and Step 6-F since 1.52.0 (DEF-Q-18).*

*Added 2026-09-11, and it is the fix for the defect this whole gate was already written against. The gate's prose was correct and complete; the two mechanisms that touched the path both declined the absent case — `wf-companion` said "ABSENT is not this script's job to fix. Step 0.3 materializes companions" and returned 0, and `wf-conform` only COUNTED. Step 0.3 is prose, so absence had ZERO owners rather than the two the refusal was avoiding. **MEASURED on a remote host: a two-hour `audit` on a fresh project finished with no `.claude/skills/org/SKILL.md` and nothing in the run said so.*

*Corrected 2026-09-11: this demanded all six project-local, so a correctly-audited project failed the row naming three evaluators the same audit had just removed — and a row red on every healthy tree is a row nobody reads, which is how an absent `/org` arrived as a fourth name nobody looked at.

#### Under `Three states, not two — and the third is the common one`

Measured 2026-09-15 on a shop project: `## Layout` stays as written, and `## Schema` is appended stating the flat layout.

This is claude-enforcer's `DEC-2026-06-12-install-on-absence`: an all-coding project got no text evaluator because nothing declared a creative lane, and the audit *defended* the non-build. That defense was rejected.

#### Under `Step 0.4 — Model budget, effort budget`

The advisor was a fifth object on the model call until 2026-08-04 and the call could not render; it is now an object on the backup call (§ Step 0.2), where it belongs, because the advisor is not a lane.

#### Under `Step 0.4b — Model budget, Call B  (question 4 of 6 · 2 objects)`

*Until the simplification release this was emitted by `wf-model-budget`, a shipped script that made the derivation a pure function of the template. It was removed on the user's explicit marks (`changes/1.30.2.md`), so the rule is prose again and the reader performs the derivation. The history is kept because it is the reason the rule is worded this tightly:* the sole-source rule stood as prose alone until 2026-08-20, when a re-audit read the project's stale section and rendered the pool the template had since dropped — a superseded static shown as an option, the lower-cost IC static absent, and the analytical recommendation left undifferentiated rather than split by tier. A prose rule bites only the inputs a reader happens to read correctly, which is why the drift was inconsistent across projects.

`wf-budget-guard` was a `PreToolUse` hook on `AskUserQuestion` that blocked any picker whose options were not the emitter's, and it went with the emitters it read (`changes/1.30.2.md`). Measured 2026-09-02 on a v1.8.0 install: a re-audit of an apps project read the project's stale `## Model statics`, rendered the retired frontier pick as a static and the current pin as `(Recommended)`, and never ran the script — with this paragraph and two others in front of it. That measurement is why the gap is named here instead of being left for a reader to discover: this rule has failed against attentive readers before, and nothing now catches it when it does.

*Until 2026-11-05 this rule read "a first run defaults to the recommendation". From 2026-11-05 to 2026-12-21 the two differed on creative-visual and the advisor: `claude-fable-5-2` recommended, `claude-opus-5-5` the default, because the frontier model needs an account with access to it. The user's request of 2026-12-21 made every shipped default its recommendation, the advisor's included.*

#### Under `Step 0.4d — Effort budget, Call B  (question 6 of 6 · 2 objects)`

*Emitted by `wf-effort-budget` until the simplification release removed it on the user's explicit marks (`changes/1.30.2.md`). The model half of this budget was mechanised on 2026-08-20 and the effort half was left on prose, so it went on being reconstructed from a project's own file: a session rebuilding the budget questions reproduced the stale lane structure it found in an instantiated `org-config.md` (reported 2026-08-26).

**The pre-check cannot come from the Step 2 panel**, which has not run yet — this gate fires in setup and Step 2 designs the org later. An earlier form of this line claimed the panel's output as its source, and the ordering made that false (`procedures/audit/step-2-design.md` § Step 2).

#### Under `Which departments are in which lane is NOT a question`

**`INV-BUDGET` fails in BOTH directions, and it used to fail in only one. It read "every budget question rendered," which catches a *missing* question and is blind to an *extra* one — so the budget was a ceiling with a floor-only invariant.

*Added 2026-08-04, after a run asked a fifth question — "Are you migrating off claude-enforcer, or running both systems? — and held the org build on the answer. Three rules already forbade it: this ceiling, the § below that says this gate does not ask, and the user directive in `SKILL.md` that succession is not optional. None of the three was checkable, so all three were violated at once by a question that reads perfectly reasonable in isolation.*

#### Under `Step 0.6 — Tier-canary readiness (writes nothing)`

*Until 2026-09-15 it was named "Write the canary fixtures" and put five agent files into the user's `.claude/agents/`, where they sat in every session's agent menu; 1.30.2 removed the fixtures on the user's marks and left this gate describing them for three releases.

#### Under `Read the succession marker here, and name the lever`

*Violated 2026-08-04 by a run that asked "Are you migrating off claude-enforcer, or running both systems?", offered "Keep both — recommended" as option 1, and left the roster **designed but not built** pending the answer. Every clause above already existed. The question looked reasonable in isolation because the run had a genuine uncertainty — claude-enforcer had a recent commit — and the rule's answer to genuine uncertainty is **declare and report**, not ask.

#### Under `Name collisions — LIVE blocks, NAMESPACE advises, and they are different questions`

*Measured 2026-10-02 on a live host: `character-scanner` registered in both scopes with differing bytes, `wf-census` exit 2, and the project copy the one `text-eval/SKILL.md` requires — it emits the Verification Preamble the install's copy does not mention. The run halted on a state nothing in it was allowed to repair. Fourth instance of the class the three below record.

*Measured 2026-08-03. The first real target had five reported collisions and **zero real ones**: three were symlink aliases (`.claude/agents/x.md` → the in-skill file, same inode — the standard install pattern), and the other two were per-skill validator templates that no `subagent_type` ever names. Blocking on those would have halted the audit of a correctly configured project, and "fixing" them by renaming the user's working files would have written the census's bug into the target. **This project has now done that four times in its records and caught it every time by reproducing the count by hand first. The rule earned its place; follow it.*

#### Under `A FILE-PATH GRANT IS `Edit(path)` — never `Write(path)``

*Found because the harness said so out loud, on the run that had just written it. Both forms were emitted for the same path, so the capability was never actually missing — which is precisely why nothing else would have caught it.*

#### Under `BLOCKING — this command never ADDS or ENABLES an `env` key, and removes exactly one`

It is frequently written by an *installer*, not by a person: `claude-enforcer`'s `install` sets it unconditionally and its own `agents-teams.md` says so — *"The install script sets this automatically in `.claude/settings.local.json`. Found set in an apps project on 2026-08-03 and again in a business-site project on 2026-08-04, in both cases without the user knowing.

Two keys make this concrete on a real host: a business-site project carries the agent-teams flag in `.claude/settings.local.json` while `~/.claude/settings.json` carries the **spawn-depth key that `platform.md` fact 1 calls a *contract*** with the org's tier shape.

*Amended 2026-08-04. This section read "it is not touched … then stop — the environment is not this command's to change," and the run that followed it found the flag, wrote a correct paragraph about what it costs, and left the org running against a host that voids its ceilings. The deferral to the user was real but misplaced — the question "which system do you want running?" is precisely what `succession: declared` already answers.*

#### Under `Procedure — Step 0.8`

*This step said only "add only what is absent" until the 2026-08-03 mock audit found the ambiguity: on the target, `Agent` was absent from `.claude/settings.local.json` and present in `~/.claude/settings.json`, so the two readings give opposite writes. *The mock audit found this was the real risk: the target carries 282 narrowly-scoped `Bash(...)` rules and no blanket grant. Adding bare `Bash` removes nothing, so `0 removed` would print truthfully while the user's entire permissions posture was superseded by a wider rule.

#### Under `When a write is refused ABOVE the permissions layer`

MEASURED in a real run 2026-08-06: an agent already holding `Edit(<project>/**)` — a grant that covers the settings file exactly — had the write refused anyway, and escalating to the classifier's own allow-list was refused as the same category. Reproduced a second time 2026-08-06 (run `audit-20260807T002052Z`): the additive write below was blocked verbatim as *"denied by the Claude Code auto mode classifier … Blocked by classifier.

*This paragraph read "no shipped producer at all … its remedy today is the emitted copy-paste block" until 2026-08-08, when the producer was built (`bin/wf-settings-apply`) after three runs on an apps project closed by handing the user JSON. The punt named the fix and declined it; the fix is now the remedy.*

#### Under ``INV-SPAWN` — the line this gate owes`

*Written 2026-08-04, after the first real audit of a second project reported `UNAVAILABLE` from reading its own ambient instruction, with `EDGES 0 spawns this run` on the same page proving no attempt was made. The rule had been stated in four files since 2026-07-31 —`SKILL.md` rule 3b, `enforcement.md`, `staging.md` § UNAVAILABLE, and `verify.md` — and **only `verify` had a step that performed it. `audit` consumed the outcome and nothing produced it. The cost was the entire run: the design panel never convened, ten handbooks registered unprobed, thirty-five conversions deferred behind probes that were never attempted, and the sweep deferred behind those. Consumer named, producer assumed — the sixth of that shape, and the first to cost a whole audit.*
