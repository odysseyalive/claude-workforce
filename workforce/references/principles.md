# Principles

<!-- Enforcement: MEDIUM — the reasoning `SKILL.md`'s Core Principles compress. Read once. -->

`SKILL.md` states its principles in a paragraph each. This file explains the ones most often
violated by well-intentioned changes, and records what each one is defending against.

---

## 1. Measure, don't assume

**The rule:** platform behavior is established by canary, on the host, at a known harness version.
Documentation is a hypothesis.

**What it defends against:** on 2026-07-29, before any of this system existed, two documented claims
were measured. One held. One did not — and the falsified one had already been designed into a
*blocking* enforcement gate. Shipped, that gate would have refused valid handbooks for a reason that
is not true, and the refusal would have looked authoritative.

**How it shows up in the design:** `platform.md` splits MEASURED from DOCUMENTED and bars DOCUMENTED
facts from becoming blocking checks. Facts carry the harness version they were measured on and go
stale on upgrade. `staging.md` Phase C measures rather than asserts. Canary prompts say *"report only
what you actually observe; never infer from documentation"* — a canary that reasons from the docs
measures the docs.

**The failure it prevents is specific:** not being wrong, but being *confidently* wrong in a
mechanism that refuses other people's work.

---

## 2. Detection where prevention is impossible — and say so

**The rule:** where a mechanism cannot enforce, it detects, and no document describes it as enforced.

**What it defends against:** the chain of command is the clearest case. `Agent(agent_type)` allowlists
are ignored inside subagent definitions, and `permissions.deny` has no "agent X may not spawn agent Y"
axis. An employee *can* spawn a peer its handbook forbids. What exists is detection: every spawn logs
an edge, and `review` diffs observed edges against the chart.

**Why the wording is load-bearing.** A user who believes the org chart is a sandbox will design
against a guarantee that does not exist. So the chart header carries a mandatory verbatim line saying
prose is advisory, and any document describing the chain as *enforced*, *guaranteed*, *prevented*, or
*sandboxed* is a STOP.

**The general form:** an honest "this detects" is more useful than a comfortable "this prevents,"
because only the first tells you to go look.

---

## 3. Build for the next model

**The rule:** constants stated once; measurements stamped and expiring; prefer deleting to
accumulating.

**What it defends against:** guidance written for a past model's weakness is a live cost, paid on
every spawn, forever. Boris Cherny's account of deleting 80% of Claude Code's system prompt for a new
model generation is the reference point: *"every six months, delete your CLAUDE.md, delete your
skills, delete your hooks. See what the model does."*

**How it shows up:**

- **Constants live in exactly one file.** A tier-limit change should be a one-line edit, not a hunt
  through fifty files for every prose restatement of the old number. A restated constant is a
  `verify` finding — and this rule caught four restatements in this project's own files within an
  hour of being written, plus a fifth the next time the check ran.
- **`update` is a clean full replacement.** No user state lives in the skill directory, so there is
  no clobber risk to weigh against staying current. An update path people hesitate to run does not
  mitigate anything.
- **Removal is by measurement.** Delete handbook lines, re-run the evals, keep what earns its place.
  Ablation without measurement is vandalism. *This bullet called `ablate` "a first-class command";
  it never shipped a procedure (`SKILL.md` § Core Principles, 9(c) "Prefer deleting to accumulating"), so removal is done by hand, in the
  change that finds the guidance, with the evals re-run.*

---

## 4. Resolve from the documents before you escalate

**The rule:** a conflict, an apparent contradiction, or uncertainty about what you or a peer may
do is resolved by reading the authoritative sources — your own handbook, the relevant peer's
handbook, the org chart, the referenced doctrine — before you stop. The human is the last resort,
not the first.

**Read laterally before you rule a peer out.** No claim that another employee *cannot* do X without
having read that employee's handbook or the chart's capability line first. Reasoning from your own
scope-OUT to a conclusion about a peer's scope-IN is banned; the peer's scope-IN is a fact you
read, not one you infer.

