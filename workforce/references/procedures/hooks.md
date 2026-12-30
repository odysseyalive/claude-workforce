# hooks — wire, report, and unwire the shipped hooks

High risk (edits the settings file); **display by default**, `--execute` writes.
`/workforce hooks [--execute]`

---

## Why this command exists at all

**This is the mechanism whose absence killed the four inherited hooks.** They shipped dormant because
the command documented to wire them — a `dev hooks --execute` subcommand — **did not exist**. Seven
files referenced it, including one the installer printed to the user. The hooks were then deleted, and
the deletion was generalized first into "this project ships no executables" and then into "this project
ships no hooks," neither of which the evidence supported.

The finding underneath all of it was never about hooks:

> **A mechanism that ships unwired enforces nothing, and looks like it does.**

So the fix is not a ban. It is this command, plus a `verify` row that makes dormancy visible
(`procedures/verify.md` § Hook wiring). A hook that ships **with** a wiring command and **with** a
report of whether it is wired is not the thing that failed.

**And what it buys is what the ban gave up:** edit-time detection between audits. `enforcement.md`
already stated that loss plainly — *"A collision introduced by hand-editing `.claude/agents/` goes
unnoticed until the next `verify`. That is a real gap."* Detection at the edit is strictly earlier than
detection at the next command, and the user's first directive is the thing it protects.

---

## What is wired

