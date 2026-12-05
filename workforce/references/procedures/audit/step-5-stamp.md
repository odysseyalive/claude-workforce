# audit — Step 5-STAMP: restamp what Step 5 amended

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session.
- **Reads:** every registered handbook, symlinked ones counted first, `.directives.sha`, the stamp
  ledger, `.claude/workforce/work/<run-id>` as the authority, and the run's Step 0.2 archive under
  `.claude-backups/` (Settled here).
- **Writes:** the `passages:` line of each handbook Step 5d refreshed (`wf-passages --record`),
  contract stamps (`wf-stamp --execute`, then `--restamp --authority`), and
  `.directives.sha` rows, mirrors and directive pins (`--directives --execute`, then `--restamp
  --authority`).
- **Waits for:** Step 5's probe wave: every probe of Step 5's change set returned, its edge closed
  `closed: <UTC> returned <VERDICT>` (which records each PASS, Settled here), and each DEF
  amendment such a verdict opened released by its own re-probe, HELD, or stopped under release-gate
  rule 5 with its ORG record filed (Settled here). It runs once for the whole of Step 5. It also waits for every outstanding unit that writes a file this step writes, until it hands back (`procedures/audit.md` § Who runs what).
- **Runs beside it:** Step 1's early dispatches.
- **Asks the user:** nothing.
- **Owes the release gate:** nothing. Its stamps and pins are records of text the run already
  changed (`staging.md` § Phase B). A MISMATCH on the final check's `INV-STAMP` that no excused
  class names blocks the sweep.
