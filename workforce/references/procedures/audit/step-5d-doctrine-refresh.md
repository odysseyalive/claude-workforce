# audit — Step 5d: doctrine-refresh

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session. Its shipped deltas are never handed to a Lead.
- **Reads:** the chart header's `workforce-version:`, the installed `references/version.md`,
  `wf-changes --from <chart stamp> --heal-only`, each governed handbook's ORG-RECORD stamp,
  `handbook-templates.md`, `evaluators.md`, and `wf-conform`'s rows (`INV-CATREAD`, `design
  direction:`, the catalog-pin rows).
- **Writes:** governed handbooks' contract sections (items 2, 2c, 2d, 2e), their frontmatter (item
  2b, and `wf-web-grant --execute`), the restored image corpus where item 2c owes it
  (`wf-catalog --restore-retired image --execute`), `workforce-version:` and `handbook-version:`
  (`wf-stamp --versions --execute`), and any measured floor (`wf-stamp --floor`).
- **Waits for:** Step 5c, and every outstanding unit that writes a file this step writes, until it hands back (`procedures/audit.md` § Who runs what).
- **Runs beside it:** Step 1's early dispatches.
- **Asks the user:** nothing. A chart stamp newer than the install stops the refresh, and the step
  reports both numbers.
- **Owes the release gate:** item 3 names the probes of Step 5's change set. The list is every
  handbook Steps 5c, 5d, 5e, 5g or 5h edited, one probe each, dispatched in waves once Step 5h has run
  and before Step 5-STAMP. In a run that can spawn, every carried-in `UNRELEASED` handbook is on it
  too (item 3). The main session dispatches each probe except one whose handbook a Lead
  amended at Step 5c: that Lead's second unit runs it (`step-5c-recruit-remediate.md`).
- **Settled here:**
  - Steps 5e and 5g are on item 3's list because a change set is every edit made since the last
    probe, and only the record lines `staging.md` § Phase B names open none. ORG-RECORD's
    `direct-reports` is not among those lines.
  - A handbook Step 5 or Step 5c hired is on the list only if a later Step 5 step edited it after
    its pre-registration probe.
  - Step 5c's `wf-stamp --amended` bumps `handbook-version:` only (`amend.md` Step 5). A handbook
    5c amended still carries its old `workforce-version:` at item 1 and is refresh-due on it. Items
    2c and 2d read the citation, never the stamp, so they reach it either way.
  - "Contract sections" in item 2 are the sections and lines item 2 itself names: `## Reporting`,
    `## Guardrails`, `## Sources`, a delegating handbook's completeness contract, PLAN-READINESS
    and REQUEST-forwarding lines, a CEO's verification step (4), and the `## Procedure` step and
    `## Probe` rows the ledger consult adds. Role-specific judgment is never one.

---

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
   into the grounding library, the core left reading it on demand, down to the line count `wf-conform`'s
   length row names (the ceiling, or for an IC that cannot reach it, its reachable floor) — and Step 7 forbids handing that back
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
   Release Gate (`SKILL.md`) rule 6). The list is every handbook Steps 5c, 5d, 5e, 5g or 5h edited, one probe each
   (`staging.md` § Phase B, one probe per change set), and it goes out once Step 5h has run, before
   Step 5-STAMP. **In a run that can spawn, every carried-in `UNRELEASED` handbook is on the list
   too:** an `amended` record with no release from an earlier run, one an earlier DEGRADED run
   restamped included. `"$WF/bin/wf-stamp" --root <root>` in report mode lists each as
   `! UNRELEASED <name>`, and nothing else probes it. **So is every handbook `wf-due` names as
   not released** (`NOT-RELEASED`, `NOT-PROBED`), the reason that sent this run here. A handbook that cannot be
   probed is handled by the rule "One handbook that cannot be probed" (`step-5-stamp.md`, Settled
   here). Every `+ versioned` line
   `--versions --execute` printed is on it, and so is each handbook those steps edited that it
   printed as `= current`. **`wf-stamp`'s `unreleased` count is
   not this list and never stands in for it.** `--versions` records its write in the stamp ledger
   as `versioned`, and `unreleased` counts only amendments recorded with `--amended <AMD record>`
   (`procedures/amend.md` Step 5) that no `--released` has closed. It therefore reads 0 after this
   item whether or not a single re-probe ran. The re-probes are full, and they go out together in
   waves (`staging.md` § Phase B), never one after another.
4. **The between-audit detector is `wf-conform`'s advisory rows** (echo-back, version stamp) — this
   step is their fix, run where the fix is authorized. An advisory row is "reported, not blocking" so
   that pre-contract handbooks do not drown a `verify`; it is NEVER a license for an audit to report
   and move on. A detector ships with its fix (`SKILL.md` § Directives), and this step is the fix.
