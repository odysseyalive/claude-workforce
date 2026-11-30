# audit — Step 5: ratify, then author

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session. It dispatches one plain-subagent author per handbook, through
  `handbook.md` under `hire.md` § Transaction Order, and one cold-read probe per handbook, in waves.
- **Reads:** the design from Steps 2 through 4, Step 4b's canary verdict, `hire.md`,
  `handbook.md`, and `staging.md` § Phase B.
- **Writes:** each author returns its draft. The main session registers each one at T5 to
  `.claude/agents/<name>.md`, writes the records the hire transaction owes, and writes each spawn's
  `.spawn` edge. Its own context holds the roster, the verdicts and the journal, never the drafts.
- **Waits for:** Step 4b.
- **Runs beside it:** the authoring and probe waves, under the concurrent cap; Step 1's early
  dispatches.
- **Asks the user:** nothing. There is no ratification question.
- **Owes the release gate:** every new handbook is probed before its T5 registration (`SKILL.md`
  Off-the-Street Release Gate), and a probe failure is fixed in this run. Its change set closes at
  that registration. A later Step 5c through 5h edit to it opens a new change set, probed in Step
  5's wave like any other (`staging.md` § Phase B), so nothing waits and no edit is probed twice. Where Step 0.9 measured
  spawning `UNAVAILABLE`, no author is dispatched and none works inline: each authoring is a
  survivor-2 row (`procedures/audit.md` § Who runs what). The main session marks every handbook
  Step 5 changes DEGRADED, and the mark names this run (`staging.md` § `UNAVAILABLE`); that mark
  records the probe each one owes. `SKILL.md` rule 3b's "registers" applies to a hire outside an
  audit.
- **Settled here:** the caller writes each probe's `.spawn` edge, immediately before the spawn
  (`procedures/audit.md` § Who runs what).

---

## Step 5 — Ratify, then author

**No ratification question.** The panel designs the org from evidence, and the audit builds it. The
closing report (Step 7) shows the full roster with the evidence cited for every role — the user sees
what was built and why, and `--review` is the path for seeing it before anything is written.

**The roster covers every department the evidence warrants — every one, with the minimum viable
headcount per department.** An audit that builds a fraction of the project teaches its first user to
distrust it.

**Under `succession: declared`, the closing report names every swept skill.** Setting the marker declares
an intent; the report is where the user sees what that turned out to mean — which skills were removed,
which still refused and under which rule, how many immutable blocks were extracted against how many
censused, and that `disband` reverses it.

### The dispatch brief states WHEN registration happens, and what the author may not touch

**BLOCKING — every authoring brief carries these three lines verbatim.** Reported 2026-08-05, and the
attribution was the brief rather than the agent:

> Your draft is registered to `.claude/agents/<name>.md` at T5, **while you may still be working**.
> That file appearing is the EXPECTED result of this run — it is not spurious, and it is not yours to
> remove. **NEVER delete or edit anything under `.claude/agents/`.** When you have returned your draft,
> stop editing: the registered bytes are the released ones.

**What happened without them.** An authoring agent outlived its own T5 registration, found
`.claude/agents/platform-lead.md` on disk, could not account for it, concluded it was spurious, and
**attempted to `rm` it**. The permission classifier refused and the file was intact and hash-verified —
so nothing was lost, and the only reason nothing was lost is that a layer outside this project said no.

**The brief said "I will register it" and never said WHEN.** An agent that outlives the registration
then has no way to recognise the result as expected. `SKILL.md` § Sacred-Directive Enforcement Gates, Failure-Attribution, is explicit
that the default subject is the document: the responsible lines could not be located in the brief, so the
attribution is DOCUMENT **by omission** and the cure is these lines, not a note about the agent.

**And the same omission produced the divergence below**: an author still editing after T5 is an author
who was never told that T5 had happened.

**BLOCKING — a dispatched author OWNS its handbook and its scratch until hand-back, and a retention
proof is only as good as the snapshot it is proved against.** Three lines, and the third is the one
that makes this a rule rather than a note. Reported 2026-09-17 as `DEF-Q-012` from a live Step 5d
split, measured twice in a single run:

> You have EXCLUSIVE ownership of `<handbook>` until you hand it back. Nobody else edits it while you
> hold it, and you edit no handbook but this one. Your scratch is
> `.claude/workforce/work/<run-id>/<employee>/` and nothing outside it is yours to write. Before you
> prove retention against a snapshot, confirm the snapshot is the right file:
> `grep -q '^name: <employee>$' <snapshot>` — a snapshot of ANOTHER handbook passes every containment
> check you can run against it.