- **Settled here:**
  - **Each command's expected exit** (`wf-stamp`'s exit logic):
    1. `--execute --authority <run-dir>` writes first stamps. It exits 1 on any `MISMATCH` or
       `STAMP-REMOVED`, because it writes neither without `--restamp`, on any `UNRELEASED`
       handbook, and on any handbook it holds. That exit is read, never gating. The authority
       gates an `UNSTAMPED` or `PRE-FOLD` handbook this run moved, judged by content against the
       run's backup, exactly as command 2 gates a MISMATCH, in the same order and with the same
       release check (below): it is stamped only when nothing below holds it, and otherwise
       printed `~ held <name>` or `~ stopped <name>` and left unstamped.
       One the backup holds byte for byte was not this run's to gate and is stamped. With no
       backup every such handbook is gated.
    2. `--execute --restamp --authority <run-dir>` must exit 0. It reaches only what this run
       moved: a MISMATCH handbook whose copy in the run's backup already disagreed with its stamp
       is printed `~ pre-existing <name>` and left in place (Settled here). With no backup for the
       run it exits 2 and writes nothing. An audit's authority never stamps
       text no probe passed, so `wf-stamp` reads this run's verdicts with `wf-org-chart`'s parser,
       over the run directory alone: each closed `.spawn` edge, each `probe-verdicts` table, a
       `--released` citing a report under the run, and an EMP Release Record line naming
       `work/<run-id>/`. A `probe-<name>[_<n>]/OUTPUT.md` holds no verdict and only shows that a
       probe ran. It checks each MISMATCH handbook in this order, and the first that applies
       decides:
       1. an ORG record with `**Trigger:** split-proposal`, `**Status:**` `proposed` or
          `ratified`, naming it on its `**Affects:**` line, in this run or any earlier one:
          printed `~ stopped <name>` with that record. `declined`, `applied` and `reverted`
          release it. This test comes before the backup's `pre-existing` test, so a stopped
          handbook whose MISMATCH predates the run is `stopped`, never `pre-existing`;
       2. a probe edge of it with no `closed:` line: `~ held`, `held:pending`, whatever earlier
          verdicts say, because the open probe is its latest verdict;
       3. an `UNRELEASED` handbook that is not DEGRADED: `~ held`;
       4. a handbook whose latest verdict in this run is not exactly `PASS`: `~ held`;
       5. a handbook with no verdict in this run, unless it is DEGRADED and no probe of it ran in
          this run: `~ held`.

       Rule 5 counts amendments, two FAILs **on the same section**. Each `AMD` of the handbook
       since its latest closed split record counts once, by its own re-probe verdict: the one its
       `## Re-Release Gate` line records, or else the first settled verdict after it and before the
       next `AMD`. A `review` probe never counts, and verdicts from earlier runs do. When the last
       two `AMD`s' verdicts are FAIL or AMBIGUOUS on one section and no ORG record that is
       `proposed` or `ratified` names the handbook, it is `~ held`, `held:pending`, before any
       `held:HELD` reading and whether or not it has an `amended` record. The reason names the
       record rule 5 owes. Only `FAIL: ## <Heading>: <why>` names a section (`staging.md` § Phase
       B); a verdict that names none matches any section. A closed record restarts the count at its
       `**Closed:**` time, and one with no such line does not, which the reason says. Commands 1 and 2 each end with
       `LEFT UNSTAMPED under <run-dir>: held:HELD <n> (<names>) · held:UNAVAILABLE <n> (<names>) ·
       held:pending <n> (<names>) · stopped <n> (<names>) · pre-existing <n> (<names>) ·
       degraded <n> (<names>)`.
       `held:HELD` is a handbook whose latest verdict in this run is a FAIL or AMBIGUOUS, rule 5
       excluded, `held:UNAVAILABLE` one whose latest verdicts are all `UNAVAILABLE`, and
       `held:pending` anything else held: a probe still out, no verdict yet, a PASS not yet
       recorded as a release, or rule 5 with no ORG record filed. `degraded` names each
       handbook the command stamped under this run's DEGRADED mark with no verdict in the run.
       Every `UNRELEASED` handbook is in one class whatever its stamp reads: one whose stamp is
       `OK` is classed after the loop, `held:HELD`, `held:pending` or `degraded` by its state. An exit 1 whose only causes are excused rows (below) is
       reported, and the step goes on.
    3. `--directives --execute` is a classifying pass. It exits 1 on drift in a block this run
       moved, or on a stale pin, and the read is never gating.
    4. `--directives --execute --restamp --authority <run-dir>` must exit 0, except for
       `conflicted` and `missing` rows, the refusals the rows allow, and `~ pre-existing` rows: a
       file whose copy in the run's backup had already lost a block its recorded rows name, or a
       pin already stale in the backup. Each is reported by name, its row or pin is left as it
       was, and the step goes on. With no backup for the run it exits 2 and writes nothing.
  - **BLOCKING applies to the state the four commands leave.** `INV-STAMP` and `INV-REFRESH` are
    printed before the last check acts, and a stop names both lines. The step's last check is
    `"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}"`, a report-mode run. It must show
    `mismatch 0` and no `UNRELEASED` handbook, except a HELD handbook's MISMATCH and `UNRELEASED`,
    an `UNAVAILABLE` one's MISMATCH and `UNRELEASED`, a `stopped` one's MISMATCH and `UNRELEASED`, a
    `pre-existing` one's MISMATCH, and a DEGRADED one's `UNRELEASED`, each named from commands 1
    and 2's `LEFT UNSTAMPED` lines: a HELD handbook under `held:HELD`, an `UNAVAILABLE` one under
    `held:UNAVAILABLE`, a DEGRADED one under `degraded`. A run whose backup was declined has nothing to scope with, so
    commands 2 and 4 exit 2. Every MISMATCH and DRIFT then stays, is named, and goes to the
    operator, and the step goes on. `wf-stamp` reads only verdicts, so the main session decides
    which `held:HELD` handbook waits on the human key: one whose DEF records a returned human-key
    question. Any other `held:HELD` handbook, and every `held:pending` one, means the wait above did
    not clear, and it stops the run.
    A symlink lost or retargeted
    stops the run at any of the four commands, and so does a ledger write that failed. Any other
    nonzero cause after the restamps stops the run too.
  - **A handbook stopped under rule 5 is excused too, as `stopped`, and is reported by name with
    its ORG record.** After the second consecutive FAIL, amending stops, the handbook is charted
    `UNRELEASED`, and the main session files an ORG record with `**Trigger:** split-proposal`,
    proposing a split or scope reduction
    (`procedures/audit.md` § Handing a unit to a Lead, `SKILL.md` Off-the-Street Release Gate
    rule 5). It is neither released nor HELD, and it waits on nothing in this run. `stopped` is
    decided before the `UNRELEASED` hold, so an `amended` record never turns it into `held:HELD`.
    It stays `stopped` in every later run while the record is `proposed` or `ratified`, until the
    user declines it or `procedures/split.md` sets it `applied` or `reverted`. A split ratified in
    an earlier run is still `stopped` here, because Step 6b applies it later in this run. When 6b
    applies it, the record reads `applied` with its `**Closed:**` time, the narrowed handbook is
    released by its own re-probe and restamped under its `AMD` (`procedures/amend.md` Step 7), and
    this step does not run again. The closing `verify` reads the result. From then on rule 5 counts
    only the amendments after that time.
  - **Excused `UNRELEASED` handbooks are three classes besides `stopped`, each reported by name.**
    The first is DEGRADED: marked `not probed (spawning unavailable) in run <run-id>` for this
    run (`SKILL.md` Off-the-Street
    Release Gate rule 3b). The second is HELD: `held:HELD`, a latest verdict of FAIL, excused only
    when its DEF records a returned human-key question (above).
    The third is `UNAVAILABLE` (below). A HELD handbook is charted `UNRELEASED` when it has an
    `amended` record, and by its latest FAIL verdict otherwise, and its question goes to Step 6b's
    one prompt. Its amendment, re-probe and restamp
    run in Step 6b's fixpoint, the restamp under its `AMD`'s authority. A headless run keeps it held (`step-6b-discharge.md`, Settled here).
  - **One handbook that cannot be probed, in a run that can spawn, is not DEGRADED.** DEGRADED is
    the run's state: Step 0.9 measured spawning `UNAVAILABLE`, so no probe went out. When a probe
    returns `UNAVAILABLE`, the caller that ran it retries it once: the Lead inside its unit, the main
    session in its wave. The retry takes the next free counter, which `staging.md` § Phase B picks
    by counting the run's edges, never a literal suffix. Each edge closes when its own verdict is
    read (`staging.md` § Phase B), so the first closes `UNAVAILABLE` before the retry goes out. If
    the retry also returns `UNAVAILABLE`, the handbook is `held:UNAVAILABLE` for this run, whether
    or not any other probe ran: it is reported by name and not marked DEGRADED.
    `wf-stamp` holds it whatever mark it carries, because its latest verdict in this run is not
    `PASS`.
  - **Where a PASS is recorded.** In the probe's edge: every probe's edge is closed `closed: <UTC>
    returned <VERDICT>` (`staging.md` § Phase B), and `wf-stamp` reads that closure as this run's
    verdict through `wf-org-chart`'s parser. That is the whole record for a handbook with no
    `amended` record, such as a 5d, 5e, 5g or 5h edit or a new hire; `--released` has nothing to
    close for it. A handbook with an `amended` record is also released with `wf-stamp --released
    <probe report> --agent <name> --execute`, which clears its `UNRELEASED`. An EMP Release Record
    line naming `work/<run-id>/` (`personnel-templates.md` § EMP) is read too, but it is not
    required.
  - **What this run moved is decided by content, against the run's Step 0.2 backup.** The
    archive is `.claude-backups/pre-audit-<run-id>.zip` if one exists. Otherwise it is the earliest
    `.claude-backups/claude-workforce-pre-<UTC stamp>.zip` stamped at or after the run id's own
    stamp (`procedures/backup.md`, `audit-setup.md` § Step 0.2). Only the name's stamp is read.
    For each file the archive shows one of three things:
    - The backed-up copy already disagreed with its recorded digest: the handbook's own stamp, or
      the backed-up `.directives.sha` row, or the pin. The drift predates the run, so it is
      reported `pre-existing` and left for the operator.
    - The backed-up copy agreed and the file now differs, so this run moved it, and it is
      restamped.
    - The archive does not hold the file, so this run created it.

    Each alternative was weaker. The run's records cannot name every file it moved: `wf-companion`
    records nothing, a 5c, 5e or 5h edit of a handbook already at the installed release writes no
    ledger event, and a DEGRADED run closes no probe edge. A list the session types is a
    hand-composed record. A file's mtime moves on a checkout, a sync, an editor save and a `cp`
    with no content changed. The bare `--directives --execute --restamp`, with no `--authority`,
    still rewrites every file's rows. It is the operator's whole-tree gesture and this step
    never runs it.

