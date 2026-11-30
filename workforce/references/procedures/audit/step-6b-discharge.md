# audit — Step 6b: discharge the queue

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session, through `procedures/discharge.md`, which owns every discharge rule
  this file cites: the classification, which rows get an agent, what the agent does, and the
  fixpoint. This file adds only what an audit changes. The main session classifies every row and
  writes `deferred.md`. A repair that amends an IC with a Lead goes to that Lead as a unit (`procedures/audit.md` § Handing a unit to a Lead). The main session dispatches or
  performs every other repair.
- **Reads:** `deferred.md`, `verify`'s findings, each surviving `REPORT` pass finding, the `STALE`
  `CLAUDE.md` class, the permission deltas, the hook census, each re-measurement's `OUTPUT.md`
  (the latest of `discharge-<row-id>/` and its re-dispatches' `discharge-<row-id>+<x>/`), including
  the ones Step 1 dispatched, and the `OUTPUT.md` of every Lead unit that returned this
  run.
- **Writes:** `deferred.md`; whatever each repair writes, because a repair is this step's own work
  even when a Lead's unit makes it; and the `wf-memory --record` entry of each Step 6-K row whose
  amendment a unit re-dispatched here releases. A re-measurement writes only
  `<run-dir>/discharge-<row-id>/OUTPUT.md`.
- **Waits for:** `verify`. Its writes and `org index` never overlap.
- **Runs beside it:** the re-measurements, repair units and re-dispatched Lead units each pass
  dispatches, beside that pass's own work. A unit re-dispatched here with a `DECIDED` answer is this
  step's own work, and its order names the original unit's step file plus "re-dispatched in Step
  6b" (`procedures/audit.md` § Handing a unit to a Lead). A pass holds until they return, so none runs while `org index` does.
- **Asks the user:** the one `DECIDED` prompt, only when at least one row is `DECIDED`. It is asked
  once the loop holds nothing open but survivors and `DECIDED` rows (`procedures/discharge.md`
  § Classification), and its answers are applied before the loop's closing re-scan (`audit-setup.md`
  § The question budget).
- **Owes the release gate:** each repair to a handbook is an amendment through `amend.md`, its own
  change set with its own probe. A hire goes through `hire.md`, a retirement through `retire.md`,
  and a ratified split through `split.md`, which uses those two and `amend.md`.