**What happened without them, and neither failure lost a word — which is the point.** *(1)* Two split
authors each wrote `original.md` into the shared scratch ROOT rather than a private subdirectory, and
one then extracted the OTHER handbook's text into its grounding files. *(2)* The principal edited a
handbook while its author was mid-round, having read an idle `ListAgents` row as "finished" — the rule
directly below says liveness is confirmed by the returned artifact and never by a reachability
listing, and that rule governs concluding DEATH; it never said the listing is equally worthless for
concluding it is safe to TOUCH the file. Both were caught on read-back because both agents verified
rather than trusted, and both still produced duplicate relocations of two blocks into two grounding
files. **Residue is a defect in its own right** (`SKILL.md` § Directives, 2026-07-30), so "nothing was lost" does
not close either one.

**Why the snapshot guard is the load-bearing line.** A retention proof asks whether every line of the
before-text survives in the handbook plus its grounding library. Run against a snapshot of a DIFFERENT
handbook, that question is still well-formed and still answerable — it simply proves the wrong thing,
cleanly and with no error anywhere. A contaminated snapshot passes its own containment checks, so the
proof reports success in exactly the case it exists to catch. The `name:` frontmatter is the cheapest
thing that distinguishes them and it is mechanical, which is why it is a `grep` in the brief rather
than an instruction to be careful.

**Then author — BY DISPATCH, never inline.** One subagent authors one handbook and returns it, through
`handbook.md`, under the transaction order in `hire.md` § Transaction Order. Greenfield authors the whole
roster as a batch (`hire.md` § Initial roster); brownfield authors conversions and new hires together.
Under DEGRADED a handbook that cannot be dispatched for authoring is a survivor-2 row citing Step
0.9, never authored inline (`procedures/audit.md` § Who runs what). Every handbook is cold-read before its task completes; a probe failure is fixed in the same run, never
deferred. The probes are dispatched in waves, as `staging.md` § Phase B states for every probe of a run.

**During the authoring wave, a dispatched author's liveness is confirmed by the returned
handbook, never by a reachability listing** — the rule is stated canonically in
`references/staging.md` § Liveness is confirmed by the artifact. An empty or failed
`ListAgents` while authors are still mid-flight is NOT death: absent artifact → still working,
poll; present artifact → collect it, never re-dispatch. A re-dispatch needs the handbook
confirmed absent AND a POSITIVE death signal — never an empty list, which on a run that reaps
its own teammates (`step-6d-reap.md`) is teardown's EXPECTED result.

**The authoring context is not a shared resource, and a run that treats it as one will stop.** Each
subagent runs in **its own context window** and returns only its result
(`platform.md` **fact 19 — MEASURED 2026-08-04**: four handbooks authored in one wave put
**411,014 subagent tokens and 104 tool calls outside the caller**, 4 of 4 returned complete;
`measurements/2026-08-04-dispatched-authoring.md`). So N handbooks cost N spawns against the session cap and **do not accumulate
in the caller's window.** Authoring inline is what makes a large roster look impossible: the main context
holds every draft at once and runs out, exactly as predicted, from a constraint the platform does not
impose.

**The main context holds the roster, the returned verdicts, and the journal — never the drafts.** Run in
waves under the concurrency cap (`platform.md` fact 8), sequentially across waves; a sequential batch
draws only on the session total (the same fact).

**IF the authoring capacity of THIS context is ever the stated reason to stop, convert, or defer → STOP
and dispatch instead.** It is not a reason; it is the tell that authoring was about to be done in the
wrong place.

*Added 2026-08-04, after a run designed a 45-skill roster, expanded it to ~78 handbooks, and converted
**0 of 40 eligible** — reporting `INV-SUCCESSION … NOT UPHELD`, `INV-BATCH … DID NOT RUN` beside `cap 200
· spent 8 · headroom 192`, and telling the user to re-run in a new session. Its own account was exact:
"The spawn budget was never the constraint — 192 of 200 left. The authoring context was." **It had 192
authors available and wrote none of them.** This is `platform.md` fact 8's REPEAT OFFENDER pattern on a
third axis — first the org-design path, then the conversion path on the spawn cap, now the conversion
path on context — and the pattern is always the same: a capacity nobody measured becomes a gate that
defers a run.*