---

## Step 5-STAMP — restamp what Step 5 amended, before Step 6 begins

**BLOCKING, and it runs once for the whole of Step 5** — not per handbook, because 5c, 5d, 5e and 5h each
amend, and any one of them alone leaves the org in this state. Its stamps and pins record text the
run already changed, so they open no probe of their own (`staging.md` § Phase B, one probe per
change set).

```bash
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute --authority .claude/workforce/work/<run-id>  # stamp the unstamped that a probe passed
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute --restamp --authority .claude/workforce/work/<run-id>  # clear what THIS run moved
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --directives --execute            # cover new sacred blocks
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --directives --execute --restamp --authority .claude/workforce/work/<run-id>  # and what THIS run moved
"$WF/bin/wf-passages" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --record --all --authority .claude/workforce/work/<run-id> --agent <name> [--agent <name> ...] --execute  # each handbook Step 5d brought up to the installed contract
```

**The last line records each passage those handbooks carry at its current hash**, `rules.*` and
reworded passages included: Step 5d reconciled them and a probe passed them, which is what a
`passages:` line says. It holds a handbook the release gate holds, and records the older hash for
a passage whose text still holds an older version, exiting 1, unless its line already records the
current hash and the change since is add-only, which it keeps. Read that exit; it is never gating.
The next release that changes one passage is then a fast-path finding for exactly the handbooks
that carry it (`procedures/audit.md` § The fast path).

