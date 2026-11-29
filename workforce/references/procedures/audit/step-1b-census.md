# audit — Step 1b: the registry census

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** both agent locations (`.claude/agents/` and `~/.claude/agents/`), every `AGENT.md`
  under `.claude/skills/**`, the `hooks` of both settings scopes, `CLAUDE.md`, and
  `.claude/workforce/pass-baseline.md`. It also reads Step 1's survey and Step 0.7's collision
  census.
- **Writes:** `.claude/workforce/.agents-symlink-manifest.txt` and `.claude/workforce/census.json`
  (`wf-census --manifest --json`), each `AUTO` pass's edit with its reversal artifact written first
  (`wf-apply --execute`), and `pass-baseline.md` (`wf-ratchet --capture`) once the findings have been
  acted on. Under `--review`, nothing.
- **Waits for:** Step 1. Exit 2 from `wf-census` aborts the run.
- **Runs beside it:** Step 1's early dispatches.
- **Asks the user:** nothing. A settings sub-write the classifier refuses goes out as one `!`
  command in Step 0.05's form (`passes.md` § The apply mechanism), and `INV-BUDGET` counts it as a
  hand-back.
- **Owes the release gate:** nothing. It amends no handbook.

---

## Step 1b — Registry census: agents and hooks (before anything is staged)

**Run the census; do not perform it by hand.**

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-census" \
  --root "${CLAUDE_PROJECT_DIR:-$PWD}" \
  --manifest "${CLAUDE_PROJECT_DIR}/.claude/workforce/.agents-symlink-manifest.txt" \
  --json     "${CLAUDE_PROJECT_DIR}/.claude/workforce/census.json"