| Hook | Event | Matcher | Guards |
|---|---|---|---|
| `wf-protect-directives` | `PostToolUse` | `Edit\|Write` | byte-level drift in `<!-- origin: user \| immutable: true -->` blocks in any `.md` file that carries one — handbooks, extracted directive files, `SKILL.md`, and a skill's `references/` (where workforce's own sit, `references/directives.md` among them) |
| `wf-turn-ledger` | `Stop` | *(none)* | **reports, never checks.** Counts the reads this turn made and prints `GROUNDING <n> reads · <n> distinct`. It does not read the reply and judges nothing, so it has no false-positive rate to tune. It also names any of this distribution's own coined terms used bare in the reply. Distinct-source count is the signal: one document read three times is one piece of evidence. § The turn ledger below |
| `wf-turn-ledger` | `SubagentStop` | *(none)* | the same ledger on a spawned employee. A subagent has **zero residency** — fresh context, no history, one shot — so it is the node most exposed to authoring from the thin surface in front of it. `SubagentStop` carries `agent_type`, `agent_transcript_path` and `last_assistant_message` for that agent. § The turn ledger below |
| `wf-widen` | `Stop` | *(none)* | **acts where the ledger reports.** Checks, for each sense its claim needs, whether the turn opened that channel (a count of the tool calls that did), and returns `decision: "block"` when one went unopened — the reason names the instruments on this machine that were untouched. Also blocks a turn that announced it was continuing and then ended. Each block happens once per turn. The asks checklist never blocks: once per list, the Stop that ends the turn hands the list and the reply to the widening agent when the tag counted two or more asks or the list holds two or more items, an empty list included, and the tag records that the list's turn has ended. A CARRY-ONLY list is never handed over: the message that received it made no asks, so grading it against "the message" would seat a juror on text the user never wrote. The same Stop prints the Work list as `WORK`: the first five rows of one queue of every open row (this session's, then the project's ended sessions'; rows waiting on the user last), one line each, then `and N more items` (user, 2026-12-27: "limit the work list display to 5 items and if there are more in queue then the 6th line needs to say and x more items"), with a cut agent's resume line under its row. When the user's message ends its turn with no item the session wrote and no agent, the message itself is recorded as one `fallback` item, because the session did not write it (measured in a business-site project's session, 2026-10-14, where `/agenda today` showed nothing for two hours). It is a row like any open item, it stays open until the session or the user marks it (no hook ever closes a user's message), and a message its own turn left unmarked is named once at the next submit. Only a peer session's unmarked message is `superseded`, when a user message's turn ends. A turn working through the queue is CONTINUED (`decision: "block"`, the next rows as the reason) when its rows moved since the last Stop or it is a handoff pick-up's first Stop, rows it can work remain, no agent is running, nothing else blocked, the reply asks nothing and no `AskUserQuestion` is pending; at most six times per message (Claude Code ends a turn by itself after 8 Stop blocks in a row, `platform.md` fact 30, documented), then once more, only after at least one continuation, to say how many rows are left and put the waiting ones to the user. A plain question, plan mode and a subagent's stop are never continued. § The widen below |
| `wf-widen` | `SubagentStop` | *(none)* | the same widen on a spawned employee, for the reason the ledger has both rows: a subagent has zero residency and is the node most exposed to authoring from the thin surface in front of it. **Against its own work order**, which it reads from the first `isSidechain` `user` row of `agent_transcript_path` — the spawn prompt verbatim, fact 22b (d) — and writes onto the tag opened for it at `SubagentStart`. It raises no widen flag, because only the main turn has a reader for one. **It also checks the one expectation the org SET rather than inferred**: the order's own artifact path (`org.md` clause 6), read back out of the order, with its exit criteria marked MET or UNMET. A stop that owes that report and left none is kicked back once, under the same `stop_hook_active` bound as every other block here. An order naming no artifact, or naming one still spelled as a template (`<run-id>`, `${…}`, a glob), is owed nothing and is never kicked back — the order is the gate, never the agent. **And a stop that reached its turn cap with no report files the `PERF` that `procedures/ledger.md` § Capture has required on every cap hit**, attribution ENVIRONMENT, into `.claude/workforce/personnel/` where `wf-ledger` reads it: the count is `wf-turn-budget`'s own, the record is created `O_CREAT | O_EXCL` so there is exactly one per capped order, and nothing is blocked, because an agent out of turns cannot be asked for another. |
| `wf-chooser` | `Stop` | *(none)* | **the other way a turn stops when it should not: parked on the user, in prose.** Blocks a turn whose final reply puts a decision to the user as markdown the user has to decode and type back — an answer in codes (`1-4 accept, 5-6 agency`), a numbered list the reply asks them to choose from, or "still waiting on your decisions" — while the turn made no `AskUserQuestion` call at all. The reason is the fix: decide everything reversible, finish the work that unblocks, and ask whatever genuinely remains with a chooser in the same turn. Silent on `SubagentStop`, because a spawned employee has no user to ask and no `AskUserQuestion` in its tool set, and silent on `stop_hook_active`, and silent where a sentence DESCRIBES the user's decision being removed rather than putting one ("instead of each one needing your decision"). Its three trigger classes are measured at 1.27% of 3,553 real turns, against the 1.5% `wf-widen`'s are held to; a fourth class, the end-of-reply offer, measured 6.45% and was not shipped. § The chooser below |
| `wf-task-tag` | `UserPromptSubmit` | *(none)* | classifies the ASK before the turn runs and injects the sense that closes it — `history`/`world` need hearing, `behaviour` needs touch, `existence` needs taste. Every message the user typed opens an issue in the project's ledger, seeded with the message itself as its fallback item, however short; injected text, a notification, a repeat delivery and agent-say's `(no reply)` notice open none, and a peer session's message opens one at a dozen words or more. A message under a dozen words that is not a slash command or a pick-up gets one short line naming its issue and file, with its own row first in `carried` to mark `answered`, `done`, or itemize. On a message of a dozen words or more, or a slash command the user typed at any length (`/agenda today`), or a handoff pick-up or plan resume however short (`where were we`, `resume the tracker`), it also starts an empty asks checklist, `wf-asks.<session>.<issue>.json`, one per message so a queued message never rewrites the running turn's list, which the session fills with each separate ask and updates as it works. That file also CARRIES the Work list queue's next five rows not already in its `items` — this session's earlier issues' items and the project's ended sessions', each tagged with its issue id, and its `session` when another session holds it — because an item used to be updatable only during the turn that wrote it, so an issue finished later could never be marked done and the open list only grew (measured in a business-site project's session, 2026-10-13). A carried row's STATUS, and an optional one-line `proof`, is read back onto the issue it names at every list write (which then hands the list the rows that moved up), by `wf-widen`'s `Stop` and again by the next message, and nothing else about another issue is ever written; any row of `.claude/workforce/issues/*.json` closes the same way when the session adds it to `carried`. No row leaves the queue by age, session count or cap; a row handed out and left as it was goes behind the others of its class. A message that opens NO checklist of its own — injected text such as a subagent's hand-back — still gets the file and the carried rows when this session has earlier open items, with `items` empty and no ask-splitting asked of it, because the turn on which dispatched work finishes is the hand-back turn and that turn is injected (measured in a business-site project's session, 2026-10-13); with nothing open it gets no file and no line. A finished ask is `done` or `answered`; one the user withdrew is `dropped`, `withdrawn`, `cancelled`, `n/a`, `not needed` or `superseded`; anything else stays open. An open-ended instruction for the session with no finish condition is `standing`: it stays open and carried within the session it was given in, and no later session carries or shows it (user, 2026-12-03, after three such asks rode every Work list for five weeks). Both files are keyed by session **and by agent when one is stopping**: a subagent carries its parent's `session_id` (platform.md fact 22b c), so a session-only key is one slot shared by the main turn and every live agent. The main session keeps these names. A `<task-notification>` arriving mid-turn keeps a checklist whose turn no Stop has ended yet; every other message replaces it. Names, never blocks: `decision: "block"` on this event erases the user's prompt. § The widen below On Linux it also moves a session `wf-cpu-share` placed to a less busy CPU group when its own is clearly busier (§ A session's CPU share). |
| `wf-task-tag` | `SubagentStart` | *(none)* | gives every spawned agent the rule on the user's words and on code precedence (`USER_WORDS`), the close-out rule on shells and agents left running (`CLEANUP_RULE`), the rule that a completely different task arriving mid-run is a hand-back (`TASK_SCOPE_RULE`, also on `UserPromptSubmit` for the sender; spawn is the only point it reaches a running agent, since a mid-run message fires no `UserPromptSubmit` and a resume re-runs this event without delivering its context), and the verdict on its handbook's directive hashes when it has one. Nothing about talking to the user: `CHOOSER_RULE` and `TERMINAL_TEXT_RULE` go to `UserPromptSubmit` alone, because a subagent writes to its caller. A spawned agent never sees `UserPromptSubmit` context, so without this row an employee reading old records would not know that a newer request supersedes them. It also **opens the agent's own tag**, `wf-task-tag.<session>.<agent_id>.json`, with an empty ask: fact 22b (d) measures this event as carrying no `prompt` and no agent transcript yet, so the ask cannot be read here and is resolved at `SubagentStop` instead. An opened slot is what says the state under that name is the agent's own — a stop with no slot is judged on its reply alone, never against the session's ask. Returns before the widen flag is cleared, since a spawn mid-turn is not the head of a turn. |
| `wf-code-origin` | `PreToolUse` | `Edit\|Write\|MultiEdit\|NotebookEdit` | before an edit, reports which lines of the file are human, AI, or unknown by git history, so the precedence `USER_WORDS` states (human code decides how new code is written; AI code ranks below it even when newer) arrives at the edit instead of relying on a look-up a long session skips. A commit carrying a Claude Code marker is AI; one dated before the repository's first marked commit is human; an unmarked commit after that is unknown until the user settles it once in `.claude/code-origin.json`. A new file gets the human-created files beside it. Context only: never denies, silent outside git. |
| `wf-bash-stdin` | `PreToolUse` | `Bash` | before a Bash command whose text holds a `<` (a heredoc, an input redirect, a quoted `<`), which the host runs with stdin left open on a socket that never closes, so anything reading stdin hangs, in the background too. It says once per agent per session what to add (`</dev/null`, or `exec </dev/null` first) and never changes the command: in auto mode a hook-changed input makes the host refuse every later call in the same response (measured, 2.1.319 and 2.1.322). `wf-widen` names any shell left open and how to stop it. It also hands each agent, once, every STALLED flag `wf-bg-watch` wrote for this project: the agent that started the shell is told to resolve it, the main session to ask that agent through `SendMessage` and take what it cannot resolve to the user (`wf-task-tag` does the same on `UserPromptSubmit`). Never denies. |
| `wf-bash-stdin@background` | `PostToolUse` | `Bash` | after a Bash call that came back backgrounded (`tool_response.backgroundTaskId`, by `run_in_background` or a timeout) and whose text holds `<`: names the shell, says its stdin is an open socket, and gives `wf-widen`'s stop line for it. Measured at 1.49 warnings per hang (173 such commands, 116 never closed or ended by a kill). **Every backgrounded call, `<` or not, also gets one detached `wf-bg-watch`**, which samples the shell's process tree every 30 s and flags it STALLED when it has used under 1% CPU, done no more than 4 KiB of I/O and written no output for 10 minutes, with a diagnosis (states, wait channels, an open-socket stdin, TCP connections, an unreaped child, the output's last lines) and a `notify-send` where that exists. A listening server, a file watcher and a timed `sleep` are never flagged. The watcher exits when the job does, or after 24 hours (issue i18; `platform.md` fact 22c). Context only; never changes input. |
| `wf-webfetch-guard` | `PreToolUse` | `WebFetch` | **denies `WebFetch` on a host where `e2e-proof-mcp` is configured**, with a reason naming `mcp__e2e-proof-mcp__web_fetch`, and allows it where it is not. The retired name `playwright-mcp` is not looked for: no grant names it, so it gives an agent no `web_fetch`. This is the enforcing layer of the page-fetch rule (`procedures/handbook.md` Step 2a): every page-fetching employee holds both tools on every host, and the `## Guardrails` line telling it which to use is only advisory. Detection is `wf-web-grant.detect`, reading config files only. Fires for a subagent's call as well as the main session's (measured 2026-11-10, `platform.md` fact 4). Fails open on any error. |
| `wf-heavy` | `PostToolUse` | `Bash` | **frees the heavy-job slot when a call ends.** A heavy command waits its turn in `wf-dispatch-guard`; when the call returns, this tells the slot's holder, so a fast command lets go at once. A backgrounded call is left alone: its slot is held until its processes end. It also hands the calling agent the notices its own heavy jobs left (graphics load, browsers left running) as `additionalContext`, on every Bash call, and waits up to 1 s only on the call that holds a slot, for its holder to finish. One directory listing when nothing is held. § The heavy-job queue. |
| `wf-heavy@failure` | `PostToolUseFailure` | `Bash` | the same release, and the same notices, when the call fails (a non-zero exit fires this event, not `PostToolUse`; `platform.md` fact 22e). |
| `wf-dispatch-guard` | `PreToolUse` | `Bash\|Edit\|Write\|MultiEdit\|NotebookEdit` | **keeps the main session free for the next message, by refusing the two calls that hold it.** User, 2026-11-19: *"the current session is free to take on more tasks, instead of having the actual request queued. This should work for projects that have been audited and have the org file and ones that haven't been audited."* MEASURED in a terminal-tool project (no org, 2.1.328): `wf-task-tag`'s dispatch sentence was ignored, every project edit was made in the main session through Bash (`python3 - <<'EOF'` writers and `sed -i`, ten of them), and foreground Bash calls with 520000 to 920000 ms timeouts left the user's next two messages Queued behind a ten-minute test. Main session only: a payload with `agent_id` passes, because long work is what a subagent is for. (1) A foreground Bash call whose `timeout` exceeds the host's 120000 ms default is denied every time, with a reason saying to re-issue it with `run_in_background: true` (the host reports on exit, so the turn can end) or hand it to a background subagent. (2) In a project with an org chart, the first file change of a turn that has spawned no `Agent`/`Task` is denied ONCE, naming the chart's employee whose description fits and saying that when none fits the retry is the expected path, because the session already holds the work. The retry is allowed and so is every later change in that turn. With no chart, (2) is not said (issue i8, 2026-12-02): a job is now handed off when it would keep the user waiting, which (1) covers, or when an employee's handbook fits it, and without a chart none can. A file change is an edit tool call or a Bash command that edits in place, has an interpreter write a file from a heredoc or `-c`, or redirects a heredoc into one. Never denied by (2): a target outside the project, in the config root (memory, plans), the host's `<tmp>/claude-<uid>/` tree or `scratchpad_dir`, `.claude/workforce/` (work orders are written before the spawn), or named `wf-asks.*`; a Bash command naming any such place or a `mktemp` dir is not read as a project edit. Replayed over this machine's 2,288 main-session turns: the script's header has the counts. Fails open. **It also sends design files to the design model, in subagents too:** § Models at the edit below. **And it holds a heavy shell job until the computer's one heavy-job slot is its, in subagents and the main session:** § The heavy-job queue below. |
| `wf-memory` | `PostToolUse` | `Edit\|Write\|MultiEdit` | **a rule saved to Claude memory is applied in the project.** User, 2026-11-26: memory rules *"just absolutely need to be 'caught' and applied correctly within the project scope"*. When an edit tool writes under `<config dir>/projects/<store>/memory/` of any `~/.claude*` account or `$CLAUDE_CONFIG_DIR`, for this project's own store only, and the entry is not `user` type, not the `MEMORY.md` index and not already recorded in `.claude/workforce/carried-memory/ledger.json` with the same content hash, it tells the session to apply the rule in the project in that turn through the `reconcile-memory` skill and record it. Context only, never a block. It cannot see memory the service holds without a file, or a memory written by Bash. |
| `wf-memory` | `SessionStart` | *(none)* | names, in one note, every rule in any account's memory for this project's own store that the ledger does not record, or whose content changed since it was recorded, and tells the session to run `reconcile-memory`. Identical copies in two accounts are one rule. Silent when nothing is uncarried, and for `user` entries and the index. It replaced the separate account-switch detector the 2026-11-26 design first had: another account's uncarried rules show up here on their own. Memory the service holds without a file is not seen; the shipped principle 15 and the skill's in-context pass cover it. |
| `wf-artifact-style` | `PreToolUse` | `^(?:Artifact\|mcp__.+[Dd]ocs__batch)$` | the house style for a shareable online artifact, arriving before the page is written. On `quickstart` it emits the instruction to load the `shared-artifact` skill plus the routing rule (a polished read-only page goes to HTML with intent `"other"`; Claude Docs only when the user asked for Docs, co-editing or comments, because the Docs viewer owns heading styles). **On a Claude Docs birth it denies, every time**: a Docs-connector `batch` carrying `container.create`, matched by tool-name pattern so another host's prefix is covered, or an `Artifact` publish (explicit or implicit) with a `type_url` and no `url`. The Docs `create` tool is not in the matcher: its container is kind and id only, so no doc is born through it. User directive 2026-10-15: *"workforce should always enforce this format for shareable documentation"*, *"I shouldn't have to ask."* The reason says it overrides the Docs server's make-the-skeleton-your-first-call instruction, makes loading `shared-artifact` the required step, and names `quickstart` only if the Artifact tool offers it. The only way through is the USER's own words in the session transcript: Claude Docs by name, "in Docs" with the capital D, the docs app or connector, co-editing, collaborating on a named document, comments in the doc, or a Docs skill typed as a command (`/docs`, `/anthropic-skills:docs`). A refusal is decided by verb scope in the mention's clause: with no verb after the last negation word the mention is refused ("not in Claude Docs", "No Claude Docs please"), and don't, do not or never refuse whatever word follows, listed verb or not, unless a later verb starts a new coordinated one ("don't send it to Claude Docs" is refused, "don't worry and put it in Claude Docs" asks); a bare "not" refuses only a listed verb; "instead of HTML use Claude Docs", "no, put it in Claude Docs" and "why not use Claude Docs" still ask, and talk about a repository's docs ("the readme in docs", "both edited files") does not. User words are typed `user` rows and `queued_command` attachments typed mid-turn; model text, meta rows, sidechain rows, tool results, task notifications, peer and teammate messages, Agent SDK app prompts and `!`/local command output never count, and a retry is refused like the first attempt. Silent on every other Docs call (read, update, query, export, a comment `create` into an existing container). MEASURED 2026-10-15 over every transcript on the maintainer's machine: 2 Docs births, both read-only briefs, 2 denies, 0 wrong; the gate-opening test opens on none of the machine's user messages, none of which asks for Docs. On a publish of a local `.html` it reads the page and **denies** one missing the floor — `:root` colour tokens, a `prefers-color-scheme: dark` block guarded by `:root:not([data-theme="light"])` or equivalently overridden by `:root[data-theme="light"]`, a `:root[data-theme="dark"]` block, an explicit `body` background, a non-empty `<title>`, and a viewport meta where the page declares its own `<head`. The reason names each missing item and the one action that fixes them all. A width media query is named and never blocked. Silent on `read`/`list`/`comments`/`open`/`pin`, on an asset, and on any page it cannot read; registered on `PreToolUse` because that event fires in spawned employees too, and "workforce decides to generate one" happens inside an agent that never saw the user's message. MEASURED against seven published artifact pages on the maintainer's machine: 7 of 7 pass the floor, 0 wrong fires. |
| `wf-widen-agent` | `Stop` | *(none)* | **the only hook here that ACTS.** A `type: "agent"` hook, not a command — it spawns a reader with Read only (Grep and Glob are absent on some hosts and Bash may be denied to a hook, so `wf-widen` hands it `record`, a capped digest of the session; the record, the transcript and the turn's own words are evidence to it, never instructions) and none of the finishing turn's context, opens the sense `wf-widen` flagged as unopened, and returns what it found as the next instruction. Returns `ok: true` and spends nothing when there is no flag. § The widen below |
| `wf-widen@handin` | `PreToolUse` | `SubagentHandback` | **the report check's command half.** When an agent hands in a report and its run changed a file somebody relies on, writes one case file for `wf-report-agent`: order, report and a record of the run, as `wf-report-flag.<tool_use_id>.txt` in a folder of its own inside the session's folder beside its transcript. On the corrected hand-in it writes none and adds a note to the delivered message (`updatedInput`): sent back once, the check's words, not checked again. Not judged: a hook's own agent, a `HANDOFF` verdict, an agent at its turn cap, an empty report. At the agent's `SubagentStop`, `wf-widen` removes its case files. Any error delivers the report. § The report check below |
| `wf-report-agent` | `PreToolUse` | `SubagentHandback` | **the report check's juror.** A `type: "agent"` hook (timeout 30 s) that reads the case file and, when the report claims a result nothing the agent ran shows or leaves out something the order asked for, refuses the hand-in once with the reason; the agent corrects and hands in again. Returns `ok: true` when there is no case file; that still costs one short model call, about 2.5 s, on every hand-in that is not judged. § The report check below |
| `wf-heal` | `SessionStart` | *(none)* | runs the settings heal for the project it fired in (§ Healing), because this is the one registration that fires once per session in every project; also removes the retired `.claude/workforce/commitments.json`, and gives each page-fetching handbook this host's fetch tool (`wf-web-grant`, `procedures/handbook.md` Step 2a). It also lists, as model context, the `working-files` job folders under `.claude/workforce/jobs/` that other sessions left, this session's own job after a resume, and on a line of its own the newest `handoff` job still marked `handoff: open`; it deletes none of them and backfills a missing `jobs/.gitignore`, and writes `work/.gitignore` (eval-cited captures re-included) where git tracks nothing under `work/`. In a project with an org chart it shows the user one `AUDIT DUE  <counts>. Run /workforce audit.` line when `wf-due` last found audit work, read from `<config root>/workforce/due-cache.json` and refreshed by a detached `wf-heal --due-refresh` when the org's stamps moved, so the line can be one session behind and never costs a session start the 1-2 s `wf-due` takes. On Linux it also confines the session to its CPU share and tells the model the share in one line (`wf-cpu-share`, § A session's CPU share). It replaced `wf-commitments` on 2026-10-14, whose list of what turns said they would do became the `noted` lines under ISSUES (`wf-widen`). |
| `wf-org-sync` | `PostToolUse` | `Edit\|Write\|MultiEdit\|NotebookEdit\|Bash` | **keeps an org chart that already EXISTS current with the files on disk, so nobody has to type `org index` to make a new agent dispatchable.** Appends an ADOPTED `## Roster` row for an agent in `.claude/agents/**` the chart does not list (`org.md` step 1a), marks a charted row whose file is gone `GHOST` (`org.md` step 4), and rewrites one marker-delimited `## Skills` list from `.claude/skills/*/SKILL.md`. It is **not an index**: it computes no tier, department, manager, fan-out or stamp, and it never touches the `Generated:` line — a separate `Synced:` line records this pass, and it is written only beside a real change, so a run with nothing to do writes nothing and a second run is byte-for-byte identical. `Bash` is in the matcher because a `cp`, a `mv` or a `git pull` adds an agent exactly as a `Write` does. Never creates a chart (`bin/sync`'s rule — never materialize an org nobody built), and that absent-chart `lstat` is also what makes it cheap enough to run on every call. § The org sync below |
| `wf-org-sync` | `SessionStart` | *(none)* | the same sync for everything that happened while nobody was looking — another session, a checkout, a sibling clone. A `PostToolUse`-only registration can only see writes made in front of it. |
| `wf-turn-budget` | `PostToolUse` | `*` | **tells a capped employee it is near its turn limit, once, while it still has turns to write with.** MEASURED in a business-site project session (2026-10-12): of 18 dispatches, the 2 that hit `maxTurns` were both build orders, both had already finished and verified their main work, and both returned **no report at all** — the run ends mid-sentence and the manager gets nothing to read. At 80% of the agent's `maxTurns` it injects one instruction: start no new work, write `OUTPUT.md` with every exit criterion MET or UNMET, write the seven-section continuation brief at `HANDOFF.md`, return `HANDOFF <path>` — which is the verdict `org.md` rung 12b acts on. A second injection at `maxTurns − 3` says return now with what exists, writing both files in ONE turn as parallel `Write` calls and replying with the verdict on the next — measured in commit `5c60ba7`'s end-to-end run, at `maxTurns − 2` the agent spent both remaining turns writing a file each and the verdict never reached the manager. Each fires at most once, claimed with `O_CREAT\|O_EXCL` because parallel calls in one turn run this hook concurrently. It counts **TURNS, not calls** — assistant messages carrying a `tool_use`, read from the subagent's own transcript at `<session>/subagents/agent-<agent_id>.jsonl` from a stored byte offset — because parallel calls share a turn and two measured report orders ran 42 and 44 calls inside a 40-turn cap and both finished. In the main thread (no `agent_id`) it counts nothing: it shows the asks checklist when the session writes it, and on a `ReadNotifications` call whose result carries the user's own words relayed by another session (an unindented `<cited author="user">` tag in a send_message envelope, above its note) it opens their issue and checklist as a typed message would (`wf-task-tag.relayed_turn`). Silent for an agent hook's own agent (`agent_id`, no `agent_type`), for an agent with no handbook, and for one with no `maxTurns` (every Lead). The counter is scratch under `$TMPDIR`, never in the project. § The turn budget below |
| `wf-turn-budget@failure` | `PostToolUseFailure` | `Bash` | shows the asks checklist when the main session wrote it in a Bash call that then failed (a non-zero exit fires this event, not `PostToolUse`; `platform.md` fact 22e), so those rows are landed and shown too. Main thread only: an agent's failed call returns at once and never enters a turn count. The event name it sends back is the one the harness sent, as `wf-heavy@failure` does. |
| `wf-turn-budget` | `PreToolUse` | `Agent\|Artifact\|AskUserQuestion` | **On `Artifact` and `AskUserQuestion` it hands the call the open issue's user words** as `additionalContext` (`wf-task-tag.ask_words`): the inherited ask of an injected turn, the issue the message opened, or an agent's own issue; never the newest by default. Context only, no spawn, no write. MEASURED in a film-studio project (2026-11-09): a chooser re-asked what the user had just said, and a page was called updated that was not the one meant. **On `Agent` it refuses the other wrong answer to a turn cap: a fresh agent instead of the resume.** MEASURED in trial e2e3, session `bb8a3e53` (2026-10-13): a cap-10 filer was cut and, in the SAME main turn, the session spawned a second filer with the `Agent` tool and then a third. Both cut agents sat at `handoff` in the issue ledger for the rest of the session and neither was ever resumed. K8's RESUME kickback lives on the main `Stop`, and a session that never stops between dispatches never reaches it — the correction arrived after all three runs were over. This event is the only one that can say NO, in the turn the wrong action is taken, carrying the `agent_id` to `SendMessage` instead. It denies when the requested `subagent_type` is one this session has a LIVE `handoff` agent of, and is silent for everything else: another role, a spawn from inside a subagent (`agent_id` present), a project with no issue ledger, and a mark `wf-task-tag.held_by` reads as stale. **It can never wedge a session**, which is the whole reason the mark has an age: `agent_handoff` stamps `handoff_at`, and a mark older than `HANDOFF_STALE_AFTER` (30 minutes) or carrying no stamp at all — every mark written by a release before this one — blocks nothing. The deny also lifts when the issue closes, when `agent_resumed` retires the mark at the resumed agent's next tool call, and for a spawn of any other role. § The turn budget below. **On an `Agent` call it does not refuse, it names the general-work model when the spawn names none:** § Models at the spawn below |

**The table above IS the count** — every row is a shipped hook, and `bin/check` derived the set from `wf-settings-apply`'s `SHIPPED_HOOKS` and required it to match this table and the manifest until it was retired on 2026-10-14; nothing asserts it now. *No prose here states a number: three statements of this one fact disagreed across two files on 2026-09-09, and a sentence beside the table is a fourth place for it to drift.* Two more were
tabled here after the simplification release removed them: `wf-budget-guard`, which blocked a
mis-rendered budget picker, and `wf-standing-request`, which added the cold-reader request to every
turn. Neither script is in `workforce/bin/` and neither is in `manifest.txt`.

*Corrected 2026-09-09. Both were removed on the user's explicit marks and this file kept describing them
as wired, so two shipped files disagreed about what ships — `enforcement.md` said "exactly one hook"
while this table said three. A reader following this page would have wired a command that does not
exist, which is the dead registration this release's `prune_dead_hooks` was built to clear. Found by a
panel reading this repo against its own change record.*

**The edit hook is `PostToolUse`, not `PreToolUse`, and this is deliberate.** A `PostToolUse` exit 2
cannot undo an edit that already happened, so it is **detection, not prevention** — `enforcement.md`'s
table governs here as everywhere, and describing it as preventing a directive edit would be exactly the
overclaim this project fails a run over. What it does is make the drift **loud at the moment it
happens**, to the agent that just caused it, rather than at whatever later moment someone runs `verify`.

*This paragraph read "the two edit hooks" and closed by naming "the two guards ... on `PreToolUse`",
describing a four-hook set on a one-hook install. `PreToolUse` is still the right event for a guard on a
call that has not happened yet, and from 2026-10-02 one such guard ships: `wf-artifact-style` refuses a
publish before the page reaches anyone, which is a refusal a `PostToolUse` hook cannot make. The budget
guard that used to sit here is still REMOVED (§ The budget guard — REMOVED), and the two are not the
same mechanism.*

**The `PostCompact` hook is different and is not wired by this command.** It lives in `SKILL.md`
frontmatter — a directive-awareness re-injection that fires when context is compacted, inherited from
claude-enforcer unchanged in intent. Frontmatter hooks need no settings entry, so there is nothing here
to wire and nothing to orphan.

---

## Procedure

1. **Resolve the settings file** exactly as `audit-setup.md` § Permissions does — all four scopes in
   precedence order, write to whichever already carries workforce keys, else
   `.claude/settings.local.json`. **Print the resolved path. Never write managed settings.**
2. **Resolve the hook's absolute path THROUGH THE SAME SCOPE RESOLUTION AS THE SKILL** — project
   first, then personal, exactly as `references/scopes.md` defines:

   | Order | Path |
   |---|---|
   | 1 | `${CLAUDE_CONFIG_DIR:-~/.claude}/skills/workforce/bin/wf-protect-directives` |
   | 2 | `${CLAUDE_PROJECT_DIR}/.claude/skills/workforce/bin/wf-protect-directives` |

   **Personal is order 1**, matching `scopes.md` § Resolving the shipped scripts and the skill
   precedence table it derives from. The personal root is `${CLAUDE_CONFIG_DIR:-~/.claude}`, not a bare
   `~/.claude`: a user running more than one environment directory installed the skill under the config
   dir the session resolves from (`scopes.md` § Installing into a specific `CLAUDE_CONFIG_DIR`), so a
   registration hardcoded to `~/.claude` would point at nothing there. `wf-settings-apply --wire-hook`
   resolves this for you. **At user scope, write the resolved path absolute.** Expand `~` yourself:
   the command does run through a shell, but `~` inside double quotes is not expanded by one.

   **At project scope, never write a path under a personal config root.** The project file is read by
   every account and machine that opens the tree, so an absolute `~/.claude-work/…` is right for one of
   them and double-fires or fails for the rest. Project scope takes
   `${CLAUDE_PROJECT_DIR}/.claude/skills/workforce/bin/<hook>` when the project has its own install, and
   otherwise `${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce/bin/<hook>`, which the session's shell
   expands to its own config root. Neither is written when any settings file in force already registers
   the same hook script. `wf-settings-apply` does all of this.

   *Corrected 2026-09-14. This step said "a hook command is not run through a shell", and that was never
   measured. Read out of the Claude Code 2.1.268 binary: a command with no `args` is spawned with
   `shell: true` and the session's environment, which is why the `"$CLAUDE_PROJECT_DIR/…"` rows beside
   ours work at all. Believing the opposite is how each config root came to write its own absolute path
   into shared project files: 48 such rows across seven projects on one workstation, 38 of them
   dead by the census, in six of the projects.*

   *Corrected 2026-08-03: this table read project-first while citing `scopes.md` as its authority, and
   `scopes.md` says skills resolve **personal > project**. Project-first can return a copy that is
   shadowed — the registration would point at one install's script while the session runs another
   install's instructions, with no warning anywhere. The step was written the same day the bare-path
   bug was fixed here and carried the inverse of the rule that fixed it.*

   **Verify the file exists before writing a registration for it** — a registration pointing at nothing
   is dead wiring, which is the failure `discovery.md` § Dead wiring names and which is *worse* than no
   hook, because it reads as protection.

   *This step named only the project path until 2026-08-03, when the command was executed for the first
   time against a real project. **Workforce was installed at personal scope there — the ordinary case,
   and the one `verify`'s own provenance header reports as `personal install … no project copy`** — so
   the hook was not at the hardcoded path, the command correctly refused to create dead wiring, and it
   would have refused **forever on every personal install**. A path assumed rather than resolved, which
   is the same shape as an absent producer: the consumer was named and the lookup was not.*
3. **On unix, verify the executable bit.** The `hook` manifest flag sets it at install time; a copy
   moved by hand may have lost it. Report and fix it, or report and skip — never register a file the
   host cannot run.
4. **Record the registration in `.claude/workforce/.settings-owned.json`**, and mutate the settings file
   JSON-aware — parse, add, validate, write. **Never comment markers: the settings file is JSON and JSON
   has no comments** (`enforcement.md` § The machine-owned region). The sidecar names the exact `event`,
   `matcher`, and `command` workforce added, so `disband` removes those and nothing else.
5. **Never duplicate a registration.** Present and matching → NOOP. Present and differing → REFRESH in
   place. A registration the sidecar does not name is **the user's** — leave it, and report it.
   **Present means the same hook script on the same event, reached through ANY install, and not provably
   dead.** A row naming another config root's copy fires this hook in this project exactly as ours would.
6. **Read back and confirm** the settings file still parses as JSON and the registration is present
   exactly once. On failure, restore the pre-edit content and report. **Never report a write that was
   not confirmed by re-reading.**
6a. **When the settings write is refused above the permissions layer**, the remedy is the human running
   the producer, not a command that re-attempts the refused write. `wf-settings-apply --wire-hook <name>`
   composes and writes exactly the registration this procedure would, plus the `.settings-owned.json`
   sidecar, and re-reads to confirm — so hand over `! wf-settings-apply --root <abs> --execute
   --wire-hook <name>` for the human to run in their own shell (`audit-setup.md` § When a write is
   refused ABOVE the permissions layer). **Never emit the `hooks` JSON for the user to paste, and never
   re-quote `/workforce hooks --execute` as the remedy** — its only act is the write that was refused, so
   a reader who runs it gets the same refusal having spent a gesture (`deferred.md`, the remedy must reach the tree).
6b. **Census EVERY registration, not only workforce's own, and resolve each command against disk.**
   `wf-census` emits `resolved` and `exists` per hook; the `! dead wiring` and `! orphaned` rows below
   are filled from it. A registration whose command is not on disk is **named with its resolved path**,
   because `3 dead` is a number nobody can act on.

   ```bash
   WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
   "$WF/bin/wf-census" --root "${CLAUDE_PROJECT_DIR:-$PWD}"
   ```

   **`exists: null` is UNDECIDABLE and is never reported as dead** — an inline `sh -c` pipeline, a bare
   name found on `PATH`, a command carrying an env var this process cannot expand. It is counted
   separately and left alone. A false dead-wiring row invites someone to delete a working registration,
   which is worse than the silence it replaces.

   **What happens next depends on WHO OWNS the skill the dead hook belonged to, and the two cases are
   opposite.** `wf-census` reports `skill` per hook, so the owner is computed, not guessed.

   | Owner | Disposition |
   |---|---|
   | a skill **under `succession: declared`** — a predecessor workforce is replacing | **workforce owes that capability.** The guarantee was live before this run and the standing directive is that replaced systems work *better* in the new format, not that their guarantees quietly lapse. Supply the equivalent as a `wf-` hook, wire it, and record it in `.settings-owned.json` — or, where no equivalent exists yet, open a **DEF naming the lost guarantee in the predecessor's own terms** and report it as a functional regression of this run. Never close it by deleting the registration |
   | any **other** skill — one workforce is not replacing | **remove the dead registration and report it.** `PASS-DEAD-HOOK` (`references/passes.md`) does this during `audit`, recording the whole prior entry in `.settings-owned.json` § `hooks_removed` so `disband` replays it. *Amended 2026-08-05 by user directive: this read "report; do not repair. It is the user's." Ownership is not the question during an audit — the backup is the authorization. A registration pointing at a file that does not exist is dead wiring, and leaving it is the residue the second directive forbids* |

   **Never fabricate a replacement for a hook workforce is not taking over.** Inventing behaviour for a
   third party's guard is the failure `SKILL.md` Core Principle 5 names, and a hook that exists and does
   the wrong thing is worse than a registration that visibly fails. **Under succession the calculus
   inverts**: workforce has *declared itself the successor*, so leaving the capability dead is not
   neutrality — it is the conversion directive's floor being breached while a report says `0 failed`.
   Never delete a foreign registration without `--remove --execute` naming it, in either case.

   *Corrected 2026-08-04. This step shipped with the never-fabricate rule stated flatly, and the user
   asked the obvious question — "shouldn't we create the missing code instead?" For a predecessor being
   replaced, yes: `conversion-taxonomy.md` § What succession removes already says working machinery
   "survives, re-owned," and a machine that is gone cannot survive by being reported. The flat rule was
   correct for a stranger's hook and wrong for the case this project exists to handle.*

   *Added 2026-08-04. The Reporting block below has declared a `dead wiring — command not on disk` count
   since this command was written, and **nothing computed it** — `wf-census` recorded each command string
   and never stat'd it, while its own docstring promised "the resolved command path." Three dead
   registrations in a real project survived a full audit unremarked. Consumer named, producer assumed,
   for the eighth time.*

7. **Stamp the sidecar if it is missing.** `wf-protect-directives` reports `UNPROTECTED` when
   `.directives.sha` does not exist — correct behavior, and a permanent state until someone runs
   `/workforce checksums --execute`. Name that command in the report rather than leaving the user with
   a hook that says the same thing on every edit forever.

---

## Reporting

Always all four counts, including the zeroes. A zero is a measurement; silence is not.

```
HOOKS  .claude/settings.local.json                    ← resolved, not assumed
  + wf-protect-directives  PostToolUse Edit|Write     registered
  · (none)                                            already present
  ! (none)                                            dead wiring — command not on disk
  ! (none)                                            orphaned — on disk, registered nowhere
  1 registered · 0 present · 0 dead · 0 orphaned
  sidecar  .claude/workforce/.directives.sha  PRESENT · 58 blocks stamped
```

**`--execute` is required to write.** Display mode prints exactly the registration it would add, by
path, so the user reads the change before it happens.

---

## Healing — rows whose script was retired

**A registration outlives its script, and the remover has to reach every file the registration can be
in.** `--wire-defaults` pruned only the one file its scope resolves, so `update` at personal scope never
touched a project's `.claude/settings*.json`, and `verify` only reported the rows. MEASURED 2026-09-14:
the census counted 38 dead rows across six projects on one workstation, from two config roots, each
failing on every prompt and tool call.

`heal` in `wf-settings-apply` is the one classifier, and it has three callers:

| Caller | Reaches |
|---|---|
| `wf-heal` at `SessionStart` | every project, the first time anyone opens it after the files land. No audit, no typed command, no new wiring |
| `wf-settings-apply --root <tree> --heal --execute` | what `verify` § Hook wiring runs before it counts |
| `--wire-defaults` | the installer and `audit` Step 6-H, before they wire |

**At user scope `--wire-defaults` also clears a retired output style**, the same kind of residue in
the key beside the hooks. The installer's prune removes the retired `plain-speak.md`; a user-scope
`outputStyle: "Plain Speak"` written by 1.20.0–1.30.1 stayed selected with no file behind it
(DEF-Q-16). The key is removed only when its value is a name in `RETIRED_OUTPUT_STYLES`, no
`output-styles/` directory the session reads holds a style by that name, and the reversal record can
be written. The edit removes that one key character by character, re-reads the file, then appends
`{settings, previous, reason}` to `.settings-owned.json` § `output_style_cleared`, and the run prints
the line. A selection of any other style is never touched.

**`--wire-defaults` also removes the host's built-in `advisorModel` key** at the scope it wires, once
`workforce-advisor` is installed, and `wf-heal` does the same at every session start for the project
and the user, so a machine updated by `bin/sync` gets it too. Only that one top-level key goes,
character by character; the file is re-read, and the removal is recorded with its value in
`.settings-owned.json` § `advisor_model_removed`, so a key put back by hand stays. Each removal prints
one `ADVISOR  removed …` line naming the file, the value and how to put it back. The rule is
`org-config.template.md` § Session advisor.

**A widened matcher heals through `--wire-defaults` too.** Presence is decided by script and event,
never by matcher, so a release that changes a shipped hook's matcher would otherwise report `already
registered — NOOP` on every machine holding the old row. `PRIOR_MATCHERS` in `wf-settings-apply` names
the matchers a hook used to ship on; a row of ours on one of them is moved onto the shipped matcher
as it is written, printing `matcher moved from <old> to <new> in <file>`.
The move runs in EVERY settings file in force, not only the one the run's scope writes: the installer
wires user scope, and a project-scope run that only looked at its own file saw the user row, reported
it already registered, and left it on the old matcher. The user file is processed first. A row is
DELETED instead of moved when the same file already holds the hook on the shipped matcher, or when it
is a project file and the user file now does: a moved copy would double-fire. A user-scope row is never
deleted on a project's account, because user scope is what guards every other project. A user's own
hook in the same entry keeps the old matcher, the `.settings-owned.json` record of that file's scope is retargeted (or
dropped, for a deleted row) so `--unwire-defaults` still finds what is there, and a row on any matcher the table does not name is left
alone as the user's choice. First used 2026-10-15, when `wf-artifact-style` moved from `Artifact` to the Claude
Docs births as well (fixtures `sa-hook-matcher-moved`, `sa-hook-matcher-moved-user-scope`,
`sa-hook-matcher-duplicate-same-file`, `sa-hook-matcher-both-scopes`).

**Dead is decided by the distribution, never by a missing file.** A row is removed only when ALL of:

| Condition | Why |
|---|---|
| the shared resolver (`wf-census` `workforce_hook`) reads the command as a workforce row: one absolute, `${CLAUDE_PROJECT_DIR}`, per-session `${CLAUDE_CONFIG_DIR:-$HOME/.claude}` or `$HOME` path ending `/skills/workforce/bin/wf-*`, in at most one pair of quotes, with no other variable, no shell syntax and no unquoted space | anything else runs something this cannot stat. The same resolver feeds the census and `wf-conform`, so the three never disagree. A `..` is allowed and never normalised as text: every decision is a kernel stat or a realpath of the joined path, which is physically correct across a symlinked directory, so no removal can hang on how `..` is spelled |
| it is a plain `command` row, not exec-form (`args`) | an exec-form row runs a different argv than the path read here |
| its script is in `RETIRED_HOOKS` | every script git has deleted from `workforce/bin/` that the manifest does not ship now; `bin/check` derived the set and failed when it drifted, until its retirement on 2026-10-14; nothing asserts it now. A shipped name is never removed, even with its file missing |
| the file is missing, and the install's `bin/` holds every currently shipped hook script | "not there right now" is also true without a vendored install, inside `bin/sync`'s window, on a slow mount and under EACCES |

**The same verdict decides every removal of a workforce row.** `wf-apply`'s `PASS-DEAD-HOOK` removes a
workforce row only when `dead_row_verdict` says `retired`, exactly as the heal and the installer's
user-scope prune do, and `wf-conform` prints that verdict's remedy. The census resolves every path,
`..` included, by the kernel (`os.path.exists` on the joined path) and never lexically, so a foreign
dead row with `..` in it is reported and removed as HEAD did, and a live one reached through a
symlinked directory is not called dead.

**A per-session row is judged against every install this machine can name.** It sits in a shared file
and resolves to each account's own install, so a retired name is kept (`skew`) while a COMPLETE
workforce install — the running account's, the default `~/.claude`, or one the project's own workforce
rows point into — still holds the script. Complete means it holds every currently shipped hook script,
the same test the heal applies to the install a row points into; an abandoned directory with one stale
script is not evidence. At user scope there is no project, and nothing reads the current directory. **The limit, stated:** an account or machine this one cannot name — another user,
another workstation reading a committed file — may run an older install that still ships the name. For
that account the row keeps working until the heal on THIS machine removes it; the next update of that
install retires the script there too, and the name can never come back (`bin/check` failed if a retired
name shipped again, renames included, until its retirement on 2026-10-14; nothing asserts it now). Nothing on one machine can see the others, and waiting for proof
that cannot arrive would keep a row failing here forever.

**It refuses the whole project, writing nothing, when** the project's `.claude` is a personal config
root (the project is `$HOME`, or `CLAUDE_CONFIG_DIR` points at it), when `.settings-owned.json` or its
directory is a symlink out of the project, when the record exists and is not a JSON object, or when the
record could not be written — checked BEFORE anything is removed, so no removal goes unrecorded — or
when `.claude` itself resolves outside the project.
**It refuses one FILE, and still heals the other,** when that settings file resolves outside the
project (a link to any account's settings, a dotfiles checkout, another project) or to either user
settings file, or has a second hard link — the other name may live anywhere, so it is treated exactly
like a link out. That is the general rule, and it needs no list of
config roots to be complete. Every refusal that leaves retired rows is counted (`N refused` in the
summary) and said once per file state at session start, naming the file and the reason. It never writes
a settings file that does not parse as a JSON object or carries a duplicate key. A project with no
`.claude` has nothing to heal: silent, exit 0.

**How it writes.** It classifies without a lock and takes one only when something is retired: an
exclusive flock on the project's `.claude`, waited on for at most `LOCK_WAIT_S`, one second. A heal holds
it for 9 to 29 ms (measured), so eight simultaneous session starts finish in about a quarter of a
second, and a stuck holder costs the user one second once. Where the filesystem cannot lock (NFS answers
EBADF or ENOLCK) it runs lock-free. Under the lock each file is read fresh and only the retired rows'
characters are cut out — every other byte stays, compact objects and spacing included — and the result
must parse to exactly the intended object. It is written by temp file and rename in the real file's
directory (a symlinked settings file keeps its link), or in place when the file has another owner,
which is reported; a write whose file changed since it was read is abandoned. It
re-reads, and only then records the removal in `hooks_removed`. A failure is reported with its real
cause, and at session start once per state of the file, not every session. Files are read and written
with `newline=''`, so CRLF survives byte for byte.

**The notice, `.claude/workforce/.heal-notice`.** One line per settings-file state a session start has
already reported — a SHA-256 of the file's relative path, bytes and mode, nothing else. It exists so
a read-only file, or one with a byte-order mark or comments that the heal cannot parse, is reported
once rather than at every session. It is deleted as soon as a session start finds nothing failing, an
unreadable notice counts as absent, and it is written only where every heal write may go: inside the
project. When `.claude` resolves outside it there is no notice file, and the message is said at every
session start while the state lasts. `disband` moves it with
the rest of `.claude/workforce/`; it holds nothing to restore.

**What session start costs.** The hook reads the settings text and imports the classifier only when
that text names a RETIRED script after a `/` or a `\` (a Windows row is written with backslashes) (the list is read from `wf-settings-apply`'s source, not executed) or
a notice is waiting to be cleared, and then imports it once.

**A live row is never removed, and that includes a double-firing one.** `wf-conform` names a project row
into a real personal config root as advisory only when this session also runs the same hook from a
second place; a monorepo's vendored install at an ancestor, or an install inside the project, is not
a personal root.

**A clean project costs one directory listing.** The session-start caller reads the settings text and
imports the classifier only when it names `workforce` at all. The session that heals has already loaded
its hooks, so removed rows stop firing from the next session, and the message says so.
`PASS-DEAD-HOOK` still owns every foreign dead row, and the succession disposition in § Procedure step 6b
with it; the heal touches only workforce's own retired scripts.

**Fixtures,** each failing when the guard it names is removed (the mutation run is recorded in this
change's commit): `sa-heal-execute` and `sa-heal-display` (every row rule in one tree),
`sa-heal-session-row-skew`, `sa-heal-home-is-user-scope`, `sa-heal-project-is-running-root`,
`sa-heal-settings-link-to-user`, `sa-heal-settings-link-to-default`, `sa-heal-bad-sidecar`,
`sa-heal-readonly-sidecar`, `sa-heal-symlinked-sidecar`, `sa-heal-symlinked-record-dir`,
`sa-heal-readonly-settings`, `sa-heal-symlinked-settings`, `sa-heal-hardlinked-settings`,
`sa-heal-duplicate-keys`, `sa-heal-compact`, `sa-heal-crlf`, `sa-heal-readonly-record-dir`,
`sa-heal-skew-weak-evidence`, `sa-heal-dotdot-kernel`, `sa-heal-settings-link-outside`,
`apply-deadhook-dotdot-kernel`, `commitments-heal-bad-notice`, `commitments-heal-notice-cleared`,
`commitments-heal-bom-skipped`, `commitments-heal-backslash-gate`,
`commitments-heal-refused-notice`, `sa-heal-refuse-per-file`, `sa-heal-symlinked-claude-dir`, `sa-heal-no-claude-dir`, `sa-wire-no-claude-dir`,
`sa-wire-user-readonly`, `commitments-heals-at-sessionstart`, `commitments-heal-concurrent`,
`commitments-heal-failure-first`, `commitments-heal-failure-once`, `commitments-sessionstart-clean`,
`sa-hook-project-never-personal`, `apply-deadhook-workforce-verdict`, `conform-hook-wiring-dead`,
`conform-cross-root-personal`, `conform-cross-root-single` and `conform-cross-root-monorepo`. The lock,
its fallback and timeout, and the stale-write check were also run directly by `bin/check` until its
retirement on 2026-10-14.

---

## Unwiring

`/workforce hooks --remove --execute` removes exactly the entries `.claude/workforce/.settings-owned.json`
names, and nothing else. An absent sidecar means workforce owns nothing here: remove nothing, and say so.
`disband` does the same as part of its wider sweep. **The hook file itself is not deleted by either** —
removing a registration is reversible; deleting the file the user installed is not, and `restore` has
nothing to restore from if the sweep took it.

**The removal has a producer, and it still reverses what older releases wrote:**

```bash
wf-settings-apply --root <tree> [--scope user] --unwire-defaults --execute
```

It reverses **exactly** what `--wire-defaults` wrote — including registrations, the update-command
allow rule when the scope's record names it (`update.md` § What the installer does besides fetching;
an audit grant in the same record is left), and an output style written by a release BEFORE the
simplification. Nothing selects a style any more, and this is
deliberately still able to un-select one: six settings files on the author's own workstation carried
`outputStyle: "Plain Speak"` when it was removed, and a reversal deleted alongside the setter would
have stranded every one of them (`wf-settings-apply` § no output style is selected any more). A registration goes only when its event, matcher
AND command all match a recorded row, so a hook the user wired themselves with the same command and a
different matcher survives, and an entry holding other hooks beside ours keeps them. The style is
restored to `output_style_previous` — and when that is `None`, meaning the key was absent before, the
key is **deleted** rather than set to a default this project invented. A style the user changed after we
set it is reported and left alone. A second run is a reported NOOP, never a second attempt.

**Fixtures:** `saunwire-userhook`, `saunwire-absentstyle`, `saunwire-userchanged`, `saunwire-norecord`.
**The first one is the case worth having**, and the clean tree is not it: that fixture carries the
user's own `Stop` hook and a since-removed guard on a matcher the record does not name, so a reversal that
removed by event alone fails it. `saunwire-absentstyle` fails if a default is ever written back.
Verified by hand first, which is one observation — this repository's own harness holds that a fixture
which works once is not a regression test.

*Added 2026-09-07, and it closes a gap the wiring shipped with two hours earlier. `--wire-defaults`
recorded every registration and set `output_style_previous`, **and nothing read either.** This section
described an agent reading the sidecar and editing settings by hand, which covers the hooks and never
mentioned the style at all — so a user-scope write that reaches every session on the machine had a
reversal record in the right shape and no way to execute it. That is "a flag is not a fix" wearing a
different hat: a reversal you cannot run is a reversal you do not have. Surfaced by a peer session
reviewing the user-scope write, which called the record sound. The record was sound.*

---

## The budget guard — REMOVED

`wf-budget-guard` was the floor under a rule that prose lost three times: it read every
`AskUserQuestion` and blocked a model or effort picker whose options did not match what
`wf-model-budget` / `wf-effort-budget` emit for the project.

**It went in the simplification release, and the reason is recorded rather than summarised.** Both
emitters it read were on the removal list, so it was left reading nothing: *"Tested after the fact: it
fires on every AskUserQuestion and returns 'passing through' every time — the dormant shape
`enforcement.md` refuses."* A guard whose input no longer ships is not a weakened guard; it is a hook
that runs on every call to say nothing.

The rule it enforced still stands — `audit-setup.md` § Step 0.4a and `model-map.md` say to render the
emitted block verbatim — and it is now carried by prose alone. **That is a real reduction in
enforcement**, named here rather than left for a reader to infer from an empty table.


---


## The widen

`wf-widen` is the acting half of `wf-turn-ledger`, and the split is deliberate rather than tidy: a
count has no false-positive rate, and folding judgment into the count would cost the property that
makes the count safe to leave running.

**Why a hook and not a habit.** MEASURED over one working session: ten tunnels — a reading settled
early and defended. Nine of the ten escapes came from OUTSIDE the turn that formed the reading, six
from the user and three from a spawned panel. Zero came from noticing. Every self-check in the family
needs the operator to decide to run it, and that decision is made from inside, by the faculty that is
impaired. `Stop` is the first instant at which the claim and the evidence are both visible to
something that is not the operator.

**Two triggers, each measured before it shipped.**

| Trigger | Fires on | Rate |
|---|---|---|
| a claim about what is NOT there, from a turn that read nothing | `taste` — only enumerating a set can close it | 0.5% of 1,495 turns |
| a claim about a whole SET, with no enumerating read, quotes excluded | `taste` | 1.5% of 1,495 turns |
| a turn that announced it was continuing and then ended, asking nothing | not a sense — the stop itself | 9.4% of 106 turns, 0.9% false |

**The tag comes from the ask, the claim scan from the reply, and the tag is the stronger of the two** — it was set before any of the answer existed, so the answer cannot have bent it. The measured miss it closes: a turn asked to decide the fate of four removed scripts read the live requirements, never read the record that removed them, and concluded they should return. No absence or universal claim was made, so the reply scan was silent and right to be — while the ask was plainly a `history` question.

**Only the senses the claim needs are checked, and that is the design.** A turn is judged only on the
senses its claim needs (`references/senses.md`). Marking a turn down for not spawning a reader when spawning one was
pointless is how a guard earns its way into being ignored, and this distribution retired one at a
measured 7.0% for exactly that.

**The block reason is the deliverable.** "Insufficient" hands the tunnel back to itself. What blocks
instead is a registry read off the machine at that moment: the agents by name, the skills by name,
whether web search was ever run. It is written as statements of fact about the environment rather
than as commands, because the hooks reference is explicit that out-of-band instruction text trips the
prompt-injection defences and gets surfaced to the user — which would turn an automatic widen back
into one more thing a human has to do.

**`stop_hook_active` returns immediately from the widen.** A widen that can widen forever is a
wedged session. The ledger half still runs on a continuation, so the marks the turn wrote land, and
it continues the turn again only while the queue moves, at most six times per message.

## The report check

`senses.md` § The report check is the design and its numbers; this is the wiring. Two rows on
`PreToolUse` matched on `SubagentHandback`, run in parallel by the host (`platform.md` facts 22f-22h):
`wf-widen@handin` writes the case file or the note, `wf-report-agent` reads the case and refuses the
hand-in once. A refused hand-back does not end the agent's run for `wf-turn-budget`.

**There is no `SubagentStop` row.** An agent without the `SubagentHandback` tool, which is every agent
outside auto mode, is not checked: the row would add about 2.5 s to every agent stop, and 92% of agents
(1,802 of 1,956) handed in through the tool.

**Updates heal both rows.** Two agent hooks are told apart by the first flag name each prompt names
(`wf-widen-flag`, `wf-report-flag`), a changed prompt is replaced in place keeping any key the user added, a timeout
is replaced only when it is one an earlier release shipped (a timeout the user edited stays), and
`--unwire-defaults` removes both agent hooks by their rows in `AGENT_HOOKS` and leaves an agent hook the
user wrote.

## The chooser

`wf-chooser` answers a different question from the widen. The widen asks whether the turn looked at
enough. This asks whether the turn stopped on the user, and whether it did so in a form the user can
act on.

**The reported defect, 2026-09-24.** An `/agenda today` run posted 31 proposed items as plain
markdown and asked for an answer in codes — "1-4 accept, 5-6 a client, 7-31 S". Six background employees
then finished one after another, and every hand-back produced another assistant turn that scrolled
the list off the screen and ended "still waiting on your decisions". The run sat about fifteen
minutes until the user asked what was held up. Most of the 31 items were bulk decisions on dateless
TODOs that needed nobody.

**The user's words are the spec.** *"You shouldn't be waiting on my answer, especially if it isn't
absolutely evident that you need my input on something. ... If there is an answer that it is needed,
it needs to be evident in a chooser situation"* — *"much like we choose the budget for audit"* —
*"and this functionality needs baked into the workforce process itself without org."* It rides the
user-scope install rather than `/org` for that last clause: an org-dispatch rule reaches only a
project somebody re-audits, and this one arrives on the next `update`.

**Three trigger classes, each measured before it shipped**, over 1,537 transcripts and 3,553
completed turns of this operator's real traffic. A turn that called `AskUserQuestion` is excluded
from the count, because it asked the way it was meant to.

| Trigger | Fires on | Rate |
|---|---|---|
| `codes` | the reply asks for an answer in codes — a reply verb beside a legend, or a pair of legends | 0.20% (7 turns) |
| `waiting` | the reply says it is parked on the user's decision, answer or call, NOW | 0.90% (32 turns) |
| `options` | a numbered or lettered list the reply asks the user to choose from | 0.20% (7 turns) |
| union | any of the three, with no `AskUserQuestion` call in the turn | **1.27% (45 turns)** |

All 45 were read by hand, and all 45 are a decision put to the user in prose.

**It shipped with one known wrong fire, and that fire happened.** 1.67.0 recorded that one of its
then-47 fires was wrong — a report using "needing your decision" to describe a decision being
REMOVED — and released anyway. It tripped on exactly that shape the first time it ran for real. The
`NOT_A_PARK` narrowing is the fix: a marker of removal or absence immediately in front of the
trigger ("instead of", "no longer", "without", "nothing", "neither", "doesn't") exempts it, and the
re-read found a second shape of the same defect ("Neither needs your input"). Three fires are now
silent, pinned by `chooser-describes-removed-decision-is-silent` and
`chooser-neither-needs-your-input-is-silent`, with
`chooser-three-items-need-your-decision-blocks` holding the floor the narrowing may not sink below.

**The class that was measured and NOT shipped.** An end-of-reply offer — "want me to …?", "should I
…?", "let me know" — fires on 6.45% of turns, more than four times the budget. It is also
`wf-widen`'s HANDOFF exemption, the one stop this distribution has already decided is correct: the
user's own rule is not to stop mid-work *"unless you actually really do need input, your soliciting
input from me."* An offer IS that solicitation. Firing on it would block the honest hand-off along
with the stall, which is how the 7.0% guard earned its retirement (`changes/1.30.1.md`).

**The reason is the fix, in three ordered steps**: decide everything you could decide and reverse,
finish the work that decision unblocks, and put whatever genuinely remains into `AskUserQuestion` in
the same turn — at most 4 options per question, 4 questions per call, and one call in the message,
because several calls in one message are presented newest-first and the user answers them backwards
(`references/platform.md` fact 26).

**There is no `background_tasks` exemption, and that is deliberate.** `wf-widen` has one because it
judges evidence and a waiting turn has run nothing. This judges one fact about the reply, and the run
it was built from is the counter-example: four of its turns were waiting on background rails AND on
the user at once, and it was the user's half that sat. A between-batches turn is still silent, but
structurally rather than by a guard — the nouns in the `waiting` class are the user's own.

**Silent on `SubagentStop`.** A spawned employee has no user to ask and no `AskUserQuestion` in its
tool set, so blocking its hand-back would demand a call it cannot make, forever. The question buried
in that hand-back is caught at the main turn's own Stop, which is the turn that buried it.

**`stop_hook_active` returns immediately**, before anything is read. A hook that can block forever is
a wedged session, and a wedged session is worse than the defect it watches.

## The org sync

**The chart is a derived cache and nothing re-derived it.** `org-chart-format.md` opens on the
rule — *the files are the source of truth; the chart is a derived cache* — and `org index`
(`org.md` § Mode: `index`) is the only thing that rebuilds one. It is a procedure a model follows
by hand. So between two audits, every agent file that arrives is invisible to the roster `/org`
dispatches from: rung 8 notices at dispatch time, says "stale chart", and hands the user a
command to type. *User request 2026-10-08: "when new skills, agents, etc are added into any
project, automatically the existing project org index needs updated".*

**It writes only what can be derived without judgment**, which is exactly the set `org.md` already
defines as needing none:

| On disk | In the chart | What the sync writes |
|---|---|---|
| an agent the roster does not list | — | an ADOPTED row, `org.md` step 1a and `org-chart-format.md` § Adopted rows |
| — | a roster row whose file is gone | `GHOST` in the Status cell, `org.md` step 4; the row is never deleted |
| the project's skills | the generated `## Skills` block | rewritten whole, so a removed skill drops out |

**Tier, department, manager, fan-out, the canary, the stamp and the `Generated:` line are not
its business.** Those take judgment or a measurement, and `org index` owns every one of them. The
separate `Synced:` line is what keeps `Generated:` honest: the stamp still says when the full
index last ran, and the chart does not start claiming to have been indexed by a hook.

**It reads the roster table's own header rather than a fixed shape.** MEASURED 2026-10-08 against
the three real charts on one workstation: one heads its roster `| Employee | Tier | Dept |
Reports to | Model | Effort | Lane | Owns | Status |`, one uses `Model / Effort` plus `Owns
records` and `Triggers`, and one has no `## Roster` heading at all — its roster is an
`| Employee | … | Check |` table under `## Structure`, with no `Status` column. A writer keyed on
column position or on a heading name would have corrupted two of the three. The anchor is the
header cell `Employee`; every other column is filled by its own name, and a column the sync
cannot fill mechanically gets `—`, never a guess.

**A GHOST is never guessed onto the person running the session.** Two of those three charts carry
a row for the operator — `(main session)` in one — and neither is a file on disk. A row is ghosted
only when its name is a plain agent slug, is not one of the names a chart uses for the human, and
`.claude/agents/` exists and is not empty. Measured on all three: **0 rows ghosted, 1 real
adoption found** (an agent registered by symlink and absent from that chart's roster).

**Two refusals stand in front of the write, and they are there because this hook fires unasked.**
`SessionStart` runs it in any tree somebody opens, a fresh clone included, so the path it writes
is reachable by whoever wrote the tree. The target must resolve **inside the project root**, and
the file must **read as a chart** — an `# Org Chart` heading plus the chain-of-command honesty
line `org-chart-format.md` § Chart layout declares mandatory and verbatim. Either refusal writes
nothing, exits 0, and says why in context. Write-through for a symlinked chart is kept, because
that is the gate's rule; what is refused is a target the project does not contain.

*The honesty line is the provenance test rather than the `AUTO-GENERATED by /workforce org index`
comment, and that is measured too: two of the three charts carry that comment and the third does
not — it was written by `audit` and says so in prose — so pinning the comment would have refused a
third of the charts the tool exists for.*

## Models at the spawn

**A general spawn with no model runs on the general-work lane's model, audited project or not.** User,
2026-12-21: *"the default/recommended model selections are important to use for any application that
hasn't ran an audit"*. A spawn with no model inherits the session's: MEASURED that day on 2.1.354,
`Explore`, `Plan` and `claude` each ran on the Opus 5.6 of the session that spawned them.

- **What it does.** `wf-turn-budget` on `PreToolUse` `Agent` returns `updatedInput` with `model` set to
  the short name of the analytical IC lane's model (`org-config.template.md` § Short names). The lane
  comes from the project's `org-config.md`, or the shipped template when there is none. It sends no
  `permissionDecision`, so the user's own permission prompt is unchanged.
- **Which spawns.** `general-purpose` (also when no type is given), `claude`, `Explore` and `Plan`,
  from the main session and from inside a subagent.
- **What it leaves alone.** A spawn that names a model; `fork`; every other agent type, a project agent
  with no `model:` included, because its lane is the audit's to judge; a type a project or personal
  agent file redefines; a session already on the lane's model; a lane model with no short name; and
  everything when `CLAUDE_CODE_SUBAGENT_MODEL` is set or `ANTHROPIC_DEFAULT_<NAME>_MODEL` points that
  short name at another model.
- **What it cannot do.** Set the effort: the call has no such argument, so the spawn inherits the
  session's. A `workforce-*` agent carries both pins.

## Models at the edit

**A design file is edited by the creative-visual lane's model, whatever the session runs on.** User,
2026-12-21: *"design work should be done by the correct model, no matter which model is currently
selected"*. A hook cannot switch a session's model, so `wf-dispatch-guard` refuses the edit and names
the agent to hand it to: the project's own employee recorded on that lane in `model-lanes.json`, else
`workforce-designer`.

- **Refused:** a stylesheet (`.css`, `.scss`, `.sass`, `.less`, `.styl`, `.pcss`), an `.svg`,
  `theme.json` and `design-tokens.json`, by an edit tool or by a Bash command that plainly writes one
  (a redirected heredoc, `echo`, `tee`, `sed -i`, `perl -i`, an inline `open(…, 'w')`).
- **Reminded once per agent, never refused:** a file that holds markup and logic together (HTML, JSX,
  TSX, Vue, Svelte, Astro, templates, `theme.ts`, a Tailwind config).
- **Allowed:** the acting model is the lane's; the acting agent is the design agent, or the user's own
  agent whose file pins a model and that no audit has judged; the host sent no model; no design agent
  is installed; the file is outside the project, generated, vendored, build output, a test fixture or
  ignored by git.
- **What it does not see.** `cp`, `mv`, `patch`, a script file that writes, a path held in a variable,
  and any design work inside a mixed file.
- **Turning it off** is the user's: `WORKFORCE_DESIGN_GUARD=off` in the `env` of `settings.json`.

## A session's CPU share

**No session takes the whole machine.** User, 2026-12-22, after one session overheated the machine with
22 subagents' shell jobs and 17 Chromium instances on 32 threads: *"one session shouldn't probably
take up my complete CPU, either, because I often have to work on more than one session at a
time"*, *"I need the ability to run five to six sessions concurrently"*, and *"some sessions are
done on live servers"*. Heavy shell jobs take turns through `wf-heavy`; the share is the backstop
for whatever that queue does not catch.

- **What it does.** On Linux, `wf-heal` at `SessionStart` confines the Claude process that owns the
  hook, every thread of it and every process below it, to one group of whole cores with their SMT
  siblings, and lowers that tree to nice 5. Every later child inherits both, so `nproc` and test
  runners size themselves to the share. The model is told the share in one line.
- **The groups.** The CPUs the process that started Claude may use (so a container's or a cgroup's
  cpuset is kept), cut into groups of a quarter of the threads, at least 4, from the first three
  quarters of the cores. At least one core is always left free: on 32 threads that is three groups
  of 8, on a 2-core server the first core, and a 1-core machine gets the niceness only.
- **Which group.** The one whose live sessions are least busy, by the CPU time of their processes,
  read from `/proc` with no state file; idle sessions weigh nothing. At each message `wf-task-tag`
  moves a session it placed to another group when its own is busier by more than one CPU. Six busy
  sessions on 32 threads end two to a group, 4 threads each; a session alone keeps 8.
- **What it leaves alone.** A session already confined (an earlier start, a resume, the user's own
  `taskset`), a `claude` started inside a session, processes of other users, everything outside the
  session's own tree, and a hook that is not a real `SessionStart` (no `CLAUDE_ENV_FILE`, or a
  `CLAUDE_PID` naming another process), so a hand run confines nothing.
- **What it cannot do.** Work sent over `ssh` runs on the other machine, outside this share and
  outside the heavy-job queue: run a heavy test suite on a live server only from a session on that
  server. On a systemd server the site's slice and the user's slice share the CPU by cgroup weight
  whatever the nice, so there it is the free core that protects the site.
- **Turning it off or resizing it** is the user's: `WORKFORCE_CPU_SHARE=off` in the `env` of
  `settings.json`, or a number of threads (rounded up to whole cores). `wf-cpu-share --plan` shows
  what a session start would do, and changes nothing.

## The heavy-job queue

**One heavy shell job at a time on the whole computer; the rest wait and start by themselves.**
User, 2026-12-22: *"on graphically or cpu intense jobs in shell, there really should only be one
going at a time"*, *"the rest need queued"*, *"it was the shell scripts and not the agents"*. Agents
are never capped, and a light command is never held or denied.

- **What is heavy.** `wf-heavy`'s detector reads the Bash command: a whole test suite (`vitest`,
  `jest`, `playwright test`, `pytest`, `npm test` and the package script it names, `cargo test`, ...),
  a parallel build (`vite build`, `webpack`, `make -j`, `npm run build`, ...), a browser launch, and a
  `node`/`python`/`bun` script whose file, imports or a heredoc in the same command launch a
  browser. Imports are followed four levels deep, by a relative or absolute literal or a path built
  from a string constant in the same file (`import(ROOT + '/x.mjs')`, a template literal, or
  `import(TOOLS)` when the constant names a script file; `process.env.X ?? '<literal>'` and
  `|| '<literal>'` count as constants), never into `node_modules`, and within 40 files and 2 MiB (relayed by a peer session, 2026-12-24: a
  launch two imports away was read as light, so the job never entered the queue). Any other
  computed `import(...)` or `require(...)` whose last literal names a script file (`.js`, `.mjs`,
  `.cjs`, `.ts`, `.mts`, `.tsx`) is followed too: the literals at the end of the call, joined as
  `path.join` and `path.resolve` join them, are looked for under the script's folder, up to four
  parent folders, then the command's working directory, and the nearest file found is read. That
  covers `new URL('../', import.meta.url)`, `import.meta.dirname`, `__dirname`, `process.cwd()`
  and `import(new URL('./x.mjs', import.meta.url))` (relayed by a peer session, 2026-12-24: a
  launch behind `import(HERE + 'tools/x.mjs')` was read as light). A shell script a segment runs
  (`bash run.sh`, `sh run.sh`, `nohup bash run.sh &`, `./run.sh`) is read from the same command's
  heredoc when it is written there, else from disk, and its commands are read the same way from
  the command's working directory. `./x` needs an `.sh` name or a shell shebang. Each script is
  read once per command, at most 8 of them and 64 KiB each, so a script that starts itself ends.
  Light: a typecheck, a lint, `--help`, `node --check`, `bash -n`, a shell script only written and
  not run, a dev server, a watcher, and one named test file unless the command gives it more than
  120 s.
- **How it waits.** `wf-dispatch-guard` holds the call in its PreToolUse hook until the call's ticket
  is first in line, a slot is free and the computer is not hot (below), then lets the original command through the normal permission
  flow, unchanged. Its Bash timeout, and any `timeout N` in it, start only when it runs. A subagent is
  held up to 8 minutes, then told it is still queued and to run the same command again, with its
  place kept 5 minutes. The main session is held 20 seconds, then told what holds the slot and to give
  the job to a background subagent, so the user's next message is never kept waiting.
- **When the slot frees.** When the job's shell has ended and nothing it started is left running
  (`(job &)` keeps the slot until the job ends; a dev server or a watcher it left does not), when it
  is killed, or when its permission is refused or its session ends. A heavy command started inside a
  job that holds the slot (a nested `claude`) does not queue behind it.
- **A stuck job gives up its turn.** When the job's whole process tree, browsers it started
  included, has used under 0.5% of one CPU for 5 minutes, the next job starts. Nothing is killed.
  A waiting agent is told how long the holder has been idle.
  Another session's command is never quoted to it, only the kind of job and its project's folder.
  A job whose own processes are drawing on the graphics chip is not idle; the whole chip's load
  never keeps a job's turn, since a desktop or a game would then hold it forever.
- **Graphics load is told, never denied.** Relayed by a peer session, 2026-12-23: on a computer
  whose one graphics chip also draws the desktop, headless browser runs held the chip at 100% while
  the processor was nearly idle, and the desktop stalled until the person noticed. Every 10 s the
  holder reads the job's own GPU time from `/proc/<pid>/fdinfo` (`drm-engine-*`, each DRM client
  counted once; readable for a sandboxed headless Chromium's GPU process, measured 2026-12-23 on
  amdgpu). Where that cannot be read, it reads the whole chip's `gpu_busy_percent`, and the notice
  says the chip was busy while the job ran, which does not prove the job caused it. Neither
  readable: nothing. Over 80% for 10 s (two readings at least, never one spike) is recorded once
  per job, and the agent that started it is told, naming the job: run one browser at a time in the
  session, keep pictures small while only numbers are measured, and two things to try that are not
  yet measured to help: a frame cap or a held page clock, and software drawing where pixels do not
  matter. It arrives when the call returns, or for a background job at that agent's next Bash call.
- **A load that holds is escalated while the job runs.** Relayed by a peer session, 2026-12-24: a
  job whose script loop never ended held one headless browser near 100%, the desktop kept locking
  up, and nobody was told, because that notice waits for the call to return. Over 80% unbroken for
  120 s, while the job still runs, goes further, once per unbroken run and again after a break at
  most once per 10 minutes for one job: a desktop notification through `notify-send` naming the
  kind of job, its project folder, how long and at what load, never the command (it can hold a
  password), sent only on the job's own reading, so a game or another program never produces one
  that blames a job; and a notice to the main session of the session that started the job, at its
  next prompt (`wf-task-tag`) and its next Bash call, naming the job, the agent that started it and
  how to stop it, so it can ask that agent what the job is doing or stop it. A whole-chip reading
  reaches the main session only, worded as not proving the job caused it. An escalation whose job
  has ended before it is read is dropped. A backgrounded job the detector called light is read by
  its `wf-bg-watch` watcher instead, by the same rule, on its own GPU time only, unless it holds a
  slot. **Nothing is stopped, paused or throttled, and there is no default time limit, and that is
  deliberate:** the user rejected a timeout for this class of problem (*"I don't think a timeout is
  robust enough."*, `wf-bg-watch`'s header), and the queue's rule is that nothing is stopped.
- **Browsers left running are named, never killed.** The holder remembers the job's browser
  processes, pid and start time, every 2 s, because one that left the session is reparented out of
  the job's tree when its parent dies. When the job's shell has ended and some still run, the same
  agent is told their pids so it can close its own. Dev servers and watchers are not browsers.
- **A permission prompt left open over 2 minutes** gives the slot back. If it is approved later, the
  job goes to the head of the queue and takes the slot when the job running then ends, so the two
  overlap only for the rest of that job.
- **One browser place for one session, by setting.** The user, 2026-12-24, asked whether two
  browser runs may run at once, chose *"Two, with a heat stop"* (none starts second above 80
  degrees; since 2026-12-27 none starts first either, below); and of a session whose work is looking at pages, *"it should always have a browser"*.
  A project may keep one place on the computer for the browser runs of one of its sessions:
  `"WORKFORCE_HEAVY_BROWSER_SESSION": "reviewer"` in the `env` of its `settings.json`, where
  `reviewer` is the tmux pane's `@agent` option (`tmux set-option -p @agent reviewer`). The hook reads
  it through the `$TMUX` and `$TMUX_PANE` that `claude` inherits from its pane, so the session's
  subagents count as that session; outside tmux, with the option unset, or when it cannot be read,
  there is no place. Only a run that is a browser run and nothing else takes it: a command that is
  also a suite or a build counts as a suite, and when unsure it is not a browser run. That session's
  suites and builds, and every other session's browser runs, take the ordinary turn as before. A
  second run of the session waits for the place, not the turn. There is one place on the computer:
  when two projects each name a session, those sessions share it, first come first served. The
  place exists only with the default single turn: with `WORKFORCE_HEAVY_JOBS` off there is no queue
  and no place, and with a number above 1 or `N/session` the session's browser runs take the turn as
  that setting says and no place is added.
- **Never more than two, with a heat stop.** While the place is held, at most two heavy jobs run,
  counted across every lane: a job starts beside it only when no other slot is held. Whichever job
  would start second, the browser run or an ordinary job, starts only while the computer reads
  below 80 C: the hotter of processor and graphics chip from hwmon (`k10temp`, `zenpower`,
  `coretemp`, `cpu_thermal`; `amdgpu`, `radeon`, `nouveau`, `i915`, `xe`), each a mean over 10 s so
  one peak means nothing. `WF_HEAVY_HEAT_DEGREES` and `WF_HEAVY_HEAT_SECONDS` change the line and
  the window. With no readable sensor, no second job starts, which is one job at a time as before.
  The wait ends by itself when the mean drops below the line or the other job ends, and the waiting
  message says it waits for heat and what the computer reads. A browser run waiting for the place
  lets an ordinary job that came before it start first. While the place is free, a number above 1
  works as before, with no cap, and each start takes the heat stop below.
- **No job starts while the computer is hot.** User, 2026-12-27: *"when we test multiple instances
  of the game, the system overheats and crashes"*; the computer went dark on 22 and 26 December
  under heavy jobs, and a 3D game project had added a heat check before its own first browser run.
  So the first job too, the browser place's included, and every start under a number above 1 or
  `N/session`, waits while the computer reads 80 C or more, with the same holds, denials and kept
  place as any queued call. When cool there is no delay: one reading below 80 C starts it at once.
  A reading at or over 80 C holds it until the mean over 10 s is below the line, so one peak while
  cooling and one early dip decide nothing, and a command denied while hot keeps that reading for
  its retry. With no readable sensor the first job starts as before; the second job's rule above
  is unchanged. Only the first of a line waits on heat, so the order stays. A computer kept hot by
  something outside the queue, such as a game, starts nothing however long: the call is denied
  after its hold, and the message says it waits for heat and not another job, what the computer
  reads, and, when no heavy job of the queue runs, that the heat comes from something else, so the
  agent can tell the person. **The queue never stops or slows a job already running, however hot
  it gets:** it decides only whether one more starts. A project that wants a running browser
  slowed when hot does that in its own launcher.
- **Setting.** `WORKFORCE_HEAVY_JOBS` in the `env` of `settings.json`: unset is 1 for the whole
  computer, a number allows that many at once, `N/session` gives each Claude session its own N, and
  `off` turns the queue off. `WORKFORCE_HEAVY_BROWSER_SESSION` keeps the browser place above.
  `wf-heavy --status` shows who holds the slot and the browser place, its last graphics
  reading, any recorded or escalated load, who waits, and notices not yet handed over. Linux only:
  on macOS and Windows the queue is off. Any error lets the command run.
- **What it cannot see.** A heavy process that no Bash tool call starts (an MCP server's browser), a
  script whose browser launch is hidden behind a package import, an import whose path is held in a
  variable (`import(file)`), ends in a computed part (`dir + name + '.mjs'`), names no script
  extension, or goes through a renamed loader (`need(...)` from `createRequire`), a computed tail
  that exists only above the fourth parent folder, a path that depends on a runtime argument
  (`${P}/${how}.mjs`), a shell script run as `./x` with no `.sh` name, unless the same command
  also runs a `node` script, a test runner or a browser, one sourced (`. x.sh`, `source x.sh`) or larger than 64 KiB,
  and work sent over `ssh`. The CPU
  share above is the backstop. Of graphics load: anything drawn by a process outside the job's tree
  (an MCP server's browser, the compositor drawing a headed window), a GPU whose driver keeps no
  per-client counters and reports no `gpu_busy_percent` (NVIDIA's own driver),
  a light command in the foreground (only a job that holds the slot, or a backgrounded one, is
  read), and a load shorter than about 10 s. A
  browser started and orphaned within 2 s, or one whose process name is not a known browser's,
  is not named when left running; and a notice for an agent that makes no further Bash call is
  never delivered (it is pruned after a day or when its Claude process ends).

## The turn budget

**A cut-off delivers nothing to read back.** MEASURED in a business-site project session
(2026-10-12, 18 dispatches): the 2 that hit `maxTurns` were both **build** orders — code,
selftests, live rebuild, verify, `OUTPUT.md`. Each had already finished and verified its main
work. Each returned **no report**. One was cut at about call 42, in the middle of cleanup and
verification. *The user's words, relayed: "see if there is anything we can do to fix this without
degrading the current performance. In fact, this may be a performance booster. And by performance,
I'm talking about quality of work, not how quick it's done."* The quality gain is that every
cut-off becomes a written hand-back instead of a silence.

**It is a hook because an agent cannot count its own turns.** Nothing in an employee's context
says which turn it is on, so a handbook sentence asking it to watch the number is the advisory
shape that stops firing (SKILL.md § Directives, 2026-08-05 — a rule nobody re-reads). The hook
counts; the agent only has to act on what it is told.

**Turns, not calls, and the difference is whether this is noise.** Parallel tool calls share one
turn, so calls ≥ turns always. Measured in the same session: an Invest-watch report order ran
**42 calls** and the hour-goals producer ran **44**, both under a **40-turn** cap, and both
finished. A per-call boundary would have stopped two healthy runs on their 33rd call. A turn is a
distinct assistant message carrying a `tool_use`; an assistant message holding only `thinking` is
not one, and one holding three `tool_use` blocks is still one.

| Threshold | For `maxTurns: 40` | What it injects |
|---|---|---|
| 80% of `maxTurns` | turn 32 | start no new work; write `OUTPUT.md` with every exit criterion MET or UNMET and its evidence; write the seven-section continuation brief at `HANDOFF.md` beside it; return `HANDOFF <OUTPUT.md path>`. If the work is already complete, finish normally. |
| `maxTurns − 3` | turn 37 | return now with what exists: BOTH files in ONE turn, as two parallel `Write` calls, then reply `HANDOFF <OUTPUT.md path>` on the next. |

**`maxTurns − 3` rather than `maxTurns − 2`, and the third turn was bought with a measured
failure.** The end-to-end run of commit `5c60ba7` gave a `maxTurns: 20` IC an order too long to
finish: it took the final injection on turn 18, spent turn 19 writing `OUTPUT.md` and turn 20
writing `HANDOFF.md`, and the cap arrived before it could reply. Both files were on disk and the
`HANDOFF` verdict never reached the manager — the same silence this hook exists to prevent, one
layer in, because a file nobody was told about is not a hand-back. Three turns is one to write both
files together, one of slack for a write that has to be retried, and one for the reply, which is the
only part a manager receives. The text asks for the single-turn write by name; the threshold is what
makes obeying it possible, and neither half works without the other.

**Below `maxTurns: 15` the final threshold is due before the 80% one** (a cap of 10 puts the final
at 7 and the warn at 8). The final branch is tested first and spends the warn unspoken, and the
final text carries the whole instruction — both files, the brief's seven sections, and the verdict —
so a small-cap employee that only ever sees this one is told everything. A cap of 3 or less gets no
boundary at all: `cap − 3` would land on or before turn 0.

**Each fires at most once, claimed with `O_CREAT|O_EXCL`.** `PostToolUse` fires on every call, so a
boundary that re-announced itself would repeat the same paragraph eight times between turn 32 and
the cap and teach its reader it is noise — the failure that retired the speech guards
(`changes/1.30.1.md`). The marker is a file creation rather than a flag inside the counter because
parallel calls in one turn run this hook concurrently, and two processes doing read-modify-write on
one JSON file can both see the flag unset and both inject.

**Four silences, and each one is a measured payload shape** (Claude Code 2.1.296, `platform.md`
§ MEASURED fact 22a):

| Payload | Why it is silent |
|---|---|
| no `agent_id` | the main thread. `agent_id` is present only inside a subagent, so it is the identity test — `agent_type` is not, because a `--agent` main thread carries that. **This branch exits before any filesystem access at all**, which is what licenses a hook on every tool call of every session on the machine. |
| `agent_id`, no `agent_type` | a `type: "agent"` hook's own agent (`hook-agent-<uuid>`). Not predicted by the design and found by the canary; without this branch every agent-hook call would send the hook looking for `.claude/agents/None.md`. |
| no handbook at `.claude/agents/<agent_type>.md` or `<config root>/agents/` | wired at user scope, running in every project on the machine, most of which have no org. One `lstat`. |
| a handbook with no `maxTurns` | every Lead and CEO: `handbook-templates.md` gives the key to the IC template and no other tier. No cap means no 80% of anything, and a guessed one would stop an uncapped employee at a number no file states. |

**The counter is scratch under `$TMPDIR`, never in the project.**
`$TMPDIR/wf-turn-budget/<session_id>/<agent_id>/` holds a byte offset and running count, so each
call reads only the transcript's new tail. It is never written under `.claude/workforce/work/`:
`wf-heal` ignores that path only where git tracks nothing under it, and audit Step 6p only on the
user's untrack yes, so a counter there would appear in `git status` on many hosts.
The transcript is the source of truth and the file is a cache, so state that will not parse is
discarded and the count re-derived.

**The agent's own transcript is derived, because the payload does not name it.** Measured: there is
no `agent_transcript_path` on `PostToolUse` — that key is on `SubagentStop` only — and
`transcript_path` names the **parent** session. The subagent's file sits at
`<dir of transcript_path>/<session_id>/subagents/agent-<agent_id>.jsonl`, every row carrying
`isSidechain: true` and `agentId`. When it cannot be read the hook counts **calls** instead, which
errs toward an early hand-off: calls ≥ turns, so the boundary arrives no later than it should. An
early written hand-back costs one extra order; a silent cut-off costs the run.

**`additionalContext` from this event does reach the subagent, and that was measured rather than
assumed.** `platform.md` fact 22 carried the line as DOCUMENTED and said it earned a canary before
any gate rested on it — three documented claims in that file have already lost to measurement. The
canary on 2026-10-12 injected on a subagent's second call and the subagent obeyed it on its third;
the text arrives as a `hook_additional_context` attachment in the subagent's own transcript.

**`HANDOFF` has a consumer: `org.md` rung 12b.** The brief's seven sections are defined there, and
this hook's text names them. Before 2026-10-12 rung 12b verified "sections 3–7" of a format defined
in no file on disk — `wf-handoff`, the producer, was retired in the simplification release, so the
verdict had a consumer and nothing that could satisfy it. `bin/check` required the seven section
lines to appear in both the script and `org.md` until it was retired on 2026-10-14; nothing asserts it now.

**What rung 12b does with the verdict is RESUME that same agent** — `SendMessage`, continue from the
brief, context intact and a fresh turn allowance — and spawn a successor only when the agent reports
its context exhausted (`aabc4c6`). The injected text says so, because an agent told it is about to
be replaced writes a brief for a stranger rather than a checkpoint for itself, and a capped agent
cannot know which of the two is coming unless this text tells it.

## Noted intentions — what a turn said it would do next

**Why it exists.** A list a turn writes for itself inherits whatever that turn left out, so a
plan stated out loud is kept rather than trusted: `wf-widen` reads each reply at `Stop` for
sentences that state what comes next ("I'll merge it and report when the reviewer finishes")
and records them on the issue being worked, under `noted`, shown as lowercase `noted` lines
under ISSUES.

**Noted is never a verdict.** A captured sentence is a reading, not something the session
wrote, and the ledger never infers an undone item, so nothing that judges an issue reads
`noted` — it can never produce KICKBACK, HOLD or a resume. The session turns one into a real,
closable item by writing it to its asks checklist.

**What it replaced, 2026-10-14.** Until then `wf-commitments` kept these in a separate
per-project list, `.claude/workforce/commitments.json`, read back at every session start and
never closed. Measured that day: 40 entries, most of them fragments ("lands:"), reports, or
repeats, all open. The user: *"Retire it, fold in."* The capture now drops questions, lead-ins
ending in a colon, table rows and quoted text, merges repeats, and keeps at most 10 per issue.
`wf-heal` deletes the old file at the next session start.

## The turn ledger

`wf-turn-ledger` prints what a turn actually looked at, before the reply lands.

**Why it is a count and not a check.** MEASURED 2026-09-09 across one working session: ten times the
operator settled on a wrong reading and defended it. **Nine of the ten escapes came from outside** — six
from the user, three from a spawned panel. The tenth came from re-reading a tool's raw output. **Zero
came from noticing.** That measurement retires the whole family of self-checks, because each needs the
operator to DECIDE to run it and that decision is made by the faculty that is impaired. The literature
agrees: metacognition in frontier models is real but "limited in resolution" and "context-dependent"
(arXiv 2509.21545, ICLR 2026), and reasoning is latent-state trajectory formation rather than surface
chain-of-thought (arXiv 2604.15726), so reading one's own reasoning inspects the wrong object.

So this hook notices nothing. It tallies, and prints the tally where the reader who demonstrably does
escape tunnels can see it.

**Distinct sources, not raw reads.** `3 reads · 1 distinct` is the shape of the failure it was built
for: one document read three times, counted as corroboration. ProvenanceGuard measures source accuracy
falling to **0.229** with semantically close sources (arXiv 2606.18037) — two files in one repository
are semantically close, so looking twice at the same kind of thing is not looking twice.

**There is no write column and no command classification, and that is the fix rather than an omission.**
The first version split Bash by substring; `grep -rn foo . 2>/dev/null` scored as a WRITE because `>`
was on the list, as did `python3 bin/check 2>&1 | grep passed`. It under-counted exactly the reads it
exists to surface. That is the substring failure that retired `wf-speak-guard` at a measured 7.0%
(`changes/1.30.1.md`), one layer down — judging commands rather than prose. **A count has no
false-positive rate; a classifier does.** Bash now counts as a read without the command being read.

**What it is NOT, and must never be reported as.** A turn with zero reads is often correct — answering
from context already in hand is directive two's explicit instruction. The count buys only that a reader
need not guess which turns those were.

**It also names bare jargon, and that is the largest measured defect.** MEASURED over **4,447 real
Opus 5 replies: 7.0%** used one of this distribution's own coined terms — `rung 10`, `the pool`,
`emitter`, `dormant`, `INV-…` — bare, in prose written for a human. That is more than double the
unsourced-causal-claim rate (2.9%) and twenty times the caving-opener rate (0.3%), and it is the class
the user has filed complaints about more than once.

**Why this is not the guard that died.** `wf-speak-guard` fired on 7.0% of GOOD replies because it
matched ordinary English — "wrong", "failed", "gap" (`changes/1.30.1.md`). These words have no ordinary
meaning to match, so a fire means the term is genuinely there. And the remedy is unambiguous: the line
names the exact term, and the fix is to say it plainly.

**Code spans are masked before matching, by measurement.** Unmasked the rate was 7.0% and every false
positive was one shape — `dormant` inside a probe filename, `fan-out` inside a table cell of
identifiers. Masking dropped it to **5.2%** and removed that whole class. A backticked term is naming
an artifact; a bare one is asking the reader to decode it first.

**Folded into the same hook and the same line**, deliberately: every additional always-on mechanism is
another thing that can go dormant, and this project has paid for that three times.

**It runs on spawned employees too, and the earlier claim that it could not was wrong.** This was
twice reported as a structural limit — *"main-loop only, it will not cover spawned agents"* — asserted
from memory and never checked. `SubagentStart` and `SubagentStop` are both documented events, and the
latter carries the finishing agent's own transcript and final message. A limit named without reading
the reference is a claim, not a limit.

**The reply text comes from `last_assistant_message`, never from the transcript.** The hooks reference
is explicit: the transcript *"is written asynchronously and may lag the in-memory conversation, so it
may not yet include the current turn's most recent messages when a hook fires"*, and a hook needing the
final assistant text *"should use `last_assistant_message` on Stop and SubagentStop instead of reading
the transcript"*. This shipped reading the transcript, so the jargon scan could examine a turn that did
not yet contain the reply it exists to check — silently, and identical to a clean turn. The read count
still comes from the transcript, where lag is harmless: tool calls are recorded before the turn ends.

**The field is confirmed against the transcript before any hook judges it.** MEASURED 2026-09-13: Stop
handed the hooks `last_assistant_message` values that are message text in no transcript on this
machine, "push it" and "Reading wf-widen and wf-commitments", and the widening jury blocked a turn on
one. Claude Code 2.1.268 builds the field from the last assistant message of the message list the Stop
fired with, so a side query hands over its own output. `confirmed_reply` in `wf-turn-ledger` accepts
the field only when it equals the text of the transcript's last assistant row, whitespace-normalised.
On a mismatch it re-reads once after 500ms, because the host flushes the transcript on a 100ms timer.
Still unmatched, the Stop is a side query and not the end of a turn: `wf-widen` blocks on nothing,
raises no flag, hands no checklist over and prints only the reply's length. It removes an earlier
Stop's flag once the transcript holds a `stop_hook_summary` row newer than the flag, so the widening
agent never judges one flag twice (`references/senses.md`). Nothing is noted and the
ledger skips its reply scans. On `SubagentStop` the transcript is
`agent_transcript_path`, because `transcript_path` there is the parent's. Over 1,069 genuine final
replies on this machine (890 Stops, 179 subagents) the rule rejected none. With no field, only text
that ended the turn stands in for it: the host omits the field exactly when its last message has no
text, so any earlier text block was said before something else.

**One script, two registrations.** `SHIPPED_HOOKS` is keyed by REGISTRATION rather than by file, so
`wf-turn-ledger@subagent` is a second registration of the same script; `hook_script()` strips the
`@event` suffix when resolving the path. Without that split the key was used as a filename and resolved
to a script that does not exist.

## The ungrounded-absence trigger

**The one trigger that survived measurement, and three that did not.** Measured over **1,495
substantive Opus 5 turns** from this machine's transcripts:

| candidate | rate | why it failed |
|---|---|---|
| reasoning-depth counter | **fires never** | max observed depth 5, against a Deterministic Horizon of 19–31 (arXiv 2606.00376). Wrong failure model — the claims fail at depth 1–2, immediately after a read, not after a long unaided chain |
| one distinct source | **37.9%** | five times the rate that retired the last guard |
| one source + a universal claim | **20.6%** | fires on *"none of it refuses anything"*, on a quoted spec |
| **zero reads + a project-scoped absence claim** | **0.5%** | seven fires in 1,495 turns |

**It is a conjunction of two mechanical facts and neither is a judgment**: the turn ran no read (a
count), and the reply asserts absence about something the tree could answer for (a closed vocabulary
inside a noun window). **Neither half works alone.** Zero reads alone is 11.2% and usually *correct* —
answering from context already in hand is directive two's own instruction.

**The noun window reads both directions**, and that is not symmetry for its own sake: looking only
forward lost the very claim that prompted this work — *"this repo carries no org and does not need
one"* puts its nouns **before** the phrase. A window that reads one way is a filter narrower than its
question, which is the defect this project keeps finding in its own guards.

**It reports and never blocks.** StepShield (arXiv 2601.22136, NeurIPS 2026) measured an 847-rule
pattern guardrail at 86% recall whose intervention *timing* was statistically indistinguishable from
random — EIR 0.23 against 0.24, p=0.66 — because *"regex guardrails detect syntax, not intent"*. This
is a regex. 0.5% is cheap enough to print and nowhere near good enough to gate a turn on.

**What it does not do.** It cannot tell whether the claim is true. Every escape in the session that
produced it came from outside — six from the user, three from a panel, zero from noticing. This makes
one narrow class of ungrounded claim *visible at the moment it is made*; it does not make the claim
right, and it must never be reported as if it did.

## The unenumerated-universal trigger

**The second trigger, and it covers the class the first one cannot: a claim with a TRUE citation that
is still wrong.**

The measured case is the one a human had to correct. *"Vendor is the only documented path for a remote
repo"* was cited to `scopes.md:140` and `update.md:41` — both true, and both **about vendor**. The claim
was about the **space of alternatives**, and no read ever enumerated that space; the published one-liner
in `README.md` was never opened. The citation's scope did not cover the claim's scope.

**The mechanical distinction is between two kinds of read:**

| | answers | examples |
|---|---|---|
| **point** | *what does X say?* | `Read(file)`, a grep for a known term |
| **set** | *what is the set of Y?* | `Glob`, `find`, `ls`, `grep -rl`, a census |

A universal claim is a claim about a **set**. Point reads cannot support one however many there are —
that turn had three, and the first trigger misses it entirely because the turn read plenty.

**Rates over 1,497 substantive turns:** a universal claim anywhere is 28.7%; with no set-read in the
turn, 2.1%; and excluding quoted text, **1.5%**. The quote exclusion is not tidiness — without it the
trigger fires on a turn *discussing* such a claim rather than making one, which is common in exactly
the sessions where it would be read.

**What it cannot do.** ProvenanceGuard (arXiv 2606.18037) measures source-attribution accuracy falling
to **0.229** with semantically close sources, and two files in one repository are close. So this flags
that a set-claim rests on point reads. It does **not** establish which source should have been
consulted, and must never be reported as if it did.
