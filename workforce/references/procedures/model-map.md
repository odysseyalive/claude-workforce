# model-map — which model each employee runs on

Low risk; executes immediately. `/workforce model-map`

The budgets, standalone — the same two calls `references/audit-setup.md` § Step 0.4 runs, without
the rest of the audit. It asks neither of the audit's two gate questions: there is nothing to consent
to and nothing to archive, because this command writes only the config and the frontmatter it names.
Spec: `references/org-config.template.md`.

---

## The budgets

**`model-map` is the standalone editor for every budget value — model, effort, and the advisor —
changeable without a full audit and without either gate question** (there is nothing to consent to and
nothing to archive, because it writes only the config and the frontmatter it names). It renders **five
`AskUserQuestion` calls** — model budget as two, effort budget as two, and the advisor — fixed regardless
of headcount. `AskUserQuestion` caps options at four objects per call, and the five lanes overflow it, so
each budget renders as two calls, grouped identically to `audit-setup.md` § Step 0.4, **each call alone
in its message and asked in that order, advisor last** (`audit-setup.md` § Rendering the calls):

- **Model budget — two calls, six objects:** Call A (3 objects) = `analytical · Lead`, `analytical · IC`,
  `code`; Call B (2 objects) = `creative-text`, `creative-visual`
  (`org-config.template.md` § The four lanes). Each object offers the four statics from
  `org-config.template.md` § Model statics in cost order, plus a **blank field** for a hand-typed model
  ID, and marks its lane's recommended static `(recommended)` where the cost order puts it — never
  promoted to the top (`audit-setup.md` § Step 0.4a) — with one exception, which the shipped template
  does not currently exercise: WHEN creative-visual's recommended model sits outside the pool, it leads
  that lane's options as a first-class `(recommended)` choice and the cheapest pool model is dropped from
  that lane's slate to fit the four-option cap. Creative-visual is the only lane that may point outside
  the pool; since 2026-09-02 its pick has been in the pool, so the path is available and unused. **No CEO
  question** — the CEO is the main session.
  **No separate tier question** — the analytical lane supplies the Lead and IC rows, which share one model
  and differ in effort.
- **Effort budget — two calls, six objects:** the same lanes grouped identically to the model budget,
  each marking its recommended rung `(recommended)` (`audit-setup.md` § Step 0.4b) and offering only rungs
  the lane's selected model supports — at most four, because `AskUserQuestion` caps options at four.
