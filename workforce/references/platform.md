# Platform Facts

<!-- Enforcement: CRITICAL — read before designing any delegation, tier, or handbook frontmatter. -->

## Header — the constants, stated once

Six files cite this section by name (`§ header`, `§ TIER-LIMIT`, `§ MEASURED-ON`) and it had **no
heading**, so none of those citations resolved to anything. Section anchors were unvalidated
project-wide until the check below was written; this was the largest cluster it found.

```
MEASURED-ON:  Claude Code 2.1.220
MEASURED-AT:  2026-07-29
TIER-LIMIT:   3          <- the derived constant; see § Derived constants
PYTHON-FLOOR: 3.6        <- oldest python3 every shipped script must run on
```

**`PYTHON-FLOOR` is a host fact, not a harness fact, and it is stated here because this block is where
constants live.** RHEL 8's system `python3` is 3.6 and RHEL 8 is supported to 2029. A real audit on a
cPanel jailshell on RHEL 8 (2026-09-15) found three 3.7+ calls in shipped scripts: two crashed with a
TypeError and one check quietly stopped working. `bin/check` read this line and failed on any API newer
than it in a shipped script until it was retired on 2026-10-14. Raising the floor is a one-line edit
here, and nothing checks the shipped scripts against it now.

Everything in claude-workforce rests on how Claude Code actually delegates. This file records what
is **MEASURED** and what is merely **DOCUMENTED**, and never lets the two blur.

**These are properties of a moving harness, not laws.** The model and the harness change every few
months; a fact measured on 2.1.220 is a fact about 2.1.220. See § Staleness for what happens on
upgrade, and § Derived constants for why no other file restates these numbers.

> **The rule that produced this file.** On 2026-07-29, before a line of the system was written, a
> canary measured two documented claims on a real host. One held. **One did not.** The falsified one
> had already been designed into a *blocking* enforcement gate. Had it shipped, that gate would have
> refused valid handbooks for a reason that is not true on the host it runs on.
>
> **Therefore: no delegation behavior is ever asserted from documentation.** Every fact below carries
> a status. MEASURED facts carry their evidence path. DOCUMENTED facts are flagged as unverified and
> must not become blocking checks until a canary confirms them.

---

## MEASURED — confirmed on this host

**A MEASURED FACT CARRIES THE CONDITIONS IT WAS MEASURED UNDER, AND MAY NOT BE APPLIED OUTSIDE
THEM.** `MEASURED` says an observation was made; it does not say the observation generalises. Every
fact below must state what was true when it was taken — how many agents, how many spawns, which
tier, which depth — and any consumer whose situation is *wider* than that is using a documented
assumption, not a measurement, and is barred from blocking on it exactly as the `DOCUMENTED` section
is.

**Two instances found a day apart, which makes it a pattern rather than a coincidence:**

- **Fact 23b** read *"Run live, one hit, unambiguous"* — taken with ONE agent in the session, and
  then carried a self-identification design that only ever runs in multi-agent ones. Two silent
  misidentifications followed. Corrected in place 2026-09-08.
- **The handbook length ceiling** (`procedure-for-procedures.md` § The handbook length ceiling, which owns
  the number and is the only file that states it) was measured by relocating ONE IC handbook and was
  applied to Leads, which have no `## Procedure` to relocate at all. No Lead could reach it and every
  audit spent real effort trying. Corrected 2026-09-08.

Neither was a wrong measurement. Both were correct measurements read as more general than the
thing measured, which is a failure a re-measurement does not fix and a wider one does not either —
the fix is that the fact says what it covers.

**A CLAIM ABOUT A RELATIONSHIP MUST NAME THE TIERS IT WAS MEASURED BETWEEN.** This is the same rule
one level in, and it produced the third instance the same day: `read_completions`'s *"an agent's own
transcript carries no terminal record — the signal lives one level up"* was measured on
session-spawns-agent and stated generally. One level up from an IC is its **Lead**, not the session,
so a Lead's direct reports notify inside the Lead's own transcript and the collector never opened
those files. Completion data was therefore populated for Leads and `None` for every IC *by
construction*, and the boundary check — which asks whether an agent's CHILDREN are still running —
had no signal at all for the agents it was asked about. Measured on this machine 2026-09-08: 122
subagent transcripts carry those records.

All three of the day's instances have one shape: **a fact measured at one depth, written as if depth
were not a variable.** So write the tiers into the claim — "session to agent", "Lead to IC" — and a
reader one tier down can see immediately whether it covers them.

**A positive universal from a single observation is the shape to distrust**; a negative claim
refuted by one counterexample (fact 2b) generalises correctly and needs no such caveat. When adding
a fact here, write the conditions before writing the conclusion, and when consuming one, check its
conditions against your situation rather than its verdict.

### Fact 1 — Delegation bottoms out three layers below main ✅

Evidence: `measurements/2026-07-29-depth.md` (2026-07-29).

| Depth | Reached by | Has the `Agent` tool? |
|---|---|---|
| 1 | main conversation spawns it | **yes** |
| 2 | depth-1 agent spawns it | **yes** |
| 3 | depth-2 agent spawns it | **no** — and no substitute spawning tool exists at that level |

Governed by `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH` (default 3), which the installer writes
explicitly because the org's shape is a *contract* with that number.

**Consequence — the org is EXACTLY three tiers: CEO(1) → Lead(2) → IC(3).** A fourth tier does not
error; it silently collapses. The deepest node loses `Agent` and does the work itself while its
handbook still describes delegating, so the failure **reads as success**. Nothing else may consume a
tier: neither `workforce` nor `org` may ever set `context: fork`, and an IC can never have a research
assistant beneath it.

### Fact 2 — Background subagents DO receive the `Agent` tool ❌ (documentation says otherwise)

Evidence: `measurements/2026-07-29-background.md` (2026-07-29).

The documentation states that background subagents receive a restricted built-in tool set that
**excludes** `Agent`. Measured result on this host: a `general-purpose` agent spawned with
`run_in_background: true` reported `Agent` **present, with its full schema** (`subagent_type`,
`run_in_background`, `isolation`, `model`).

**Caveat, stated honestly:** the Agent tool's `run_in_background` *parameter* may not be identical to
`background: true` in an agent definition's *frontmatter*. That variant cannot be tested in the
session that writes the definition (fact 3), so it remains open. Both readings lead to the same
design decision, which is why the design does not wait on it.

**Consequence — `background: false` is NOT the mechanism that grants delegation.** It is set on
delegating tiers as defensive practice, and its absence is *reported*. It is **never** a blocking
check. See fact 2b for what actually is.

### Fact 2b — entry depth does not cap an IC ✅ MEASURED

Depth alone does not cap an IC. At the depth limit the harness withholds `Agent` — but an IC only sits
at the limit when reached through CEO → Lead. Invoke a Lead **directly** and it sits at depth 1, putting
its ICs at depth 2, where `Agent` **is** granted.

**Measured 2026-07-29**, and by accident: the tier canary was spawned from main, so its Lead was depth 1
and its IC depth 2. The IC reported `IC_HAS_AGENT_TOOL: yes | TOOLS: Read, Write, Agent`. The canary
recorded FAIL — but **the canary's expectation was wrong, not the host.** This is exactly the entry-depth
case, and observing it confirms the fact. Evidence: `measurements/2026-07-29-tier-canary.md`.

**Two things follow.** First, the tier ceiling cannot rest on depth — see fact 2c for what it rests on
instead. Second, a canary FAIL is not self-evidently a host problem: confirm the expectation before
believing it. That rule is now `staging.md` § Phase C's, and it came from this run.

### Fact 2c — `disallowedTools` overrides `tools:` ✅ MEASURED

Because entry depth cannot be relied on, every IC handbook carries `disallowedTools: Agent`, and the
lint check that asserts it is **blocking**.

**Measured 2026-07-29.** Evidence: `measurements/2026-07-29-ceiling.md`. A fixture listing `Agent` in
**both** `tools:` and `disallowedTools:` returned `HAS_AGENT: no | TOOLS: Read, Write`. Listing it in
both is the whole design: a missing `Agent` proves the harness **withheld** it rather than it never
having been requested. The control — an identical `tools:` line with no `disallowedTools:` — was granted
`Agent`. One line of difference, opposite outcomes.

**Read the history, not just the conclusion.** This row said "⚠️ NOT YET MEASURED" for a reason worth
keeping. An earlier draft called it "the only measured-reliable way to withhold delegation" when it had
not been measured at all: the background rule *was* measured and falsified (fact 2), and `disallowedTools`
was assumed to work because the documentation says so — the precise substitution this file exists to
prevent. It went unnoticed because it was written in the same edit that recorded a real measurement, and
**inherited its credibility.** The lesson survives the promotion: proximity to evidence is not evidence.

**What the blocking lint check asserts is still only *presence of the line*** — a property of the text,
which is what a static check can verify. The runtime behavior is now measured, but it is measured **once
per host by the canary**, never inferred per handbook from the presence of a string.

### Fact 2d — a NAMED TEAMMATE spawn ignores `tools:` and `disallowedTools:` ✅ MEASURED

**This is the condition on fact 2c, and it was not known when 2c was promoted.**

**Measured 2026-08-03 on Claude Code 2.1.221**, during `/workforce verify` on a real org. Same fixture
(`wf-ceiling-probe`, retired with the other shipped fixtures in 1.30.2), same session, two spawns:

**No evidence file exists for this fact.** The raw canary output was never copied into the repository's
`measurements/` directory (§ Adding a fact, step 2), so everything below rests on this section's own
account and a clone cannot check it; `measurements/README.md` carries a 2d row saying so. *Recorded
2026-09-14, and deliberately not reconstructed: evidence written after the fact would be a claim. The
next canary run re-measures it and files the result.*

| Spawn form | Tools it actually saw | `Agent`? |
|---|---|---|
| **named teammate** | `Read, Write, Agent, SendMessage, TaskCreate, TaskGet, TaskList, TaskUpdate` | **present** |
| plain subagent | `Read, Write` | absent |