**PRECONDITION — count the symlinks first, and never bulk-edit `.claude/agents/*.md` in place.**
This step touches every registered handbook at once, and a registration may be a symlink into a
skill directory rather than a regular file. **`wf-stamp` now performs the census itself** — it
enumerates the symlinked handbooks before its first write, re-reads them after, prints

```
INV-SYMLINK  <n> symlinked handbook(s) before · <n> after · lost <n> · retargeted <n>
```

and **exits non-zero on a loss or a retarget**, so the run stops without anyone comparing anything.
Read the line; if it reports a loss, restore from the pre-run backup.

*Until 2026-09-08 this block prescribed two `wf-census` greps and a human reading the delta, which is
how the `odyssey-alive` incident below was caught — by somebody looking. A remedy that depends on a
person noticing is a detector with no fix (`SKILL.md` § Directives), and the counts alone could not
see a link that still existed but had been retargeted. The greps remain valid for a hand-run sweep
this step does not own.*

**Do NOT reach for `sed -i` here, or for any other rewrite-and-rename tool.** GNU `sed -i` writes a
temp file and renames it over the target, so it replaces a symlink with a regular file *even when
the pattern matched nothing* — `find -exec`, `perl -i` and their relatives all do. `wf-stamp` writes
through the target and is the reason this step has a producer at all; a hand-rolled loop beside it
is the thing that goes wrong. *Measured 2026-09-08 on `odyssey-alive`: a `sed -i` restamp across
`.claude/agents/*.md` converted three symlinked adopted agents into frozen regular copies. None of
them carried a `hired:` stamp, so nothing substituted and the edit was a no-op — and all three links
died anyway. It was caught only because `wf-census`'s `aliases` count went 3 → 0 and somebody looked
at the delta. the T5 symlink refusal in `SKILL.md` carries the matching rule.* Full record:
`DEF-2026-09-08-bulk-sed-destroys-agent-symlinks`.