**The directive is the tie-breaker.** A handbook directive that conflicts with your belief holds
unless you can quote the specific fact that overrides it — no contrary action on a hunch. This is
the same standard as blaming the reader: you may do so only if you can quote the forbidding line.

**Escalate with receipts, and a resolvable escalation is itself a defect.** A `QUESTION:` names the
exact sources consulted and why each failed to answer. An escalation whose answer sat in a source
the escalator could read is recorded as a defect, the accountability a wrong answer carries.

**The receiver verifies before acting or forwarding.** A lead or the CEO receiving an escalation
does not re-dispatch it or hand it to the human on its word; it first confirms the receipts, or does
the one-hop read the escalator skipped.

**The balance this keeps — it is not "never escalate".** A genuinely unresolvable conflict — sources
that truly conflict, or a question no accessible document answers — still escalates, with its
receipts. The goal is correct resolution, not the suppression of escalation. Over-escalating and
acting contrary without grounds are one defect seen from two sides, and this rule guards both.

**What it defends against:** on 2026-08-24 a lead hit a task it could not do itself and escalated to
the CEO the claim that a peer could not do it either — false, and answerable by reading that peer's
handbook. The CEO nearly acted on the escalation before verifying it. An escalation acted on without
verification launders the escalator's mistake into a real dispatch, and pulls the human in to
adjudicate a non-problem the documents already settle.

---

## 5. What a record keeps

Every file an employee preloads is paid for on every spawn, so what a record holds decides what the
whole org pays.

### Keep what does the next job

**The rule:** a record keeps what a crew member needs to do the next job: the rule, the item's data
in its home record, and the decision as one line with a pointer to its source. The conversation that
produced it is dropped once the job closes. A record holds only its current version and appends no
edit history of its own. Old versions live in git where the file is tracked, and in the audit's
backup where it is not.

### One home per entity

**The rule:** an entity's details (an actor, a prop, a location) live only in its home record. Every
other file names it by id. Removing an entity means editing its home record plus the references a
grep for its id finds.

### Trim by form

**The rule:** what stays is decided by form, never by how often a rule fires. A rule stays while it
is true and changes what an agent does next time, in any setting; when it is refined, it is
rewritten in place. What goes is the path to the rule: chained quotes, dates, back-and-forth,
superseded versions still narrated, case-specific names, and the same quote in several files. The
same form test applies to handbooks: a trim removes narrative and history, never procedure that
works.

**What it defends against:** a constitution that grows by one entry per case and never shrinks.
Every case decided once was routed into the principles, the only way out was promotion on a third
firing, and nothing set an entry's form or length. On one staffed org the preloaded constitution
reached 71 KB, a quarter of it quotes, with one entry 10 KB of dated decisions, some about single
actors, and removing two actors touched about 400 files because their details were copied inline.
Frequency cannot be the cut, because a rule that rarely fires can be the one that matters most.

**How it shows up:** `procedures/principles.md` § Entry shape sets the entry's form and length, and
a trim there is proposed to the user, never automatic. `procedures/defect.md`'s `PRINCIPLE`
disposition writes the general rule and keeps the case in the DEF. Audit lists what fails this
section as trim findings.

---

## The two failure modes this project cares about most

Everything above reduces to avoiding these:

**Something that reads as success while doing nothing.** A tier past the depth limit that collapses
silently. A frontmatter key that is ignored because it was misspelled. A handbook whose registration
was written through a symlink. A backup that flattened every symlink it was protecting. A setup
question that was never asked. In each case the report says fine and the system is not.

**A document that promises a guarantee the runtime will not keep.** Chain of command described as
enforced. A probe described as verifying frontmatter it cannot see. A gate blocking on a documented
behavior that does not hold.

The first is why so much of this system reports rather than assumes. The second is why the wording
rules are gates rather than style preferences.