- **Advisor — 1 object:** `advisorModel` from settings is its `(current)` option on a re-audit (`audit-setup.md` § What "pre-selected" means on screen); same model pool,
  marking `(recommended)` the pool row whose Notes cell names the session advisor
  (`org-config.template.md` § Model statics) in place in the cost order like any lane's; on a first run
  its default is the shipped cell in § Session advisor, which as shipped since 2026-12-21 is the
  recommendation itself, so it renders once as `(recommended)` (`audit-setup.md` § Step 0.4a). Its **blank field is where the user types `none` to remove the `advisorModel` key
  entirely**. It rides its own call because `model-map` has no backup/consent call for it to sit on (in a
  full `audit` it is the second of the backup call's three objects, `audit-setup.md` § Step 0.2), and because
  every budget call is already at its object cap.
  The built-in advisor this sets is deprecated and turns off on January 5, by Claude Code's own notice
  (read on 2.1.354, 2026-12-21); the shipped `workforce-advisor` agent does not depend on it
  (`org-config.template.md` § Session advisor).

Lane membership is derived from the work **per employee**, never asked (`audit-setup.md` § Which
departments are in which lane is NOT a question) — `model-map` does not re-derive it; it edits the values
a prior run recorded. Generative work is always creative: writing prose or copy routes to `creative-text`,
graphics and frontend design route to `creative-visual`, and a support role inside a creative department
is analytical (`org-config.template.md` § Creative).

**Every object renders on every interactive run**, each current value the one-click `(current)` option
(`audit-setup.md` § What "pre-selected" means on screen). Answering costs one click
when nothing changed. **A marker may change a default; it may never drop a question.**

**Never fabricate a model ID.** The shipped statics are the only IDs this project may propose; anything
else arrives via the blank field. **The statics are read from `org-config.template.md` § Model statics
only** — never from the project's `org-config.md`. A legacy `## Model statics` section embedded in a
project config is reported as a stale artifact and read past, never clobbered
(`org-config.template.md` § Model statics).

**The model budget's option set is derived from `org-config.template.md` § Model statics, and from
nowhere else** (`references/audit-setup.md` § Step 0.4a states the derivation in full: the template's
cost order, the `(recommended)` mark taken in place from the Notes column, the recorded value
labelled `(current)` on a re-audit). Do not rebuild the pool from a project's own `org-config.md`, even where a
legacy instantiation left a `## Model statics` section inside it.

**The effort budget's option set is derived the same way** (`references/audit-setup.md` § Step 0.4c):
the ladder and per-lane recommended rung from § Effort statics, per-model rung availability from
`references/platform.md`. Which rungs a lane may offer depends on the model that lane resolved to
(`references/platform.md` facts 12b/12c), so a ladder retyped from memory is wrong for whichever lane
the reader was not thinking about. Both calls also take their header and body from
`org-config.template.md` § Budget question wording, so the WHOLE call is rendered from the template.

*Both option sets were emitted by shipped scripts — `wf-model-budget` and `wf-effort-budget` — until the
simplification release removed them on the user's explicit marks (`changes/1.30.2.md`). The
single-source rule survives them and is now carried by prose alone, which is exactly the state that
produced the 2026-08-20 stale-pool drift `audit-setup.md` records.*

## Resolution

**Specified in `references/org-config.template.md` § Resolution, not here** — employee override, then
lane override, then the analytical tier default. A blank cell disables that level; a blank analytical
cell means the employee inherits the session model; a blank lane cell falls to analytical.

**The employee level is not a budget question.** Its rows are hand-written in the project's `org-config.md`;
this command reads them and never writes them. Asking per employee would scale questions with headcount,
which is exactly what the fixed-object budget prevents.

**A lane that resolves to no model is `UNRESOLVED`.** `wf-model-lanes` prints it and exits 1, and
never writes it as "inherit". Inside `audit` it becomes a `DECIDED` row (`audit/step-6-m-model-pins.md`,
item 3). The main session writes the answer into that lane's cell in the project's `org-config.md`,
then runs `wf-model-lanes --execute`, which rewrites the pins the lane reaches.

## Model Rewrite

**The rewrite is `audit` Step 6-M's, and this command runs the same script.** A changed cell queues one
task (`references/deferred.md`) that runs

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-model-lanes" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute
```

Every model-pinned file whose RECORDED lane now resolves differently has **only** its
`model:` and `effort:` lines rewritten, verified by re-reading the file. It runs **before** `org index`,
so the chart reflects the rewritten values rather than the previous ones. `model-map` judges no lane, so
a file the script marks `JUDGE` is named in the report and left for the next `audit`.

**A queued rewrite still requires `--execute`.** The queue decides that the work happens, never how,
and it is never a route around a gate.

A changed advisor model writes or removes `advisorModel` in the project's `.claude/settings.json`
(or `.claude/settings.local.json`, whichever carried it). Typing **`none`** in the blank field removes the
key entirely — never an empty string or sentinel value.

Nothing else in a handbook is touched. A model change is not an amendment and does not go through
dual key — it changes what an employee runs on, not what it does.

## The receipt

Print the resolved table with the **source of every value**:

```
| Tier / Dept / Employee | Model | Effort | Source                    |
| Lead                   | <id>  | medium | asked this run            |
| IC / content           | <id>  | medium | department override       |
| IC / eng / <employee>  | <id>  | medium | employee override (pinned) |
| Advisor                | <id>  |        | asked this run            |
```

**Every level that resolved a value appears by name** — including `shipped default (first run)`,
the Source of an object that resolved to its lane's shipped default on a first run
(`references/audit-setup.md` § Step 0.4a / § Step 0.4b), distinct from `asked this run` when the user
changed it. `employee override (pinned)` and `analytical default` must
never render alike: a pin is a standing exception, and one left behind after the org moved is invisible
otherwise. An override naming an employee that no longer exists is a `reconcile` finding, not a silent
no-op.

**A pre-execution assertion requires every object to have demonstrably rendered this run**, and fails
**by name** when one did not — never a generic error.

Both exist because assertions alone failed to hold this gate twice in claude-enforcer: a question
object was dropped by executor omission, and nothing printed the resolved values back, so a skipped
question and an answered one were indistinguishable to the user. The assertion catches the drop; the
receipt makes it visible when the assertion does not.