- **Settled here:**
  - **Which rows get an agent, and what it does:** `procedures/discharge.md` § How the work is
    dispatched. The agent re-measures only, and each repair is a separate unit.
  - **When a tree-reading row is dispatched.** Here, after `verify`, so it measures the tree Step 6
    left.
  - **In hand wins.** A row, added this run or carried in, whose answer is in hand gets no agent.
    A preference row is always in hand and is never re-measured (`procedures/discharge.md` § How
    the work is dispatched).
  - **A hand-back a headless run held is re-attempted here, never re-measured.** Its reproduction
    is the refused write itself, which only the main session can make, so an interactive run that
    inherits the row makes the write in this step and dispatches no re-measurement subagent. If it
    is refused again, this run emits the command at the ask and owns it as its first emitter
    (`audit-setup.md` § Step 0.05, item 2).
  - **The closing re-scan** reruns `verify` and recomputes the classes Step 6b computes: the `STALE`
    `CLAUDE.md` class, the permission deltas and the hook census. A pass that wrote nothing since the
    last re-scan takes that one as its closing re-scan, because the tree it would read is unchanged.
  - **Repairs that write different files** are separate units, dispatched in parallel in one
    message.
  - **Which writes owe the rerun.** A pass owes `org index` → `org embed` → `wf-claude-md` →
    `checksums` when it wrote anything those four read: a handbook, a personnel record (a hire, a
    retirement, an `AMD`, an `EMP`), the conversion journal, `CLAUDE.md`, an immutable span or
    `.directives.sha`, or the chart.
  - **A pass is finished when every unit it dispatched has returned** and every write one of them
    blocked has been made (`procedures/audit.md` § Who runs what). Its closing re-scan and its
    `deferred.md` write wait for that.
  - **`deferred.md` is rewritten whole at the end of every pass**, never at the same time as `org
    index`, so a run that dies mid-loop leaves its last completed pass on disk. That includes the
    QUEUED rows and Step 6a's canary rows. It is also written once as a checkpoint before the first
    turn of a two-turn ask ends (below), so every pending row is on disk if the session ends
    there. Two writes to it come before this step, each a `DECIDED` row the main session adds: one
    when a Lead unit returns a question no step settles (`procedures/audit.md` § Handing a unit to
    a Lead), and one for a lane Step 6-M leaves `UNRESOLVED` (`step-6-m-model-pins.md`, item 3).
    This step carries both.
  - **The asks are held until the loop is otherwise quiescent.** A repair whose only remaining act
    is a `!` command counts as a survivor for that test, and its command is emitted here, at the
    ask, never at the repair. A `!` command is pending only if this pass will emit it. With one
    pending, the ask takes two turns. The first writes
    the `deferred.md` checkpoint, prints the `!` command or commands as text and ends the turn. On
    the user's reply, the main session re-reads every tree whose `!` command this run emitted and
    has not yet seen cleared, Step 6-H's HELD row included. A row whose block cleared becomes
    DISCHARGED. Then it renders the `DECIDED` chooser in that turn. With none pending, the main
    session re-reads the trees whose commands an earlier step emitted and renders the chooser in
    the same turn. One command covers each distinct refused write, and `hand-backs N`
    counts emissions only: Step 7 printing a held row's command as its carrier is not one.
  - **A `!` hand-back that surfaces while the answers are applied**, such as a split hire whose
    settings write the classifier refuses (`procedures/split.md` Step 4), gets one more two-turn
    exchange in this fixpoint: write the checkpoint, emit the command, end the turn, and re-read on
    the reply. It counts as a hand-back, one per distinct refused write, and it is not a second
    `DECIDED` prompt. A write whose exact command an earlier step already emitted gets
    no second one here: its row cites that command and is held (`audit-setup.md` § Step 0.05,
    item 2).
  - **`INV-CLOSE` counts held rows apart** (`procedures/discharge.md` § Output). `held` counts
    every row in survivor 4, a hand-back whose re-read still shows its block included, and that row
    counts nowhere else. Step 7 prints them, and writes only a row first found at Step 7.
  - **Under `--review` nothing is written anywhere** (`modes.md`). No `deferred.md` write and no
    re-measurement goes out, and Step 1 dispatched none. Each row lands in the one `--review`
    bucket `procedures/discharge.md` § Output gives it, `INV-CLOSE` prints that form, and the only
    command the run tells the user to run is
    the audit's own closing one (`modes.md`). Each hand-back this step would emit is printed
    `would hand you: <command>`, and `INV-BUDGET`'s `would hand back N` counts them with Step
    0.05's (`audit-setup.md` § The question budget).
  - **A row another command owns** (`review <employee>`, `model-map --execute`) is DISCHARGED here
    by running that command's procedure in this run. Step 6-M is `model-map`'s rewrite; a `review`
    row runs `procedures/review.md` for that employee. That procedure's own gates hold
    (`procedures/discharge.md` § What this command never does). A `review` row of an IC is
    ordered after every unit that edits that IC's handbook has returned, because no probe of a
    handbook goes out while a unit editing it is out (`procedures/audit.md` § Who runs what).
  - **A Step 6-F kind held on a refusal no tool may clear**, a fail-closed hook row or a settings
    file `wf-catalog` cannot parse, is HELD (`procedures/discharge.md` § Classification, survivor
    4). Every pass reruns `wf-catalog --root <absolute path> --migrate --execute` for each kind held
    this way, so the row clears in the pass after the user fixes the file.
  - **A `DECIDED` row that surfaces after the prompt was asked** is asked as a second prompt and
    named, and `INV-BUDGET` reads `UPHELD=false`: it is a measured failure of the one-prompt rule,
    not an exception (`audit-setup.md` § The question budget).
  - **A repair whose settings write the classifier refuses** emits one `!` command in Step 0.05's
    form at this step's ask (above), counted as a hand-back (`audit-setup.md` § Step 0.05, item 2). The row is DISCHARGED only once
    the human ran the command and the re-read confirms it. If the re-read still shows the block, the
    row stays OPEN, and the main session neither retries nor re-emits. It is HELD, a survivor
    (`procedures/discharge.md` § Classification), and is reported by name, so the loop can end. A
    headless run holds it exactly as it holds a `DECIDED` row (below).
  - **Under `--review`** no prompt is rendered (`procedures/discharge.md` § Output).
  - **How often the fixpoint reruns `org index` → `org embed` → `wf-claude-md` → `checksums`.** Once
    before each closing `verify` that follows a pass which wrote what the item above lists. When
    the first closing `verify` adds no row, that is once in total. A pass after a `verify` that added
    rows, and that writes again, owes the rerun again before the next `verify`. It never runs after
    each single write. `procedures/split.md` Step 6's `ORG` and `DEF` writes, which land after the
    pass's `org index`, owe it once more before the closing `verify`, and the pass holds for it.
    A hire inside this step runs no `org index` of its own: `hire.md` Step 5 defers to the pass's
    rerun.
  - **A headless run, or an interactive `--quick` run.** It renders no prompt and emits no `!` command, so its `hand-backs` is 0 (`audit-setup.md` § The question budget: "Suppressed
    entirely in headless, non-interactive, and `--quick` runs"). Each `DECIDED` row stays OPEN in
    `deferred.md`, and its cell names the precondition: asked at the next full interactive audit's
    Step 6b. Nothing is applied for it and no answer is guessed (`procedures/discharge.md` § What this
    command never does). These rows are HELD, and the loop ends when nothing is OPEN but survivors
    (`procedures/discharge.md` § Classification). The closing report names each held row beside `INV-CLOSE`, citing
    `audit-setup.md`'s suppression line as its rule. Each gate the answer would have opened stays
    shut. Step 5h stages no run directory for reaping. A Step 5f row leaves `INV-EVALS` `NOT
    UPHELD`, which aborts Step 6c's sweep. A Lead unit's amendment stays unwritten, and its OPEN
    `DECIDED` row is the one carrier of its question: the next audit's Step 6-K skips a row that has
    one and reports it (`step-6-k-memory.md`).
  - **`audit-setup.md`'s "Six questions is the whole surface".** That sentence is about the setup
    surface. The list above it, "Every ask an audit can make is counted here", counts this prompt and
    governs.
  - **A rule-5-stopped handbook's split row is a `DECIDED` row: ratify or decline the split**, in
    this step's one `DECIDED` prompt (`procedures/audit.md` § Handing a unit to a Lead). While it
    is unanswered it is HELD, and it alone is enough to render the prompt. The chooser's options
    carry the shape table `procedures/split.md` Step 2 wrote into the ORG record, and name each
    retirement the table makes, so choosing ratify is `retire.md`'s explicit confirmation for them.
    Either answer counts the row `decided` (`references/deferred.md` § The invariant), and what
    follows is that answer applied in this fixpoint. On **decline**, the main session sets the
    ORG record's `**Status:**` to `declined` and writes its `**Closed:**` time, the DEF goes back
    from `escalated` to `open`, and the main session dispatches it as a DEF unit in this same
    fixpoint, this file as the unit's step file (`procedures/audit.md` § Handing a unit to a Lead).
    Amending resumes in this run, because `wf-stamp` no longer classes the handbook `stopped`. On
    **ratify**, it sets `**Status:**` to `ratified`, and `procedures/split.md` Steps 4 to 6 apply
    it in this fixpoint like any procedure another command owns, until the record reads `applied`.
    A ratified record carried in from an earlier run has nothing left to ask: it is a repair, in
    any run, headless included, and closes DISCHARGED when the record reads `applied`. A receiver
    still HELD or `UNAVAILABLE` at the run's end keeps the row HELD, naming the receiver
    (`procedures/split.md` Step 4).
  - **A Lead unit whose question waits for this prompt.** `org index` has already run without it;
    the unit is finished in this fixpoint (`step-6-execute.md`, Settled here).

---

## Step 6b — Discharge the queue (before the sweep, because it is what unblocks it)

**Run `/workforce discharge --execute` (`references/procedures/discharge.md`) against the queue this
run is about to close with.** Every OPEN row is classified into exactly three outcomes — DISCHARGED,
DECIDED, or QUEUED — and a refusal that cites no shipped rule at `path:line` is not a refusal.

**Discharge drains to FIXPOINT here, and "a refinement kept for later" is not one of its outcomes.**
The loop resolves each row, re-scans for the rows its own repairs surfaced, resolves those too, and
terminates only when the queue is EMPTY but for the survivors `procedures/discharge.md`
§ Classification lists. **There is no keep-the-stable-state
disposition.** A close that hands the user a menu of "optional refinements" to keep or resolve —
*"you chose to keep the stable state"* — has parked the project's own work as a standing choice,
which is the deferment queue wearing a friendlier label. A refinement this run can perform is
DISCHARGED; a preference it cannot settle is DECIDED and applied; both land in this run, and nothing
about the project's own work is carried to the next.

**It runs HERE, not at close, and the placement is the whole mechanism.** A `NOT UPHELD` invariant
aborts the sweep, and discharge is what repairs one. Placed after Step 6c it would be repairing a gate
that had already refused, which is the defect `references/invariants.md` records about itself — *"the
block was specified to print at close, the only deletion happens before close,"* a gate firing strictly
after the thing it was meant to stop. Same shape, one step later.

This is the existing split, applied to findings rather than counts: **computed and acted on before the
sweep, printed at close.** Step 7 prints the drained queue; it does not decide it.

**Every surviving `REPORT` pass finding becomes a queue row here.** An `AUTO` pass has already fixed
its findings in Step 1b, so it contributes nothing; a `REPORT` pass contributes each finding **with the
measured precision that made it REPORT** as the row's reason. Without this the finding reaches the
closing report and stops there, which is `INV-CLOSE`'s exact shape — *"a proposal narrated in the
closing report was never a row, so the queue arithmetic balances while the run hands back work in
prose."* A pass finding is a proposal about the project's own shape, and it is classified like every
other one: DISCHARGED, DECIDED, or QUEUED, with no fourth disposition.

*Added 2026-08-05. The pass catalog shipped with detection wired into Step 1b and nothing consuming it
at 6b — findings printed and stopped. That is the same handing-back the queue exists to make visible,
arriving through a new door.*

**Findings Step 7 would otherwise compute at print time are computed here instead** — the `STALE`
`CLAUDE.md` class, the permission deltas, the hook census. They are findings about a tree that this
step can still change, and a finding first computed inside the report is one nothing can act on.

**Under `--review`: classify and print, discharge nothing.** The run changed nothing to drain.

**Discharge's measurements fan out. Its writes and `org index` never overlap.**

- **Each row whose answer is not in hand is re-measured by its own agent**
  (`procedures/discharge.md` § How the work is dispatched). Every re-measurement the queue owes goes out at once, in waves under the concurrent
  cap (`platform.md` fact 8), never one row after another inside one agent. A re-measurement re-runs
  the row's reproduction against the installed release and writes only
  `<run-dir>/discharge-<row-id>/OUTPUT.md`, and 6b reads the latest of that and its re-dispatches'
  `discharge-<row-id>+<x>/OUTPUT.md`. A row carried in from an earlier run whose reproduction
  reads only the installed release and a scratch copy it makes itself needs nothing this run
  produces, so it was dispatched at Step 1 (`step-1-survey.md` § Work that needs nothing a later step produces). Every other row whose answer is not in hand is dispatched here: one whose reproduction reads the project tree,
  because Steps 2 through 6 change that tree, and every row this run added, whatever its
  reproduction reads.
- **Each repair is its own unit** (`procedures/discharge.md` § How the work is dispatched). Repairs that write different files go out together, as separate units in one message, and repairs that
  write the same file go one after another, on the main checkout (`procedures/audit.md` § The step
  order waives rung 12g's worktrees for audit units). A repair that amends an IC is handed to that
  IC's Lead (`procedures/audit.md` § Handing a unit to a Lead).
- **The main session alone classifies the rows and writes `deferred.md`, here at Step 6b.** A
  re-measurement that returned earlier waits in its `OUTPUT.md` until then.
- **Those writes and `org index` run one after the other, never at the same time.** `org index`
  rewrites the chart, its `## Roster` included, and `/org` (`procedures/org.md` § Mode: `index`).
  Discharge writes `deferred.md` plus whatever its rows repair, and a row that hires or retires
  reaches the chart too (`hire.md`, `retire.md`). Two writers of one chart in parallel leave
  whichever finished last. A re-measurement writes neither, but its pass holds until it returns, so
  it never runs while `org index` does.