**Naming an agent puts the session in agent-teams mode, and the harness then honors `tools:` while
silently discarding `disallowedTools:`, forcing the coordination tools on top.** Reproduced: the named
form returned `HAS_AGENT: yes` on two separate occasions from the fixture whose plain spawn returns
`Read, Write`.

*Corrected 2026-08-03.* This paragraph previously read "instead of honoring the definition's `tools:` /
`disallowedTools:`" — **which the same measurement contradicts.** The project-local fixture `.claude/agents/wf-canary-ic.md` was the one that granted
`tools: Read, Write, Agent` and revoked with `disallowedTools: Agent`; the teammate saw exactly that
allowlist plus coordination tools. `tools:` was honored precisely. Only the revocation vanished. The
[agent-teams reference](https://code.claude.com/docs/en/agent-teams) (read 2026-08-03, page stamped
v2.1.178) states the honored half — *"The teammate honors that definition's `tools` allowlist and
`model` … Team coordination tools such as `SendMessage` and the task management tools are always
available to a teammate even when `tools` restricts other tools"* — **and never mentions
`disallowedTools` anywhere on the page.** Zero occurrences.

**The correction changes the mitigation, which is why it is worth the space.** "Nothing is honored"
implies the ceiling is unreachable under teammates; the truth is that the *allowlist* ceiling holds and
only the *denylist* ceiling fails. **An IC whose ceiling is expressed as a `tools:` allowlist that
omits `Agent` keeps its ceiling as a teammate. One expressed as `disallowedTools: Agent` does not.**
Those are the same intent written two ways, and only one survives — see `enforcement.md`.

**Gated by a host setting**, observed at `.claude/settings.local.json` as
`"CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"`. Whether the behavior exists with the flag off is
**not measured** — do not assume either way.

**What it costs.** Every IC's tier ceiling rests on `disallowedTools: Agent`. Invoke any IC as a named
teammate and the ceiling is not there. So fact 2c is true **for the spawn form it was measured on**,
and `enforcement.md`'s PREVENTS row now carries that condition rather than stating the guarantee flat.

**A second effect, INFERRED and not proven:** in the confounded run `wf-canary-c` reported `Agent`
present at nominal depth 3; in the clean run, absent. Both were unnamed spawns and only the chain's
root differed, which reads as a named-teammate root sitting one level shallower. **The A/B on the tool
grant is clean evidence; this is a coherent reading of a single discrepancy and is recorded as such.**

**The canary found this by FAILING first.** Its initial run returned FAIL on both assertions, and the
failure was neither the host nor the spec — it was how the fixture was spawned. `staging.md` § Phase C
already says a canary FAIL is not self-evidently a host problem and the expectation must be confirmed
before it is believed. That rule, written from an earlier accident, is what turned a false FAIL into
the most consequential measurement this project has made.

### Fact 3 — Agents and skills register on a DELAY, not on restart ✅ CORRECTED

**This row was wrong twice before being measured properly. Read the correction, not the conclusion.**

What is established, harness 2.1.220:

| Observation | |
|---|---|
| A just-written agent is **not immediately** discoverable | `wf-reload-probe` written 22:41:32Z; spawn attempted at **22:42, 22:44, and 22:46** → `not found` all three times |
| A just-installed skill is **not immediately** invocable | 58 files installed, invoked three times → `Unknown skill: workforce` |
| **Both register later in the same session, with no restart** | at 22:42 the available-agents list included the fixtures `.claude/agents/wf-canary-ic.md` and `.claude/agents/wf-canary-lead.md`, both written at **18:34** — and the skill listing included `workforce` |

**So a restart is not required. The earlier claim that it was is retracted.**

**The 4.5-minute lower bound was wall-clock, and a later observation falsifies it as one.** On
2026-07-29 at 19:17:16 four fixtures (`wf-mcp-*-probe`) were written; by **19:20:22 — 3m06s later —
all four appeared in the harness's available-agent-types listing**, with their `tools:` lines. Shorter
than 4.5 minutes, so elapsed time alone does not govern.

**And spawnability followed, in the same session, with no restart.** All four fixtures were spawned
later that session and returned their measurements (`measurements/2026-07-29-mcp-grant.md`). So the
observation is not merely that a new definition gets *listed* — it becomes **usable**, on a delay,
without a restart. This is the direct evidence the retracted "restart required" claim never had.

**ADDING a definition was measured first; EDITING one now is too — and it reloads the same way.** The
four original fixtures were new files, so the add case was all fact 3 first covered. The edit case was
settled this run with the instrument fact 3 named — `wf-reload-probe`: its returned string was changed
and the fixture spawned twice. At ~0s (same assistant turn) it returned the OLD body; 13m07s later,
several turn boundaries on, it returned the NEW one. **So an edit to an already-registered definition IS
picked up in-session, on a delay, with no restart — the same shape as the add case.** Evidence:
`measurements/2026-08-06-edit-reload.md`.

Scope it as honestly as the result. **The trigger is still undetermined** — elapsed time and turn
boundaries moved together across the two attempts, the same ambiguity the add case carries below — and
**13m07s is not a latency**, only when the second attempt happened to be made. **The measurement is a
body-text edit ONLY:** a changed `model:`, `tools:`, or `disallowedTools:` is not covered and remains
unmeasured, which matters because the tier ceiling rests on `disallowedTools:` — so whether an *amended*
ceiling takes effect in-session is a separate open branch, and the body-edit probe cannot settle it,
since settling it means editing frontmatter rather than body text.

**So the trigger is still undetermined — but one candidate is now ahead.** What the two runs differ in
is not duration: the 3m06s run crossed a **user-turn boundary** (the availability notice arrived as a
system reminder opening a new turn), while the three failed attempts did not. A turn boundary, or the
notice itself, is the leading hypothesis. Confounds, named rather than waved off: a `bin/sync` also ran
between the write and the listing in the later run, and the two runs were in different sessions. Other
candidates not distinguished: a long-interval watcher, or a re-scan on compaction. One hypothesis *was*
tested and falsified — the project was not a git repo, and project skills are documented as loading by
walking up to a repo root, but `git init` did not make the skill discoverable.

**Working bound, then: shorter than 4.5 minutes of wall-clock, at least one turn boundary, shorter than
a session.** Treat "restart is the reliable path" as unchanged — the trigger being probably-a-turn-boundary
is not something a procedure can wait on.

**Next measurement, if it is worth narrowing:** write a fixture and attempt it on a fixed schedule, so the
first success is timed rather than noticed. `wf-reload-probe` was left in the measuring project's `.claude/agents/` for exactly
that. It is not there to reuse now: `wf-apply`'s PASS-STALE-CANARY sweeps a fixture of that name once
`platform-local.md` records a measurement, and fact 24's `--agents` form needs no fixture file at all.

**Design consequences — restart is the RELIABLE path, not the only one.** This list is the whole set;
an earlier revision of this file carried a second, contradictory one that survived the retraction of
"restart required" and stated it again as a MUST. There is one list.

- `audit`'s closing report and both installers say: *newly hired employees are not immediately
  dispatchable. They register later in this session, or immediately after a restart — restart if you want
  them now.* Saying "restart required" would be false; saying nothing would leave a user confused by a
  chart full of employees that cannot yet be reached.
- `org index` marks affected rows `PENDING-RESTART`, and reports them as *registered, not yet loaded —
  restart to load now*. The one-word label is imprecise; the sentence beside it is not.
- **`verify` MUST detect the "registered on disk but not loaded this session" state** and report it as
  such, rather than reporting a healthy org.
- **`update` may not have loaded the copy it just installed.** Report it as unconfirmed rather than
  claiming either outcome.