**The `--directives` pair is the same step for the OTHER sidecar, and it is here for the same reason.**
`.directives.sha` is what `wf-protect-directives` compares every edit against; a block with no row is
reported `UNPROTECTED` on every edit forever, and a row whose digest this run moved makes the hook cry
drift about a change the run authorized. Both are silent until somebody edits a sacred block and reads
a hook message they have no way to act on.

*Added 2026-09-07, the same day the producer was built. `wf-stamp --directives` shipped with `verify`
naming it and NOTHING calling it — the producer/consumer defect this project records more than any
other, reproduced inside the patch that closed the previous instance of it. Caught by the user asking
how a fix reaches another machine: a mechanism only a human types reaches exactly the machines somebody
typed it on (`SKILL.md` § Directives, 2026-09-07, three paths or it does not propagate).*

Each `--directives` run prints **`INV-SIDECAR`**, **`INV-MIRROR`** and **`INV-DIRPINS`**
(`references/invariants.md` rows 48, 46 and 47), in that order. Report all three from both runs with
every count, zeroes included: the first run's shows what was written, appended and re-pinned, the
`--restamp` run's shows the state the step leaves. `INV-SIDECAR` counts sacred blocks against
`.directives.sha` rows, re-read from disk after the write; measured on one unstamped block, before and
after `--execute`:

```
INV-SIDECAR  1 block(s) in scope · covered 0 · unprotected 1 · drift 0 · missing 0 · orphan 0 · malformed 0 · unreadable 0 · position-keyed 0
INV-SIDECAR  1 block(s) in scope · covered 1 · unprotected 0 · drift 0 · missing 0 · orphan 0 · malformed 0 · unreadable 0 · position-keyed 0
```

**Any count but `covered` above zero on the `--restamp` run is `NOT UPHELD`.**
*`INV-SIDECAR` printed as `INV-DIRECTIVES` until 2026-11-13, which is row 2's token for spans extracted
before a deletion, a different count.*

`INV-MIRROR` and `INV-DIRPINS`, measured on one unmirrored skill:

```
INV-MIRROR  1 mirror(s) with a live source · 2 source block(s) · mirrored 1 · unmirrored 0 · appended 1 · conflicted 0 · failed 0
INV-DIRPINS  1 pin(s) in 1 handbook(s) · current 0 · stale 0 · repinned 1 · missing 0 · failed 0
INV-MIRROR  1 mirror(s) with a live source · 2 source block(s) · mirrored 2 · unmirrored 0 · appended 0 · conflicted 0 · failed 0
INV-DIRPINS  1 pin(s) in 1 handbook(s) · current 1 · stale 0 · repinned 0 · missing 0 · failed 0
```

**`unmirrored`, `stale` or `failed` above zero on the `--restamp` run is `NOT UPHELD`.** `conflicted`
and `missing` are the refusals the rows allow: each names its mirror or its handbook and file, nothing
is written for it, and `wf-stamp` exits 1 until a person reconciles it.

**`contract-stamp` is not `workforce-version:`, and step 3 above only ever set the second one.** The
contract stamp is a sha over the normalized `## Procedure` + `## Verification` sections. It is what
`org index`, `verify` and `review` compare a recomputation against to raise `CONTRACT-DRIFT`, and it
is the eval baseline. Step 5 rewrites contract sections by design, so every handbook it touches ends
the run carrying a stamp that describes bytes which are gone.

