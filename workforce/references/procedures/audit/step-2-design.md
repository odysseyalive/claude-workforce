# audit — Step 2: design the org

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session. It spawns the three-agent panel (domain reader,
  `headcount-skeptic`, premortem analyst) as plain subagents and writes each `.spawn` edge just
  before the spawn.
- **Reads:** all of Step 1's evidence, Step 1b's census, `references/org-design.md`,
  `org-config.md`, `org-config.template.md` § Creative, the descriptions `wf-model-lanes` prints,
  and Step 0.4's budget answers.
- **Writes:** the panel's briefs under `<run-dir>/`. Nothing else in the project: the departments,
  the roster, each role's check and each employee's lane are carried to Steps 4 and 5, and the cap
  decision is recorded in the chart at `org index`.
- **Waits for:** Steps 1, 1b and 1c.
- **Runs beside it:** Step 1's early dispatches. A role this step adds or renames gets its Step 5c
  research pass dispatched as soon as this step settles it.
- **Asks the user:** nothing. Evidence past the cap wins and is reported. An employee-override row is
  proposed in the report, never written and never asked.
- **Owes the release gate:** nothing.

---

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
