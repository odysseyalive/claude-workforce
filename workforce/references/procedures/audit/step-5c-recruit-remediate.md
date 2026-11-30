# audit — Step 5c: recruit-remediate

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session. An amendment to an IC that reports to a Lead goes to that Lead as
  a unit (`procedures/audit.md` § Handing a unit to a Lead). A missing role is hired through `hire.md`.
  Under DEGRADED, a unit or authoring pass this step owes is a survivor-2 row, never done inline
  (`procedures/audit.md` § Who runs what).
- **Reads:** each role's dossier at `.claude/workforce/recruiting/<role-slug>.md`, written by the
  pass Step 1 dispatched or by one dispatched now for a role Step 2 added; each existing handbook;
  `recruiter.md`; `org-design.md`.
- **Writes:** amended handbooks, each with its `AMD` record; each new hire, through the full
  transaction; and the dossier of each pass dispatched now.
- **Waits for:** Step 5, and each dossier it reads. It waits here for a research pass still out.
- **Runs beside it:** research passes, re-probes in waves, and the Lead units it hands out.
- **Asks the user:** nothing. A role whose check cannot be named stays UNSTAFFED and is reported.
- **Owes the release gate:** a new hire is probed before its registration. An amended handbook
  joins Step 5's change set, which closes when Step 5h has run, so it is probed once, in Step 5's
  probe wave, before Step 5-STAMP (`step-5d-doctrine-refresh.md` item 3).
- **Settled here:** an amendment runs in two parts, because its handbook's one probe waits for
  Steps 5d, 5e, 5g and 5h. The first part runs now: `amend.md` Steps 1 through 5, which end with
  `wf-stamp --amended`, and it hands back with the probe owed. The second part runs in Step 5's
  probe wave, after Step 5h and before Step 5-STAMP: `amend.md` Steps 6 and 7, with the doctrine auditor dispatched in the same message as the
  re-probe. That re-probe is the handbook's one probe for all of Step 5's edits. For an IC with a
  Lead, the Lead runs both parts, as two units, and the main session leaves that handbook out of its
  own wave. For any other handbook the main session runs both parts. The main session does not
  write a handbook at Steps 5d, 5e, 5g or 5h while a first part on it is still out
  (`procedures/audit.md` § Who runs what). The keys, and a case where `amend.md` Step 4 requires the human, are
  settled in `procedures/audit.md` § Handing a unit to a Lead. A first part that comes back with a
  question a step settles is re-dispatched at once as `5c1-<ic>+a`, and the IC stays Lead-amended:
  the main session does not probe it. A first part that comes back with a question no step settles
  wrote nothing, so that handbook is no longer Lead-amended this run: the main session probes its
  5d, 5e, 5g and 5h edits in its own part of the wave. When that question is answered in Step 6b,
  the amendment is re-dispatched as one unit, `amend.md` Steps 1 to 7, labelled `5c-<ic>+a`. The
  two-part split exists only inside Step 5.
  - **The two-part split exists only for Step 5c's amendments.** A DEF opened by any re-probe,
    one in Step 5's wave included, runs as one unit: `amend.md` Steps 1 through 7. Who writes the DEF
    and who runs it is `procedures/audit.md` § Handing a unit to a Lead, "A failed re-probe".

---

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
it was dispatched at Step 1 (`step-1-survey.md` § Work that needs nothing a later step produces), and this item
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
is already authorized to make (`step-2-design.md` § When the evidence exceeds the cap — the evidence wins, loudly), and the
no-question rule there governs this too.

**3. The design critic is one instance of step 2 — and the evaluator-coverage half.** A department that
ships visual or UI output with **no design-evaluator path** gets the `ui-design` catalog
installed (on absence alone, Step 6-E in `step-6-e-evaluator-seed.md`, and `evaluators.md`) and the **design critic hired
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