- **A fixture written for measurement must be written well before it is needed**, and it runs against
  agents registered by a *previous* session, or against built-in agent types driven through the Agent
  tool's own parameters — or, the form that needs neither, against `--agents` definitions in a headless
  child session, which exist at its startup (fact 24; the tier canary's instrument since 2026-09-15). Fact 2c is the worked example: `wf-ceiling-probe` was written in one session
  and could only be spawned in a later one, which is exactly why it sat unmeasured while the gate that
  depended on it shipped.

### Fact 4 — Observed tool grants diverge from the documented lists, in both directions ✅

On this host, both foreground and background subagents received the same loaded set —
`Agent, Artifact, Bash, Edit, Read, Skill, ToolSearch, Write` — with ~150 more names *deferred*
behind `ToolSearch`. **`Grep`, `Glob`, and `WebFetch` were absent from both**, loaded and deferred
alike. *The harness grants `WebFetch`; a deny rule in this host's settings removes it. See the
2026-11-10 re-measurement below.*

**MCP tools DO reach subagents.** Every `mcp__*` server tool appeared in the deferred list of both
the foreground and background agents, loadable on demand via `ToolSearch`. This is the opposite of
what one would assume: an employee running cold can reach an MCP server, but **cannot** rely on
built-in `Grep`/`Glob`. It can rely on `WebFetch` only where no deny rule names it (2026-11-10, below).

**Both observations above are of the DEFAULT grant** — agents that declared no `tools:` field.

**Re-measured 2026-09-10 on Claude Code 2.1.266** — `measurements/2026-09-10-subagent-grant.md`. The
loaded set came back byte-identical; `Grep`, `Glob` and `WebFetch` are still absent loaded and deferred
alike; every configured MCP server is still deferred behind `ToolSearch`. Two details this fact never
carried: **`WebSearch` IS granted, deferred** — the fact named `WebFetch` and said nothing either way
about `WebSearch`, and four files reasoned from that silence — and the deferred namespace is **194**
names, not "~150".

**Re-measured 2026-11-10 on Claude Code 2.1.322, and `WebFetch` is NOT absent by the harness.** Four
headless runs on haiku, each `claude -p --setting-sources "" --strict-mcp-config --allowedTools WebFetch
--agents <json> --agent <lead>` from a scratch directory: the lead spawned one IC, the IC reported its own
tools (`IC_TOOLS=`) and, if it held `WebFetch`, fetched `https://example.com` (`FETCH=`).

| IC grant | Settings | `IC_TOOLS=` | `FETCH=` |
|---|---|---|---|
| explicit `tools: Read, WebFetch, WebSearch` | none | `Read,WebFetch,WebSearch` | `Example Domain` |
| explicit `tools: Read, WebFetch, WebSearch` | `permissions.deny: ["WebFetch"]` | `Read, WebSearch` | `no-webfetch` |
| default (no `tools:`) | none | 23 names, `WebFetch` and `WebSearch` among them | `Example Domain` |
| default (no `tools:`) | `permissions.deny: ["WebFetch"]` | 14 names, `WebSearch` and no `WebFetch` | `no-webfetch` |

**So an explicit `tools: WebFetch` grants it, and a `permissions.deny` rule naming it removes it from
every grant, explicit and default alike.** This maintainer's `~/.claude/settings.json` denies `WebFetch`,
which is consistent with every earlier measurement on this host seeing it absent; those sessions cannot
be re-run, so read that as consistent with, not proven to be, the cause. `IC_TOOLS=` is the grant
evidence. `FETCH=` also needs permission, which is why the runs carry `--allowedTools WebFetch`: a
headless session refuses an unapproved call, and a copy of this probe without that flag reads a
permission refusal as a missing grant.

**Page fetch follows from it** (user, 2026-11-10: playwright-mcp is the primary, and where it is absent
the employee falls back to native tools). The server was renamed `e2e-proof-mcp` on 2026-11-27, same
tools, and the earlier name was retired on 2026-11-28, so a page-fetching IC is granted
`mcp__e2e-proof-mcp`, `WebFetch` and `WebSearch` on every host, because projects move between servers
and a per-host grant would rewrite a tracked file on each one. It discovers with `WebSearch`. Where the
server is configured it fetches with `mcp__e2e-proof-mcp__web_fetch`, and its `## Guardrails` line
forbids `WebFetch` while that is present. Where the server is not configured, the grant for it resolves
to nothing (fact 13b) and the employee fetches with `WebFetch`. `wf-web-grant` writes and heals that
grant, and reports a `permissions.deny` rule that leaves the fallback with nothing
(`procedures/handbook.md` Step 2a).

**The choice is enforced per host by a `PreToolUse` hook, and the hook reaches subagents.** Measured
2026-11-10 on 2.1.322, the same harness as above, with the session holding `playwright-mcp` and a
`PreToolUse` hook on `WebFetch` (`wf-webfetch-guard`, its detection pointed at a scratch config root).
A lead spawned one IC granted `Read, WebFetch, WebSearch, mcp__playwright-mcp`, which called `WebFetch`
and then `mcp__playwright-mcp__web_fetch` on `https://example.com`:

| The hook's config root | Hook payload | `WEBFETCH=` | `WEB_FETCH=` |
|---|---|---|---|
| server configured | `tool_name=WebFetch agent_id=a6f10863902b9d947 agent_type=wfg-ic` | `PreToolUse:WebFetch hook error: playwright-mcp is configured on this host (…), so pages are fetched with mcp__playwright-mcp__web_fetch …` | `Example Domain` |
| server not configured | `tool_name=WebFetch agent_id=ad390b3a1e95c64fd agent_type=wfg-ic` | `Example Domain` | `Example Domain` |
| server configured, hook planted to always allow | `tool_name=WebFetch agent_id=a91adb95ae15070be agent_type=wfg-ic` | `The page title is "Example Domain."` | `Example Domain` |

So a `PreToolUse` hook fires on a subagent's tool call, with that subagent's `agent_id`, and its
`permissionDecision: "deny"` stops the call even under an `--allowedTools` rule that allows it. The
two layers are not equal. **The hook ENFORCES:** a model talked into `WebFetch` by a fetched page
still gets nothing. **The `## Guardrails` line is ADVISORY:** it is what the model reads, it saves
the denied round trip, and it is all that stands where the hook is not wired. In the second row the
session still held the server and only the hook's view of the config said otherwise; the real absent
case, where `WebFetch` alone fetches, is the first table's top row.

**`Grep` and `Glob` are absent from this host's registry entirely, not merely from the subagent grant** —
the main session does not carry them either. So a `type: "agent"` hook here, the jury, has Read and
nothing else that can find a fact, since Bash is refused to it in auto mode. MEASURED 2026-12-28 over 15
days of jury votes: 600 of 951 noes cited missing evidence; of the 308 that could be checked, 149 had
the numbers and names in an earlier turn's tool output (an upper bound). The jury reads `wf-widen`'s
`record` instead (`senses.md` § Widening). Naming one in an explicit `tools:` list is therefore a
fact-13b silent drop, and three shipped panel agents were doing exactly that until 2026-09-10.

### Fact 4b — an explicit `tools:` list is exact, not a filter ✅ MEASURED

Evidence: `measurements/2026-07-29-ceiling.md` (2026-07-29), observed while measuring fact 2c.

A fixture declaring `tools: Read, Write, Agent` reported `Read, Write` and **nothing else**: no
`ToolSearch`, no deferred namespace, not one `mcp__*` name visible even by name.

**So `tools:` replaces the default grant; it does not narrow it.** Naming any tool costs you every tool
you did not name, `ToolSearch` and every MCP server included.

**Consequences:** never encode a documented tool-filter list as an invariant. **Handbooks must not
assume `Grep` or `Glob` are available** — ground file-finding steps in `Bash` or an explicit `Read`
of a known path. A handbook whose procedure depends on an ungranted tool fails cold, in a fresh
context, with no one watching. And an MCP tool a handbook depends on **must be named in `tools:`** —
an employee with an explicit grant cannot reach a server through `ToolSearch`, so "MCP is dependable
grounding" (`verification.md`) holds only for servers the handbook actually lists.

### Fact 13 — server-level MCP grants resolve, and `ToolSearch` makes them *worse* ✅ MEASURED

Evidence: `measurements/2026-07-29-mcp-grant.md` (2026-07-29). Four fixtures, one grant each.

| `tools:` grant | Tools delivered | Loaded or deferred | Call succeeded |
|---|---|---|---|
| `mcp__<server>__*` | all 32 | **loaded** | yes |
| `mcp__<server>` | all 32 — identical | **loaded** | yes |
| `mcp__<server>__<tool>` | exactly 1 | loaded | yes |
| `mcp__<server>__*` **+ `ToolSearch`** | all 32 | **deferred — a load step was required** | yes, after loading |

**Both server-level forms resolve, and the names arrive directly callable.** So the web-facing grant
is sound: grant MCP servers at server level, and tool renames between releases cannot break a handbook.

**The unplanned finding: `ToolSearch` is not a free hedge.** Adding it to an MCP grant *defers* tools
that were loaded without it — a load step bought for nothing. Never grant it alongside an MCP server
"just in case the pattern does not resolve." Same session, same server, one line of difference.

**And `tools:` is a real ceiling for MCP, measured.** The fixture holding `ToolSearch` searched for a
tool on a server its grant never named; the schema was **withheld**. Granting `ToolSearch` opens no side
door — this is a *prevents*, and `enforcement.md` carries it as one.

**Still untested: a grant naming a server the host has not configured.** Every fixture ran against a
server that exists. That gap is the one that matters for anyone else running this project
(`verification.md` § When the server is absent).

*Attempted 2026-08-03. The fixture was written into the measuring project, never shipped —
`.claude/agents/wf-mcp-absent-probe.md`, granting `mcp__this-server-does-not-exist` and reporting its
own resolved tool list. **It did not
register within the session that wrote it** (fact 3), so the spawn returned `Agent type not found`
twice and the measurement is `UNAVAILABLE`, not `FAIL`. It was kept then so the next session
could spawn it in one call. **No copy is on disk to reuse now:** a next attempt can use fact 24's
`--agents` form, which defines the probe for one headless session and needs no fixture file. **Do not record a result
for this fact from the agent listing** — § Do not mistake the agent listing for a measurement applies
here exactly.*

### Fact 13b — a grant for an ABSENT MCP server is dropped SILENTLY ✅ MEASURED

Evidence: `measurements/2026-08-03-mcp-absent-server.md` (2026-08-03, Claude Code 2.1.221).

A fixture granting `tools: Read, mcp__this-server-does-not-exist` received **`Read` and nothing else**.
The absent entry resolved to nothing; the rest of the grant worked normally. **No error, no warning, no
degraded mode, no signal of any kind.**

**This is the worst available failure shape.** A whole-grant failure would be loud. Telling the employee
the server was absent would let it report `UNVERIFIED`. Neither happens: an employee authored where the
server exists and installed where it does not is **indistinguishable at runtime from one that was never
granted it**, while its handbook still instructs it to use the capability.

**`wf-conform` cannot catch this**, and that limit matters. Its body-vs-grant check catches the inverse
— a body using a server the grant omits — because that is a disagreement *between two texts*. Here the
handbook and its frontmatter agree perfectly and only the **host** disagrees, so closing it requires
comparing the grant against the host's configured servers at audit time. That is a procedure step, not
a text check.

**This fact is about `tools:`, not `mcpServers:`, and only the first survives a teammate spawn.** Fact
18 records that the `mcpServers:` *frontmatter field* is dropped when a definition runs as a named
teammate, while the `tools:` allowlist is documented as honored. The shipped web-facing grant is
`tools:`-based, so it is on the surviving side of that line — **verify before assuming it, because the
distinction is one word wide and nothing measures it yet.**

### Fact 21 — real run-length and peak context: subagents are not uniformly short, main sessions run past a 200k window ✅ MEASURED

Evidence: `measurements/2026-08-19-agent-run-length-context.md` (2026-08-19, Claude Code 2.1.233).

**Measured 2026-08-19 on Claude Code 2.1.233** — newer than this file's header stamp (2.1.220). It
therefore carries its own version stamp and does **not** bump the header, which only a re-measure of the
delegation canaries may do (§ Staleness, § Adding a fact). A census of this project's own transcript
store — 223 subagent transcripts (`*/subagents/agent-*.jsonl`) and 52 main-session transcripts — read
peak context (max over a run's assistant turns of `input + cache_read + cache_creation` tokens) and
tool-calls (count of `tool_use` items) per run.

| Layer (n) | tool-calls p50 / p90 / max | peak-context p50 / p90 / max | crossed the window |
|---|---|---|---|
| subagents (223) | 19 / 45 / 138 | 67,346 / 129,210 / 317,068 | 23% ≥100k · 7.6% ≥150k · 1.8% ≥200k |
| main sessions (52) | 104 / 426 / 1024 | 227,472 / 673,845 / 994,338 | 69% ≥150k · 58% ≥180k · 54% ≥195k |

**Subagents are not uniformly short.** The median employee peaks at 67k, but ~a quarter cross 100k and
the tail reaches 317k. **Main sessions run very large** — the median already peaks *past* a 200k window
(227k), and the largest sat at the auto-compaction ceiling (~994k peak, 1024 tool-calls).

**Consequence.** Long-context / context-rot risk is concentrated in the main loop but is present in a
real minority of subagents too. Any delegation-budget design must treat the main loop as the
primary lever and must **not** assume employees are uniformly cheap. See `procedure-for-procedures.md`.

### Fact 23 — a RUNNING agent's context size and wall time are readable live, from disk ✅ MEASURED

Evidence: `measurements/2026-09-07-live-agent-telemetry.md` (2026-09-07, Claude Code 2.1.263).

**Fact 22 asked this of hooks and correctly answered no. Nothing had asked it of the filesystem.**
Every subagent, at every depth, appends a transcript *while it runs*:

```
<store>/<session-id>/subagents/agent-<agentId>.jsonl     turn-by-turn, appended per turn
<store>/<session-id>/subagents/agent-<agentId>.meta.json  agentType, description, spawnDepth,
                                                          toolUseId, parentAgentId, model
```

Live context is fact 21's three fields — `input_tokens + cache_read_input_tokens +
cache_creation_input_tokens` — read from the **latest** assistant record instead of maximized over a
finished run. Wall time is last timestamp minus first. Read from inside a running agent by its own
author, at 84 KB and still growing.

**The tree is flat and complete.** All 30 `subagents/` directories sit one level under a session
directory; depth-2 and depth-3 agents write beside the depth-1 agents that spawned them, and
`parentAgentId` carries the edge. One directory read reconstructs the whole live spawn tree.

**Liveness is file age, and `stop_reason` is not a liveness test** — 20 of 102 long-dead agents end on
`stop_reason: tool_use`, so reading that as "still working" reports a third of a dead store as live.
The staleness window is **1,800 s**, measured: the largest gap ever seen between records inside a
still-working run was 1,282.7 s (n=11,200 gaps, p99 = 82.6 s). Past it the verdict is IDLE, never
DEAD — nothing observes a process, only a file that stopped growing.

No shipped script consumes this; it is a measured platform fact kept for the next design that needs it. Same standing caveat
as fact 21: transcript JSONL is internal and version-unstable.

### Fact 23b — `CLAUDE_CODE_SESSION_ID` names the store exactly, and an agent can identify itself ✅ MEASURED

Evidence: same file.

`CLAUDE_CODE_SESSION_ID` is the session directory name, so **the path-encoding heuristic
says the code is running inside a subagent; `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=3` reports the depth
ceiling from the harness itself, agreeing with § header `TIER-LIMIT`.

Self-identification is **by lookup rather than inference**: the calling agent wrote a `tool_use`
record carrying the command text *before* the command ran, so a script finds itself by searching
that session's transcripts for its own argv. Run live, one hit, unambiguous.

**CORRECTED 2026-09-08 — "one hit, unambiguous" WAS MEASURED WITH ONE AGENT IN THE SESSION, AND IT
DOES NOT GENERALISE.** Two independent failures were found in a multi-agent session, both by cold
read against a deployed org:

- A sibling that ran the same command earlier has a CLOSED call, and matching without filtering on
  open tool calls returned it as the caller.
- A sibling whose call is still OPEN is not excluded by that filter either. The caller's own
  argument may have been computed by the shell (`--root "$(pwd)"`), and `shlex.split` cannot undo a
  command substitution — so **the caller cannot match its own record** while the sibling's literal
  matches the caller's argv exactly. One hit, wrong agent.

**Identity is not command text.** No environment channel names the calling agent:
`CLAUDE_CODE_CHILD_SESSION` says only *that* you are a subagent, and the negative finding below
covers the model. So exact identification is **impossible in the general case**, and a tool that
returns a single confident hit is claiming something the platform does not offer.

What is sound: compute every key, take the UNION of the candidates, and answer confidently only
when it holds exactly one agent. Anything else is ambiguity, reported with the candidate ids and a
check on single-hit self-identification.**

**Negative finding, so it is not re-hunted:** none of these names the agent's *model*. Fact 12's
negative result stands.

### Fact 23c — `CLAUDE_EFFORT` reports the applied effort rung ✅ MEASURED (one reading)

Evidence: same file. `CLAUDE_EFFORT=medium` inside a live spawn. Fact 12b marks `effort:` unverified
because nothing could observe the applied value; this variable observes it.

**One reading is not a canary.** It says what this spawn's effort was, not that a frontmatter `effort:`
pin caused it — that needs the forced-spawn pair fact 12 used for `model:`. **Fact 12b stays
DOCUMENTED and non-blocking** until that runs.

### Fact 24 — `claude -p --agents <json>` definitions are spawnable by type, honor `disallowedTools` and `model`, and write no agent file ✅ MEASURED

Evidence: `measurements/2026-09-15-agents-flag-canary.md` (2026-09-15, Claude Code 2.1.268).

**Conditions:** a headless child session started with `claude -p --setting-sources "" --agents <json>
--agent <main>`, from a scratch working directory; the main thread is the named agent, so its spawns
sit at depth 1 and the chain below it at 2 and 3. Session model haiku.

| Run | Result |
|---|---|
| lead → IC listing `Agent` in `tools` AND `disallowedTools` (the operator's run, then five on haiku) | the IC reported `Read` — withheld, 6 of 6 |
| the same IC with no `disallowedTools` (the control) | the IC reported `Read, Agent` — granted, 6 of 6 |
| root → d1 → d2 → d3, each requesting `Agent` | `D1=has-agent \| D2=has-agent \| D3=no-agent`, spawn depths 1, 2, 3 from the harness's own `task_started` events |
| root on haiku → an agent whose definition sets `"model": "sonnet"` | the harness called `claude-sonnet-5` for that spawn (its stream's per-message `model`), not the session's haiku |

**So fact 2c holds for this definition path, fact 1 holds on this harness, and the `model` field is
honored.** The definitions exist at the child's startup, so fact 3's registration delay does not apply:
a first audit measures on its first attempt. **No agent file is written and nothing appears in any other
session's agent menu** — which is the constraint the 1.30.2 fixture removal set for any replacement.

**What the child does write, measured the same day:** `--no-session-persistence` stops the transcript,
but the harness still writes one `subagents/agent-*.meta.json` per spawn under
`<config>/projects/<cwd>/<session>/` and a `tasks/` directory under `<tmp>/claude-<uid>/<cwd>/<session>/`,
and it updates its own `.claude.json` (with a backup copy) and a model-catalog cache — harness bookkeeping every `claude` start performs. `wf-apply --run-canary` passes each child a session id it
generated and removes exactly those two session directories afterwards.

**The self-report was reliable on haiku** (10 of 10 haiku IC reports above matched the grant), and every
verdict is paired with its control, so a model that misreported would read UNAVAILABLE, never PASS or
FAIL. The measured path is `--agents`; that a FILE-registered definition resolves identically is what
fact 2c measured separately on 2.1.220, and this fact does not re-measure it.

### Fact 25 — a subagent's `Write` to a report-named Markdown file is refused ✅ MEASURED (read from the binary)

**Measured 2026-09-15 on Claude Code 2.1.268, by reading the shipped CLI**
(`~/.local/share/mise/installs/claude/2.1.268/claude`). The `Write` tool's `validateInput` carries:

```
if(o.agentId&&/^(REPORT|SUMMARY|FINDINGS|ANALYSIS).*\.md$/i.test(zCo(_)))
  return i("tengu_subagent_md_report_blocked",…),{result:!1,message:"Subagents should return
  findings as text, not write report files. Include this content in your final response
  instead.",errorCode:5}
```

where `zCo` is `path.basename` (imported `{basename as zCo}` in the same bundle). So: **in a subagent
(an `agentId` is set), a `Write` whose basename STARTS with `REPORT`, `SUMMARY`, `FINDINGS` or
`ANALYSIS`, in any case, and ends in `.md` is refused.** The main session is not affected. The check
occurs once in the bundle, inside `Write`; `Edit` and `Bash` do not carry it, and a file written by a
shipped script is not a tool call at all.

**Observed first by a customer** (Nevada Classics, RHEL 8, reported against workforce 1.59.1): one spawn
wrote identical content under three names, and `FINDINGS.md` was refused with that message while
`review-record.md` and `security-findings.txt` were written — both outside the pattern, which is a
prefix match on the basename.

**Consequence:** no handbook template, probe work product or agent definition may direct a subagent to
write such a name (`handbook-templates.md` § Reporting, `staging.md` § Phase B); `bin/check` scanned every
shipped file against the harness's own pattern until it was retired on 2026-10-14; nothing scans now. The one shipped name that matches, the audit's
closing report file, is written by the orchestrating session and never delegated (`procedures/audit/step-7-close.md` § Step 7).

### Fact 27 — `env.TZ` in a settings file sets the zone Claude Code shows its own times in ✅ MEASURED

**Measured 2026-10-20 on Claude Code 2.1.302**, Linux, system zone US/Pacific. Evidence:
`measurements/2026-10-20-settings-env-tz.md`.

- The turn-end line (`✻ Worked for 2h 43m · done 7:55 PM`) is rendered by
  `new Date(t).toLocaleTimeString(void 0,{hour:"numeric",minute:"2-digit"})` — the process's own zone.
- Every settings file's `env` block is copied onto Claude Code's own process environment
  (`Object.assign(process.env, this.filterSettingsEnv(…env…))`), so `env.TZ` sets that zone. With
  `{"env":{"TZ":"Asia/Tokyo"}}` the line read `done 6:26 AM` while the host read 2:26 PM PDT.
- **A mid-session edit does not move Claude Code's own clock.** Editing a project settings file during
  a session changed `date` in the next Bash call to JST at once, but the turn-end line stayed in PDT
  until Claude Code was restarted. So the change shows **after a restart**.
- **TZ reaches every tool subprocess too**: `date`, Python `localtime` and anything else reading local
  time in a Bash call follows it.

**Conditions:** one Linux host, `--settings` at startup and a project-local settings file, main session
only. The user settings file is assumed to take the same path, not measured. Windows not measured.
Written by `wf-timezone` (`timezone` skill), which is the only shipped writer of `env.TZ`.

### Fact 28 — a `PostToolUse` `systemMessage` is recorded but not shown on the screen ✅ MEASURED

**Measured 2026-10-29 on Claude Code 2.1.312** (`~/.claude/sessions/*.json` `version`), Linux, two
interactive main sessions on this host. The asks-checklist display (`wf-turn-budget`
`checklist_shown`, 9f7453d) returned `{"systemMessage": "WORK LIST …"}` on the session's write of its
list, and in both sessions the transcript recorded it as an `attachment` row of type
`hook_system_message`, `hookEvent: "PostToolUse"`, while the person at the terminal saw nothing:

- a film-studio project (one session transcript under `~/.claude/projects/`):
  rows 580 and 621, `"WORK LIST  i7  Verify workforce 1.82.0"`, at `2026-10-30T04:02:25Z` and
  `04:04:13Z`. That session's producer reported seeing neither.
- claude-workforce `e1d85496` (`~/.claude/projects/<claude-workforce project dir>/e1d85496-1e8e-4ee4-98fb-db7712c66243.jsonl`):
  rows 1540 (i12, `04:02:41Z`) and 1585 (i13, `04:04:15Z`); the display memo
  (`wf-asks-shown.<sid>.json`) holds i13's digest, written 21:04:15 local. The user said nothing
  appeared in the terminal.

**The carrier that replaces it.** The 2.1.312 binary's `PostToolUse` branch of the hook-output reader
returns `{...Un(e,"PostToolUse",n), …}`, and `Un` reads `hookSpecificOutput.additionalContext`; a
`hookEventName` other than the event's own is dropped (`hookSpecificOutput_event_mismatch`). So the
display now goes to the session as `additionalContext` with one instruction, to show the list as the
first text of its reply before its next tool call (`wf-task-tag` `SHOW_LIST`), and the
`systemMessage` is no longer sent: its rendering on another host or surface is not measured, and a
second copy is not shown to do no harm.

**Conditions:** two main sessions, one host, one version, the terminal client. Whether a
`systemMessage` from any other event renders is not covered, and nothing may block on this fact.
The screen half is the user's observation, not a capture.

### Fact 29 — default mode denies the update command, and an exact `Bash(...)` rule allows it ✅ MEASURED

**Measured 2026-10-30 on Claude Code 2.1.314**, Linux, `claude -p --settings <file>`, main session.
Evidence: `measurements/2026-10-30-installer-bash-allow-rule.md`. The probe was update.md step 4's
`-- --user` command pointed at a 404 URL.

- Default mode, no rule: DENIED, "Quoted text in this command can't be checked before it runs".
- Default mode, `Bash(<that exact command>)` in `permissions.allow`: RAN.
- Auto mode, no rule: RAN, so auto mode needs no `autoMode` entry for it.

`wf-settings-apply` `INSTALLER_RULES` writes the two exact rules (`update.md` § What the installer
does besides fetching). **Conditions:** non-interactive main session, one host, one version. Prefix
rules (`Bash(bash -c:*)`), the PowerShell cell and Windows were not measured, so none is written.

---

## DOCUMENTED — not yet measured. Do not build blocking checks on these.

| # | Claim | Why it matters here | Status |
|---|---|---|---|
| 5 | Agents resolve only from `.claude/agents/` and `~/.claude/agents/`; identity comes solely from the `name:` field, and **subfolders do not namespace** | Two handbooks named `reviewer` in different subfolders collide **silently** — one simply wins by filesystem read order. Guarded by a blocking Phase A lint check and by `verify`, not by a hook (`enforcement.md` § Nothing ships dormant). **WHICH SCOPE WINS WHEN THE TWO COPIES ARE IN DIFFERENT ONES IS NOT PART OF THIS FACT AND IS NOT MEASURED HERE** — the read-order claim is about two entries in one directory. So `wf-census` blocks on a same-scope pair and reports a cross-scope one (`audit-setup.md` § Name collisions, SHADOWED), which is also the only pair `install` and `audit` are both forbidden to edit away | unverified |
| 6 | Every non-fork subagent receives a fresh isolated context **plus the full CLAUDE.md plus git status**, with no per-agent opt-out | CLAUDE.md cost is multiplied by fan-out; audit runs a CLAUDE.md size budget check | partly corroborated — isolation is evident; the injection cost is not measured |
| 7 | Only the **top-level** subagent's summary returns to main | Drives the mandatory `## Reporting` convention: every employee writes `OUTPUT.md` and returns verdict + path + ≤3 lines | unverified |
| 8 | Caps: 200 subagents/session (**cannot be disabled**), 20 concurrent | Drives department-width caps and the `/org` budget preflight. **REPEAT OFFENDER — this fact has become a blocking check twice and must never become one again**: once on the org-design path (a `delegation-budget.md` section retired in the simplification release, caught 2026-08-03) and once on the conversion path (`conversion-taxonomy.md`, caught 2026-08-04, after it postponed 37 of 37 conversions on a cap with 90% headroom). It may **report**; it may not refuse. Note also that a *sequential* batch draws only on the session total and never on the concurrent cap — conflating the two is how both regressions read as prudent | unverified |
| 9 | `Agent(agent_type)` allowlists are **ignored** inside subagent definitions | The chain of command is prose + `permissions.deny` — detection, never prevention | unverified, and **load-bearing for the honesty clause**: if it were ever measured false, the Chain-of-Command Gate could be strengthened |
| 10 | The agent `skills:` field preloads a skill's **full content** at startup; skills with `disable-model-invocation: true` cannot be preloaded | The only deterministic way to get the General Operating Principles into every isolated context | unverified — **and fact 18 documents that this field is dropped entirely for a named teammate.** The one deterministic doctrine channel has a spawn form in which it does not exist |
| 11 | `memory:` is auto-memory and is inert when `autoMemoryEnabled` is off | **Nothing blocks on this.** Handbooks omit `memory:` because records live in data skills, not because of this fact (`procedure-for-procedures.md` rule 9) — so the design holds whichever way it measures | unverified |
| 12 | `model:` and `effort:` are per-agent frontmatter; `model:` defaults to `inherit`; resolution order is `CLAUDE_CODE_SUBAGENT_MODEL` → per-invocation → frontmatter → session model | Every employee is model-pinned, which is why `/org` never needs a lane check or a model-switch prompt | **canaried by self-report on 2.1.245 (2026-08-27), best-effort** — `measurements/2026-08-27-applied-model.md`. Two forced spawns (haiku-pinned, opus-pinned) each self-reported the *forced* model exactly, so the frontmatter path applies. This is a SELF-REPORT measurement, softer than fact 4b's tool-grant observation — a model introspecting its own ID — so the canary that re-checks it (`staging.md` § Phase D) is ADVISORY and may not block. **Negative finding, recorded so it is not re-hunted:** there is NO model-identifying env channel a subagent can read — `CLAUDE_CODE_SUBAGENT_MODEL`, `CLAUDE_MODEL`, and `ANTHROPIC_MODEL` were all empty even in the overridden spawn; self-report is the only channel. The `effort:` half is fact 12b and remains unverified |
| 12b | **`effort:` is optional and, when absent, INHERITS THE SESSION** — it is not a fixed platform default. Options `low, medium, high, xhigh, max`, availability depending on the model | Every effort value in `org-config.template.md` is therefore a deliberate **override of whatever the user is running**, not a restatement of a platform default. A budget row reading `medium` *downshifts* a session running `high`, which is a behavior change the budget must own rather than inherit silently | unverified — read from [the subagent frontmatter reference](https://code.claude.com/docs/en/sub-agents) on 2026-08-01, not canaried. Documentation has lost to measurement three times in this file (facts 2, 3, 4) |
| 12c | **`claude-opus-5-6` (code and creative-visual since 2026-12-21) and `claude-fable-5-2` (the session advisor) accept all five effort rungs — `low` / `medium` / `high` / `xhigh` / `max`. `claude-opus-5-6`'s DEFAULT rung is `medium`, not `high`, as was `claude-opus-5-5`'s, the code pick from 2026-09-22 to 2026-12-21; `claude-fable-5-2`'s default is `high`.** Unlike `claude-opus-4-6` (no `xhigh`) and `claude-haiku-4-5` (rejects `effort` entirely), all of them span the full ladder, exactly as their predecessors `claude-opus-5`, `claude-fable-5-1` and `claude-fable-5` did | The `code` and `creative-visual` lanes pin `claude-opus-5-6` and the session advisor is `claude-fable-5-2`, each its lane's shipped default and recommendation (`org-config.template.md` § Model statics, rows 3 and 1, since 2026-12-21), so Step 0.4b's `creative-visual` effort object and Step 0.4c's `code` object are rendered from this rung set: creative-visual recommended `medium`, offering the four nearest it (`xhigh`/`high`/`medium`/`low`, dropping the far `max` end per audit-setup.md § Step 0.4d); code recommended `high`, offering `max`/`xhigh`/`high`/`medium`. The advisor has no effort object. **The `medium` default changes what the ladder does not.** A reader who calls code's `high` "the API default" is wrong on this pick: `high` is one rung ABOVE the default, so `org-config.template.md` § Effort statics states it as a deliberate raise. Without an established rung set the effort budget cannot render either object — this was blocker 3b of the creative-lane split | **DOCUMENTED, not measured** — read from the `claude-api` skill's model reference (the Thinking & Effort per-model table, and the Fable 5.1 section: *"Control depth with `output_config.effort` (supports `low` through `xhigh` and `max`)"*), cached 2026-06-24, which sources the Anthropic model reference; re-read 2026-09-02 when the pick moved from `claude-fable-5` to `claude-fable-5-1`, which that table lists with the identical ladder, and again 2026-09-05 when the code lane moved to `claude-opus-5`, which that same table lists at `low`-`max`, all five. **Re-read 2026-11-09** when the creative-visual and advisor recommendation moved from `claude-fable-5-1` to `claude-fable-5-2`: the Anthropic effort page (https://platform.claude.com/docs/en/build-with-claude/effort.md) reads *"Claude Fable 5.2 supports all five effort levels"*, and the Fable 5.2 model page (https://platform.claude.com/docs/en/models/fable-5-2/overview) gives API effort default `high`, adaptive thinking always on, $8/$40 per MTok, 1M context, 128K max output. **Re-read 2026-09-22** when the code lane moved to `claude-opus-5-5`: that table's `Claude Opus 5.5` row reads "`low`/`medium`/`high`/`xhigh`/`max` — **default `medium`** (not `high`); per-message effort (beta) supported", which is where the differing default comes from — it is the table's own words, not an inference from the price change. The same read gives the rest of the row this pool depends on: $4/$20 per MTok, 1M context, 128K max output. **No behavioral canary was run on this host:** effort acceptance is not observable from a spawned agent's self-report the way a tool grant is (fact 4b), so per fact 12b's own rule and Operating Principle 13 this stays DOCUMENTED and **may not become a blocking check** until a canary confirms it. **Re-read 2026-12-21** when the code lane and creative-visual moved to `claude-opus-5-6`: the Anthropic models overview (https://platform.claude.com/docs/en/models/overview) and effort page (https://platform.claude.com/docs/en/build-with-claude/effort) give it $4/$20 per MTok, 1M context, 128K max output, all five effort rungs, API effort default `medium`, adaptive thinking always on; the effort page says *"Start with `medium`, the default"* and that its levels are calibrated differently from Opus 5.5's, and the overview says to check data retention requirements before choosing Opus 5.6 or Fable 5.2 under zero data retention. Not measured on this host. Added 2026-08-23 for the creative-lane split (blocker 3b); re-pointed 2026-09-02, again 2026-09-22, again 2026-11-09, and again 2026-12-21 |
| 12d | **`claude-sonnet-5-6` and `claude-opus-4-8` accept all five effort rungs — `low` / `medium` / `high` / `xhigh` / `max`.** Both span the full ladder, like `claude-opus-5-6` and `claude-fable-5-2` above and unlike `claude-opus-4-6` (no `xhigh`) and `claude-haiku-4-5` (rejects `effort` entirely). **`claude-sonnet-5-6` defaults to `medium`, like `claude-opus-5-6`; `claude-opus-4-8` keeps the `high` default.** `claude-sonnet-5-6` thinks adaptively, always on; `claude-opus-4-8`'s thinking surface differs: `{type: "adaptive"}` is the only on-mode and omitting `thinking` runs *without* it | The `analytical` lane pins `claude-sonnet-5-6` at BOTH tiers — Lead at `high`, IC at `medium` — and `creative-text` pins it at `medium`, since 2026-12-21 (`org-config.template.md` § Model statics row 4, § Effort statics, and the Tier/Model/Effort table); from 2026-09-09 to 2026-12-21 both analytical tiers pinned `claude-opus-4-8`, which stays pool row 2 and is still what those projects recorded. Analytical is the default lane, so an employee with no lane override resolves here: this is the rung set most employees in a generated org are budgeted against. A `medium` lane on it is offered `xhigh`/`high`/`medium`/`low`, a `high` lane `max`/`xhigh`/`high`/`medium`. Without it the effort budget renders the analytical and creative-text objects against no established ladder — the same blocker 3b shape the creative-lane split hit | **DOCUMENTED, not measured** — read from the `claude-api` skill's model reference (the Thinking & Effort per-model table, whose `Opus 4.8 / 4.7` row lists `low`/`medium`/`high`/`xhigh`/`max` and states `budget_tokens` is removed, 400), cached 2026-06-24, which sources the Anthropic model reference. Read 2026-09-13. **No behavioral canary was run on this host:** effort acceptance is not observable from a spawned agent's self-report the way a tool grant is (`platform.md` fact 4b, § Fact 4b), so per fact 12b's own rule this stays DOCUMENTED and **may not become a blocking check** until a canary confirms it. **`claude-sonnet-5-6` read 2026-12-21** from the Anthropic models overview (https://platform.claude.com/docs/en/models/overview) and effort page (https://platform.claude.com/docs/en/build-with-claude/effort): $2/$10 per MTok, 1M context, 128K max output, all five effort rungs, API effort default `medium`, adaptive thinking always on, and *"If `medium` isn't enough, try `high` and `xhigh` before `max`"*. Not measured on this host. Added 2026-09-13 for `claude-opus-4-8` — the analytical lane had been pinned to it since 2026-09-09 with no rung set on record; `claude-sonnet-5-6` added 2026-12-21 |
| 12e | **A spawn's `model` argument takes only `sonnet`, `opus`, `haiku` or `fable`, and a `PreToolUse` hook can set it.** (a) `updatedInput` on `Agent` with a `model` added is honoured with no `permissionDecision` beside it, and the child runs on it. (b) The names ran `claude-sonnet-5-6`, `claude-opus-5-6`, `claude-haiku-5-5` and `claude-fable-5-2`. (c) With no model, `Explore`, `Plan` and `claude` inherit the session's, and an omitted `subagent_type` is `general-purpose`. (d) A `PreToolUse` payload carries `model`, the full ID of the model that made the call, in the main session and in a subagent; `SessionStart`, `UserPromptSubmit` and `SubagentStart` carry none. (e) An agent pinned to a model the account cannot use fails its spawn with `There's an issue with the selected model … It may not exist or you may not have access to it` (`model_not_found`), and the session goes on | What the spawn model and the design guard rest on (`procedures/hooks.md` § Models at the spawn, § Models at the edit), and why the advisor sentence says to carry on when the spawn fails | ✅ **MEASURED 2026-12-21 on 2.1.354**, headless, by reading each payload's `model`; (e) with an invented model ID, so an account that merely lacks access was not tried. On 2.1.322 a hook-changed input in auto mode made the host refuse later calls in the same response (`wf-bash-stdin` header); five runs on 2.1.354 did not |
| 14 | **Omitting `tools:` inherits every tool available to subagents — it is not a revocation.** Background subagents receive a narrower built-in set than foreground ones | The default grant is the safe default it was already treated as. Answers the standing worry that an agent with no `tools:` line silently resolves to *no* tools | unverified — read from [the subagent reference](https://code.claude.com/docs/en/sub-agents) on 2026-08-03, not canaried |
| 15 | Subagents **inherit the parent session's permission context**; an absent or empty `permissions.allow` is **not** "deny all" | A grant the main session lacks is a grant no employee has, so the settings review at `audit-setup.md` § Permissions is an org-wide precondition rather than a per-agent one | unverified — same source and date |
| 16 | **There is no per-agent `permissions:` frontmatter field.** The agent-side fields are `tools:`, `disallowedTools:`, `permissionMode:`, `mcpServers:`, `hooks:` — and `tools:`/`disallowedTools:` govern tool **presence** while `permissions.*` governs tool **use** | Load-bearing, and it is the fact that says a requested design is not expressible: per-agent permission *rules* cannot be written into a handbook. The capability boundary is per-agent; the usage rule is not | unverified — same source and date |
| 17 | Permission rules from different settings scopes are **concatenated and deduplicated, not replaced** | **The guarantee behind `0 removed`** (`audit-setup.md` § Permissions): adding a grant cannot delete a rule the user wrote. If this measures false, that section's central promise fails and the conflict row must be revisited | unverified — same source and date, and the one here most worth canarying first |
| 18 | **A handbook run as a named agent-teams teammate loses two frontmatter fields outright: `skills:` and `mcpServers:` are "not applied", and the teammate loads skills and MCP servers from project/user settings like a regular session.** `tools:` and `model:` *are* honored; coordination tools are forced on top regardless | **The largest conditioning in this file.** Fact 10 is the only deterministic doctrine channel an employee has, and this is a spawn form in which it silently does not exist — a teammate gets the handbook body appended to its prompt, but none of the preloaded skill content the body assumes it has read. Not a bug to report: it is documented intent | documented, not measured — read verbatim from [the agent-teams reference](https://code.claude.com/docs/en/agent-teams) on 2026-08-03, page self-stamped **v2.1.178**. No instrument ships for it: the fixture fact 2d was measured with, `.claude/agents/wf-canary-ic.md`, was project-local and never shipped, the shipped fixtures were removed in 1.30.2, and fact 24's `--agents` form does not name a teammate |
| 20 | **`All tools` is a DISPLAY string the harness generates when `tools:` is empty — it is not a value.** Written literally into frontmatter it parses as a one-entry allowlist naming a tool that does not exist | **The failure presents as the opposite of what it is:** the frontmatter reads maximally permissive and the agent can call **nothing**. Fact 14 is the correct expression of "everything" — *omit* `tools:` — and `wf-conform` now refuses the literal on every tier. It is the delegating tiers, which carry no `tools:` line, whose display output says `All tools`, so a round-trip through a human or an agent reading that output is exactly how the phrase gets written back | reported 2026-08-05 by an authoring agent that **declined the instruction** and checked the harness rather than executing it; not canaried here. Treated as DOCUMENTED, and the guard is defensive either way — refusing the literal costs nothing if the fact is wrong |
| 19 | **A dispatched author works in its OWN context window: N handbooks cost N spawns and accumulate NOTHING in the caller.** Only the returned result reaches the dispatcher | **The fact the conversion batch rests on.** A run that authors INLINE makes its own context the bottleneck and will correctly conclude a large roster is impossible — which is what happened on 2026-08-04, 0 of 40 converted with 192 of 200 spawns unspent. `procedures/audit/step-5-author.md` § Step 5 dispatches for this reason, and `conversion-taxonomy.md` bars context capacity from ever deferring a run | ✅ **MEASURED 2026-08-04** — 4 handbooks authored in one parallel wave: **411,014 subagent tokens and 104 tool calls outside the caller**, 4 of 4 returned complete, wall-clock the slowest author rather than the sum. Evidence `measurements/2026-08-04-dispatched-authoring.md` |
| 22 | **Hook observability for runtime monitoring.** **`PostToolUse` fires for tool calls made *inside* subagents when the hook is registered at `settings.json` scope** — not only in the main loop. It receives `tool_name` + `tool_input`, so identical-call repetition is detectable; it may emit `additionalContext` or `{"continue": false}` but **cannot block a call — it runs *after* the tool executes.** And **no hook exposes live per-step context size or %-of-window**; the only "context is now large" signal is `PreCompact` with `trigger="auto"` | This is what makes a **loop-guard hook** buildable — a guard watching for repeated identical calls inside an employee can fire, because PostToolUse reaches subagents and sees `tool_input`. That line is the load-bearing one. But such a guard can only observe-and-inject, never prevent (it is post-execution), and it cannot gate on context size — a "context is getting large" guard has only `PreCompact(auto)` to key on, not a live percentage. Bears on fact 21's context-rot risk and on any runtime monitor. **The no-live-context-size half is correct and is NOT contradicted by fact 23**: that fact reads the transcript on disk, which no hook does and which something must call. The two answer different questions and both stand | documented, not measured — read from the Claude Code hooks documentation and verified 2026-08-19 (running harness 2.1.233); not canaried. Three documented claims in this file have already lost to measurement (facts 2, 3, 4), so the load-bearing "PostToolUse fires in subagents" line earns a canary before any gate rests on it |
| 26 | **Several `AskUserQuestion` calls in ONE assistant message are presented newest-first**, so the user answers them in reverse. Questions inside one call, and options inside one question, keep their order | The audit's six setup questions are ordered by dependency — the backup before any writing gate, the effort calls after the model calls whose answers decide their rungs — so `audit-setup.md` § Rendering the calls requires each call alone in its message and `INV-BUDGET` reports the order. A hook cannot see sibling calls, so that report is advisory | **reported, INFERRED FROM ANSWER TIMESTAMPS — not seen on screen and not measured here.** Source: a customer audit transcript (`audit-20260915T180847Z`, workforce 1.59.1, harness version not recorded): backup+advisor, model A and model B shared one message and were answered model B 18:10:06Z, model A 18:10:16Z, backup 18:10:24Z; effort A and B shared another and were answered B 18:12:23Z, A 18:12:28Z. Not measurable by an agent: answering requires the user |
| 30 | **Claude Code ends a turn by itself after 8 `Stop` hook blocks in a row** (changelog 2.1.143; the count is `CLAUDE_CODE_STOP_HOOK_BLOCK_CAP`) | `wf-widen.keep_going` continues a turn working the Work list at most six times per message and blocks once more to say what is left, so its seven stay under the eight and the session, not the harness, ends the run | unverified: read in the changelog, not measured on this host |
| 22a | **The `PostToolUse` payload shape a subagent boundary can be built on, and the four properties it rests on.** (a) `agent_id` is present on a `PostToolUse` payload fired from inside a subagent and **absent** on one from the main thread, so it is the identity test and `agent_type` is not. (b) `agent_type` is present on a Task-spawned subagent (`general-purpose`) and **absent on a `type: "agent"` hook's own agent**, which still carries `agent_id` as `hook-agent-<uuid>` — so both keys are required before anything keyed on a handbook is read. (c) There is **no `agent_transcript_path` on `PostToolUse`** (that key is on `SubagentStop`); `transcript_path` names the **parent session's** transcript, and the subagent's own sits at `<dir of transcript_path>/<session_id>/subagents/agent-<agent_id>.jsonl`, every row carrying `isSidechain: true` and `agentId`. (d) **`additionalContext` returned from `PostToolUse` inside a subagent does reach that subagent**: it arrives as a `hook_additional_context` attachment in the subagent's own transcript | **This is the canary fact 22 demanded before any gate rested on it**, and three of its four halves corrected a design written from the documentation: `wf-turn-budget` was specified to key on `agent_type`, to read `agent_transcript_path`, and to assume the injection arrived. Only (d) was as designed. (b) was predicted by nothing and would have sent the hook looking for `.claude/agents/None.md` on every call of every agent hook on the machine | **MEASURED 2026-10-12 on Claude Code 2.1.296**, this machine, one `claude -p --model sonnet` run spawning one `general-purpose` subagent that made three Bash calls, with a throwaway `PostToolUse` hook dumping every payload and injecting `additionalContext` on the subagent's second call. Evidence: 6 subagent payloads and 2 main-thread payloads dumped, plus the agent-hook payload that produced (b); the subagent ran the injected `echo` as its next call and the main session reported it. **Depth 1, foreground, one subagent, non-interactive** (`spawnDepth: 1`, `requestShape: foreground` in the agent's own `.meta.json`) — a nested spawn and a background agent are outside what was measured |
| 22b | **`background_tasks` is the WHOLE SESSION's task list on every stop, and a subagent's stop payload is keyed to its PARENT.** (a) A `SubagentStop` payload carries `background_tasks` holding tasks the stopping agent never started — the row is `{id, type, status, description, command}` and `status` reads `running` — so a gate on that field exempts an agent for work a sibling or the parent is doing. (b) A `Stop` payload carries the same list, non-empty while a shell runs and `[]` once it has finished, so the field is live rather than a per-turn record. (c) A subagent's payloads carry the **parent session's `session_id`**, identical on `SubagentStart`, its `PostToolUse` calls and `SubagentStop` — so every piece of widen state keyed by `session_id` alone is ONE slot shared by the main session and every concurrent agent. (d) **`SubagentStart` carries no `prompt`**, and the subagent's own transcript does not exist yet at that event, so an agent's own ask cannot be read there. It is readable at `SubagentStop`: the payload carries `agent_transcript_path`, and that file's first `isSidechain` `user` row **is** the spawn prompt verbatim | **(a) and (c) are the measurements the kickback rebuild rests on.** (a) says `wf-widen`'s `background_tasks` exemption cannot be narrowed into correctness for a subagent — the field can never tell that agent's own state — which is why the gate was removed rather than tuned. (c) turns "subagents carry their parent's `session_id`" from the plan's *unverified* note into the reason per-agent keying is required: without it, every judged agent reads the main session's tag and the user's message becomes its work order. (d) contradicted the step as written ("capture each agent's own ask at `SubagentStart`"): the tag is OPENED there and its ask RESOLVED from the agent's own transcript at the first event where that file exists | **MEASURED 2026-10-12 on Claude Code 2.1.296**, this machine, two `claude -p --model sonnet` runs in a throwaway project with a `Stop` / `SubagentStop` / `SubagentStart` / `PostToolUse` hook dumping every payload. Each run started `sleep 90` as a background shell, then spawned one `general-purpose` subagent that made one Bash call. Evidence: 9 payloads in run 1, and run 2 added the probe that produced (d) — `derived_exists: False` at `SubagentStart`, `True` at `SubagentStop` with the ask read back verbatim. **One background shell, one subagent, depth 1, non-interactive**; a second concurrent agent and a `type: "agent"` hook's stop are outside what was measured |
| 22c | **A backgrounded Bash call can be watched from its own `PostToolUse`, in a subagent too.** (a) `PostToolUse` fires for a `run_in_background` Bash call made inside a subagent, with that agent's `agent_id`, and `tool_response.backgroundTaskId` names the shell; the subagent's row also carries `backgroundEndsWithFinalResponse: true`. (b) The shell's output file is `<tmp>/claude-<uid>/<project>/<session>/tasks/<id>.output`, under the PARENT's session id for a subagent's shell, and `fuser` on it returns the shell and its child. (c) A process the hook starts in a new session outlives the hook and keeps running until it exits on its own. (d) `UserPromptSubmit` fires on a `<task-notification>` that opens a main-session turn, and its `prompt` carries the `<output-file>` path | **What `wf-bg-watch` rests on** (issue i18): (a)-(c) are why the watcher is started from `wf-bash-stdin@background` rather than a new hook row, and (d) is why `wf-task-tag` can hand a STALLED flag to an idle main session on its next notification as well as its next typed message. `Stop` and `SubagentStop` carry no context field a model reads short of a block, so no flag is handed over there | **MEASURED 2026-11-27 on Claude Code 2.1.332**, this machine, one `claude -p --model sonnet` run in a throwaway project with a hook dumping every `PreToolUse`, `PostToolUse`, `UserPromptSubmit`, `SubagentStart`, `SubagentStop` and `Stop` payload. The main session and one foreground `general-purpose` subagent each started one `run_in_background` `sleep`; the hook's detached child sampled each output file every 3 s and exited when `fuser` found no holder. **Depth 1, non-interactive, Linux**; a nested spawn, a background agent and macOS are outside what was measured |
| 22d | **A `SessionStart` hook can tell it is one, and which Claude process it serves.** (a) The hook's parent is the `claude` process itself. (b) Its environment carries `CLAUDE_PID`, naming that process, and `CLAUDE_ENV_FILE`. (c) A Bash tool command in a live session carries `CLAUDE_PID` and no `CLAUDE_ENV_FILE`. (d) A `PreToolUse` hook's `updatedInput` on Bash is permission-checked again, part by part, as the UPDATED command: a line prefixed to an allowed `echo` was held for approval as its own part | **What `wf-cpu-share` rests on** (issues i4, i6): (a)-(c) are how it finds the session to confine and why a hand run or a test harness feeding `wf-heal` a SessionStart payload confines nothing. (d) is why no hook wraps a heavy command in a runner on the agent's behalf: the user would be asked about the runner on every heavy command | **MEASURED 2026-12-22 on Claude Code 2.1.354**, this machine: one `claude -p --model haiku` in a throwaway project with a SessionStart hook dumping its ancestry and environment, compared with this session's own Bash environment; and one with a `PreToolUse` Bash hook returning `updatedInput`, answered "This Bash command contains multiple operations. The following part requires approval: '…/waiter.sh'". **Default permission mode, Linux, native build**; auto mode, the npm build and macOS are outside what was measured |
| 22e | **A `PreToolUse` hook can hold one Bash call without holding anything else.** (a) A hook that sleeps 25 s held its own subagent's call 25 s while a second subagent's two Bash calls ran and returned inside that window. (b) A non-zero exit fires `PostToolUseFailure` (with `error: "Exit code N"` and the call's `tool_use_id`), not `PostToolUse`. (c) A `run_in_background` call's `PostToolUse` fires at launch with `backgroundTaskId` and `backgroundOutputPath`. (d) Each Bash call runs as a direct child of the `claude` process, a session leader whose command line holds `eval '<command>'` with every `'` written `'"'"'` | **What `wf-heavy` rests on** (issue i7): (a) is why the queue waits inside the hook rather than rewriting the command (fact 22d (d)); (b) and (c) are when it releases a slot; (d) is how its holder finds the call's shell, and the shell's session id is how it follows a job the shell detached | **MEASURED 2026-12-22 on Claude Code 2.1.354**, this machine: one `claude -p --model haiku` in a throwaway project with Pre/PostToolUse/PostToolUseFailure Bash hooks logging every payload, two parallel subagents, an `exit 3` and a `run_in_background` call; (d) read from this session's own shell in `/proc`. Then two concurrent `claude -p` sessions with two subagents each ran four `npm test` stand-ins strictly one after another in arrival order through the queue. **Default permission mode, Linux, native build**; auto mode and macOS are outside what was measured |
| 22f | **A subagent's report can be checked before it is delivered.** (a) `PreToolUse` matched on `SubagentHandback` carries `session_id`, `transcript_path` (the PARENT's), `agent_id`, `agent_type`, `model`, `tool_name`, `tool_use_id` and `tool_input.message`, the report; no `scratchpad_dir` and no `agent_transcript_path`. (b) The agent's own transcript (fact 22a c) exists then, and its last assistant row is this hand-back. (c) A `type: "agent"` hook answering `ok: false` denies the call: the agent gets an `is_error` result "PreToolUse:SubagentHandback hook error: Agent hook condition was not met: <reason>", keeps working and hands in again; only the corrected report is delivered. (d) A timeout ("Agent hook did not return structured output") delivers the report | **What the report check rests on** (`senses.md` § The report check): (a) and (b) are how `wf-widen@handin` builds the case from the agent's own run, (c) is the send-back and why `wf-turn-budget` does not read a refused hand-back as the end of a run, and (d) is why the check can never hold a report forever | **MEASURED 2026-12-30 on Claude Code 2.1.358**, this machine: four `claude -p --model sonnet --permission-mode auto` runs in a throwaway project with a dumping command hook and an agent hook on `PreToolUse` `SubagentHandback`, one foreground and one background `general-purpose` subagent; then live runs of the built check. **Depth 1, auto mode, Linux**; nested agents and macOS are outside what was measured |
| 22g | **A command hook and an agent hook on the same `PreToolUse` run in parallel, and the command can rewrite the delivered report.** (a) The command's file (a 20 ms script) was there before the agent hook's first Read. (b) `updatedInput` from the command hook, carrying `tool_input` with a changed `message`, is what the parent receives, for a background agent too. (c) Two agents handing in at the same moment are each judged on their own case file | **Why the case file is named by `tool_use_id`** (a lost race is "no case, delivered unchecked", never another hand-in's case) **and how the note reaches the session** (b) | **MEASURED 2026-12-30 on Claude Code 2.1.358**, same runs as 22f; (c) in a live run of the built check with two agents. **Auto mode, Linux** |
| 22h | **A hook agent's Read is refused outside the project and the session's own folder, and the refusal is silent.** Hook agents run in `dontAsk` mode: a Read of a file in /tmp was denied ("Read tool permission denied" in the debug log only), the juror answered as if there were no case, and the report passed. A Read in `<transcript_path without .jsonl>/` beside the transcript is allowed | **Why the case file lives in the session's own folder** and never in /tmp or the scratchpad: two false claims were delivered unchecked while it sat in /tmp | **MEASURED 2026-12-30 on Claude Code 2.1.358**, live `claude -p --permission-mode auto` runs of the built check, debug log read. **Auto mode, Linux** |

**Facts 14–17 were researched together on 2026-08-03** for the settings review, and they are the reason
that review **reports rather than blocks**. Three documented claims in this file have already lost to
measurement (facts 2, 3, 4). These four are load-bearing for a procedure that writes into a user's
settings file, which is precisely the combination that earns a canary before it earns a gate.

**Do not mistake the agent listing for a measurement.** The harness's available-agent-types listing
prints each definition's `tools:` line — the grant it *requested*. Fact 2c's run is the proof that this
is not the resolved grant: the listing showed `Read, Write, Agent` for a fixture whose real grant
withheld `Agent`. A grant is measured only by a spawned agent reporting its own tool list and the
outcome of a real call. This applies to every `tools:` claim in this file.

---

## Derived constants — stated ONCE, here

The numbers in the header block are the **single source of truth**. No other file restates them.

`SKILL.md`, `procedure-for-procedures.md`, `org-chart-format.md`, and every procedure say *"the measured
tier limit"* and read it from here — never *"exactly three tiers"* as a literal. The reason is
forward mobility: if a future harness raises the depth limit, the org's shape should change by
**re-measuring and updating one line**, not by hunting the phrase "three tiers" through fifty files
and hoping none were missed.

The same applies to the concurrency and session caps, and to model IDs (which live in
`org-config.md`, never in prose).

**A restated constant is a bug.** A grep for a hardcoded tier count outside this file is a `verify`
finding, not a style preference.

### The three declared exceptions

Each is unavoidable, and each is *declared* so it can be swept deliberately rather than discovered:

| Where | Why it cannot reference this file | On a change |
|---|---|---|
| `install` / `install.ps1` | shell scripts fetched by `curl`/`irm`; they cannot read markdown at install time, and they must *write* the value into settings | update both, and `verify` reconciles the settings file against `TIER-LIMIT` |
| `README.md` / `COMMANDS.md` | they describe the product to a human, who needs the actual shape stated | update the prose — user-facing docs describing a stale org shape are a defect in their own right |
| `scopes.md` | documents this exception list | update alongside |

**A tier-limit change is therefore a four-file edit, not a one-file edit** — this file, the two
installers, and the user-facing docs. That is the honest number, and stating it here is what keeps the
sweep complete. Everywhere else, a hardcoded constant is a finding.

## Staleness — what happens on upgrade

`verify` compares `MEASURED-ON` against the running `claude --version`.

| Condition | Result |
|---|---|
| versions match | facts are current; proceed |
| versions differ | **every MEASURED fact is STALE.** Report it, and treat the facts as DOCUMENTED — i.e. usable as a working assumption, but **barred from being blocking checks** until re-measured |
| no `MEASURED-ON` stamp | the file predates versioning; treat all facts as STALE |

Staleness is a **warning, not a block**. A stale fact is still the best information available, and
refusing to run because the harness moved would be worse than proceeding with a stated caveat. But a
stale fact may not be the basis of a gate that refuses a user's work.

### Two levels of measurement — shipped, and local

**This file is a distribution channel for harness knowledge.** It ships with the release, carrying
the maintainer's measurements and their version stamp. When the harness moves and the maintainer
re-measures, `/workforce update` carries the corrected facts to every install — one pull, and at
personal scope, every project on the machine. That is the main mitigation for a fast-moving harness:
most users never have to measure anything.

But the shipped stamp is the *maintainer's* host. A user on a different Claude Code version needs
their own answer:

| Level | File | Ships? | Wins when |
|---|---|---|---|
| shipped baseline | `references/platform.md` (this file) | yes, replaced on every update | no local measurement exists |
| local measurement | `${CLAUDE_PROJECT_DIR}/.claude/workforce/platform-local.md` | **never** | it exists and its `MEASURED-ON` matches the running harness |

A local measurement is written by `wf-apply --run-canary --execute` (`staging.md` § Phase C) and is **project state**, so an update can
never clobber it (`scopes.md`). `verify` reports which level is in force, by path.

**Re-measuring** is the tier canary (`staging.md` § Phase C) plus the background and tool-grant
probes — a handful of subagent spawns. Run it after any Claude Code upgrade. Update the header block,
the fact rows, and the evidence paths together in one edit, so a stamp can never claim coverage the
rows do not have.

### Why `update` is safe to run often

`update` is a **clean full replacement** of the skill directory, not a merge. Nothing a user edits
lives inside it — config, chart, personnel records, and local measurements are all project state.
There is no clobber risk to weigh against staying current, which is the point: an update path people
hesitate to run is an update path that does not mitigate anything.

## Adding a fact

1. **Measure first.** Write a canary that reports what it *observes*, never what it expects. Instruct
   it explicitly: "report only what you actually observe; never infer from documentation."
2. Record the evidence file path and the harness version alongside the fact. **Evidence goes in the
   maintainer's `measurements/` directory, never only in `.claude/workforce/`**, which is project state
   and gets pruned. `measurements/` is private and `.gitignore`d since 2026-12-24, because raw output
   describes real projects and this repository is public. A clone cannot open the file, so the fact
   states its own result here: what was run, on which version, and what was observed, with no project,
   session or person named.
3. Move a row from DOCUMENTED to MEASURED only when a canary covered it **on the host in question**.
4. When a measurement contradicts documentation, **the measurement wins** — and the contradiction is
   written down here, not quietly reconciled. Fact 2 exists in this shape on purpose.
5. If the fact is a number other files need, add it to the header block and reference it from there.
   Never let a second file restate it.