```

Exit `0` is a clean census. Exit `2` is **blocking**: an unresolved name collision or a path it could
not read, and precondition 1(b) of the Atomic-or-Absent gate is not satisfied. **Under `--review`, pass
neither `--manifest` nor `--json`** — the run prints the census and writes nothing, which is the whole
of that mode's contract. This step and Step 3b were the two that used to contradict it.

**Then run the optimization passes** (`references/passes.md`). They read; none of them writes, in any
mode, so this is the same call under `--review` and under a live run:

```bash
"$WF/bin/wf-remainder" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --dead-scripts
```

Report the counted line **always, including the zeroes** — a detector that prints nothing on a clean
tree is indistinguishable from one that did not run:

```
dead scripts   2 unresolved · 1 misrouted · 1 not found in this tree
```

**`MISROUTED` and `UNRESOLVED` are different findings and are never merged.** A misrouted token names a
file that exists somewhere else in the tree: the file is real and the path is wrong, and it is a
finding. An unresolved one resolves nowhere, which on a real tree has meant *a correct reference to a
file in another repository* as often as a defect — measured 1 of 2 on the first run. **Neither is
repaired here.** `passes.md` § What a pass may do sets the verdict at `REPORT`, and a pass that rewrote
a correct sentence is not recoverable by re-running it.

A finding is carried into the closing report and, if it needs work this run cannot do, into
`deferred.md` with the rule that refused it. It never becomes an edit to a `SKILL.md` in this step.

**Then run the CLAUDE.md evacuation ledger** (`references/claude-md.md` § Evacuation). The user
directive is that `CLAUDE.md` is emptied into components and **deleted** — so this reports what is
still holding it open:

```bash
"$WF/bin/wf-claude-md" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --evacuate
```

Every `UNPLACED` line is direction that has reached no handbook, skill, script, hook, or the org
process, and **relocating it is work this run does** — Step 2 designs the org, Step 3 converts, and a
line naming employee behavior belongs in that employee's handbook. Exit `1` means the file may not be
deleted yet; that is a statement about the relocation, not about the file.

**Which destination a line belongs to is JUDGMENT and is decided here**, per the table in
`claude-md.md` § Evacuation. Whether it arrived is mechanical and is what the ledger computes.

**Then APPLY what can be applied. A detector that only reports is a flag, and a flag is not a fix** —
`passes.md` § Directives is a user directive on exactly this:

```bash
"$WF/bin/wf-apply" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute     # display without --execute
```

**Under `--review`, omit `--execute`** — it prints the exact edit by path and changes nothing, which is
that mode's whole contract.

Every `AUTO` pass applies here; every `REPORT` pass prints its findings **with the measured precision
that made it REPORT**. A pass declining to auto-apply owes the reader that number, and a `REPORT`
verdict with no measurement behind it is an unfinished pass, not a cautious one.

**A refusal is reported by name with the rule that refused it** — `PASS-DEAD-HOOK` refuses a dead hook
belonging to a skill under declared succession, because workforce **owes** that capability and removing
the registration would close the finding by breaching the conversion floor while the report reads clean.

Reversal artifacts are written **before** the edit, never after, so a crash between the two leaves a
restorable record rather than a silent deletion.

**Then ratchet the findings against the previous run:**

```bash
"$WF/bin/wf-ratchet" --root "${CLAUDE_PROJECT_DIR:-$PWD}"
```

Exit `1` is a **REGRESSION** — a finding that is new to the baseline whose pass already existed when
the baseline was captured. That is the one failing case, and it is repaired in this run or the reason
is recorded; it is never carried silently.

**A count is not the ratchet, and this is why.** `IMPROVED` and `CARRIED` are allowed. `INHERITED` — a
finding whose pass **did not exist** when the baseline was captured — is **not a regression**, because a
newly added pass flags artifacts that were already there. Keying on findings rather than totals is what
makes that distinguishable: two integers cannot tell *"fixed one, introduced one"* from *"nothing
changed"*, and on a real project `lint-baseline.txt` reads `errors=31 / warnings=60`, which is
compatible with both.

**Under `--review`, run it without `--capture`** — the comparison prints and nothing is written. A live
run writes `.claude/workforce/pass-baseline.md` with `--capture` **after** the findings have been acted
on, never before: capturing first records the defects as acceptable and the ratchet then protects them.

```bash
"$WF/bin/wf-ratchet" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --capture   # live runs only
```

**First run on a project has no baseline**, and it says so rather than reporting zero regressions. That
distinction is the whole difference between *"nothing got worse"* and *"nothing was compared"*.

**Why a script and not these paragraphs.** The counts below are `find`, `readlink`, `json.load`, and a
group-by. This project's own ledger count has been wrong three times — 24-vs-20, 27-vs-23, and an
"index claims 0" a wrong root manufactured — and **every time the hand count was the thing that was
wrong, not the target.** `conversion-taxonomy.md` already ships the rule: *"No count in this project is
hand-derived."* Until 2026-08-03 that sentence named a tool the manifest did not ship, and this step
hand-derived them anyway.

**The paragraphs below remain, and they are not redundant.** They state what the census *means* and
what a run does about each finding — the relation `invariants.md` has with its own checks. The script
decides; the text says what the decision is for. Neither is deleted for the other.

**Census BOTH agent locations, not just this project's.** Agents resolve from `.claude/agents/` *and*
`~/.claude/agents/`, identity comes solely from `name:`, and a collision resolves silently by
filesystem read order (`platform.md` fact 5). A project-scope employee shadowed by a same-named
personal agent is dispatched to and does the wrong job, with nothing reported.

**Then census the UNREGISTERED surface too — `AGENT.md` files under `.claude/skills/**`.** Those two
directories are where agents *resolve*; they are not where the names *live*. A skill-driven project keeps
its personas beside the skills that own them and registers a handful by symlink, so the resolving
directories can hold three entries while the real name surface holds dozens — and some of those names are
already duplicated across skills before this run touches anything. Since subfolders do not namespace
(fact 5), the duplicates are latent: harmless while unregistered, silently wrong the moment an ADOPT pass
registers either one.

So the manifest records all three populations, and **a name occupied anywhere in the union is occupied.**
Never register into one; rename per the collision rule below. A pre-existing duplicate is **reported with
every path and left alone** — it is the user's, it predates the audit, and repairing it is a behavior
change nobody asked for.

This is the class of finding `/doctor` covers for its own config — it warns when an MCP server is
"defined in multiple config scopes with different endpoints", when an entry is "overridden by a
higher-precedence scope", and on permission rules that are unreachable because something above them
already matched. **A definition that can never win is not a definition; it is a defect that looks like
configuration.** Report every cross-scope name collision with both paths and which one wins.

**`Write` to a symlinked path writes through to the target.** Registering an employee whose name
collides with a symlinked registration would silently overwrite a file inside a skill directory. So:
never write through a symlink; collisions resolve by renaming (`<dept>-<role>`); an unresolvable
collision **aborts the run**; dangling links and unregistered agent files are **reported, never
repaired** — registering an agent makes it model-invocable, a behavior change nobody asked for.

**Census the wired hooks in the same pass, from both settings scopes** (`scopes.md`). Per `hooks` entry:
the event, the matcher, the raw `command`, the path it resolves to, and whether that path lands **inside
a skill directory**. Step 3 joins its dispositions against that mapping.

A hook is wired to a path, never to a skill, so a skill's removal does not unwire its hooks — it turns
them into **dead wiring**: registered, pointing at nothing, non-blocking, and silently enforcing nothing
(`discovery.md` § Dead wiring). That is claude-enforcer's `protect-directives` defect inverted: there the
hook read a sidecar no procedure wrote (`enforcement.md` § Nothing ships dormant), here the registration outlives its
script. Both report clean while doing nothing.

**Criticality decides how loudly.** A hook whose silent absence is a correctness or safety failure —
one that blocks destruction of billable or irreplaceable data — is **load-bearing**, and a load-bearing
dead-wiring finding outranks every optimization finding in the report. Advisory dead wiring is ordinary
cleanup. The distinction is what makes the finding actionable instead of a broken-path list.

**Repair what is broken; record what you did.** The census reports; the passes it feeds
(`references/passes.md`) apply. A hook workforce did not write is still `audit`'s to fix during an
audit — **the backup is the authorization**, and no transaction begins without a verified one
(Atomic-or-Absent gate, precondition (a)).

*Amended 2026-08-05 by user directive (`SKILL.md` § Directives). This read "Report, never rewire… a
host's own hooks are not workforce's to manage", and it was the reservation that left `verify.md`
naming a remedy no step implemented, three dead registrations printing an error on every `Bash` call
for days, and a pass having to argue its own legality from behaviour-neutrality. **"There should be no
percieved reservations from making those changes during audit, period."** Ownership decides nothing
here; the backup does.*

Two things survive and are not reservations: a `<!-- origin: user | immutable: true -->` block is never
reworded — the file around it may still be edited or deleted once the block is extracted — and every
write reports what it changed, by path.