**`--restamp` is authorized HERE and almost nowhere else.** `procedures/checksums.md` § On mismatch is
right that a `MISMATCH` is normally flagged and never repaired: a legitimate amendment and an
unauthorized edit are indistinguishable from the hash, and re-stamping erases the only evidence. What
makes this the exception is that **the run performing the amendment is the authorization**. It knows
which handbooks it just amended, it took a verified backup before its first write, and it re-probed
each one in Step 5's probe wave, which ran before this step. Outside an audit the answer stays `/workforce review <employee>`.

*Added 2026-09-05. `wf-stamp` was named in exactly one shipped file, `procedures/hire.md:248`, so
**no audit had ever restamped anything** — in a procedure whose Step 5 exists to amend handbooks.
MEASURED on `odyssey-alive` the day after its 2026-09-04 audit amended all 19 of them:
`ok 0 · mismatch 13 · unstamped 2`. Contract-drift detection was off for the entire org, and every
surface that reads the stamp — `org index`, `verify`, `review` — was comparing against a hash of bytes
that no longer existed. The chart even carried a detail cell reading "(PENDING recompute ... next
`org index` restamps)", pointing at a step that did not exist. This is the producer/consumer defect
this project records more than any other: six readers of `contract-stamp`, and until now one writer,
reachable only from `hire`.*

The run prints **`INV-STAMP`** (`references/invariants.md` row 32), all counts, always. The script
already emits this line, so the work here is wiring it into the report rather than composing one:

```
INV-STAMP  22 handbook(s) · stamped 2 · ok 15 · unstamped 0 · mismatch 0 · n/a 3 · no-sections 1 · adopted 3 · unreadable 0 · stamp-removed 0 · unreleased 0
```

**The `INV-STAMP` reported is the final check's, and it is UPHELD when every MISMATCH on it is named
under an excused class** on commands 1 and 2's `LEFT UNSTAMPED` lines: a `held:*` class, `stopped` or
`pre-existing`. A MISMATCH named under none is `NOT UPHELD` and blocks the sweep. A stamp the run
could not resolve means a handbook moved for a reason the run cannot account for, and a sweep that
deletes on that footing is deleting against a tree nobody read.

**`n/a`, `no-sections` and `adopted` never block, and only the middle one is worth reading twice.**
`n/a` counts the delegating tiers — a CEO and a Lead carry a charter with no `## Procedure`
(`handbook-templates.md` § Lead: a coordinator's job is judgment), so there is no procedure contract
and nothing to hash. That is the design, and no hash pair is invented to give them one. `adopted`
counts agents workforce never authored, which were never placed under this contract. `no-sections`
now means one thing only: **an IC handbook missing a section it is required to carry** — read it as a
handbook to fix, and `wf-conform` owns the verdict.

*Until 2026-09-13 there was no `n/a`, and every Lead landed in `no-sections`. A healthy org read
`no-sections 3` — three alarms for three correct charters, printed beside counters whose other values
are all failures — and the one count that should have prompted a repair could not be seen against
them.*

The run prints **`INV-REFRESH`** (`references/invariants.md` row 27), all counts, always. This step
owns the line. `governed` and `refresh-due` are measured at Step 5d item 1, before any restamp.
`amended` counts the handbooks whose text any Step 5 sub-step changed. `re-probed` counts the
handbooks with any closed probe verdict this run, `UNAVAILABLE` included. `held` counts the union of
the handbooks in any `held:*` class on commands 1 and 2's `LEFT UNSTAMPED` lines, each counted once,
and `stopped` the union of their `stopped` classes. A DEGRADED run appends `· DEGRADED`:

```
INV-REFRESH  governed 9 · refresh-due 9 · amended 9 · re-probed 9 · held 0 · stopped 0 · 0 declined
INV-REFRESH  governed 9 · refresh-due 9 · amended 4 · re-probed 0 · held 0 · stopped 0 · 0 declined · DEGRADED
```

A declined refresh names the shipped rule that refused it — the uncited-refusal shape every other
invariant forbids. `refresh-due 0` on a stamped, current org is the expected steady state and is
printed, not skipped.
