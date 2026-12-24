# checksums — integrity stamps for immutable blocks

Low risk; executes immediately. `/workforce checksums [target]`

Generates and verifies the sidecar covering `<!-- origin: user | immutable: true -->` blocks and the
`contract-stamp` on each handbook.

---

## The inherited lesson — read this before writing a generator

claude-enforcer's `INC-2026-07-29-sidecar-format-mismatch`: a checksum generator wrote rows its own
parser could not read. The hook then **reported clean about blocks it never examined** — the worst
possible failure for a verification mechanism, because it is indistinguishable from working, and it
was the *second* defect in that subsystem.

Four rules follow, and they are not optional:

1. **Generators are strict; readers are liberal.** Emit exactly the canonical format; accept minor
   variation when reading.
2. **Read back and re-parse.** After writing, the generator re-reads its own output **with its own
   reader** and confirms every row it intended is present and parses. A generator that cannot verify
   its own output has not finished.
3. **Report coverage as a count** — `"N of N blocks examined"` — **never a bare "clean".** A
   verification that cannot state its coverage is not evidence.
4. **`PARTIAL` and `UNREADABLE` are first-class states**, not silence.

| State | Meaning |
|---|---|
| `OK` | every block hashed and matching |
| `MISMATCH` | a block's content changed — **flag, never repair** |
| `PARTIAL` | some blocks could not be read; coverage is incomplete and named |
| `UNREADABLE` | the sidecar itself does not parse; treat as no coverage at all |

## The row grammar — canonical, and the one thing this file did not state

**One row per distinct block TEXT in a file, keyed by its content. The digest is over the NORMALIZED
block content, never the file.**

```
<sha256>  <path-relative-to-project-root>
```

| Field | |
|---|---|
| `<sha256>` | 64 lowercase hex, of the block's content between its markers, normalized. It is the row's key |
| `<path>` | relative to `${CLAUDE_PROJECT_DIR}`, so a sidecar survives being moved with the tree |

**A row says "this file holds this text", never "slot N holds this text".** Per file, readers compare
the stamped digests with the blocks on disk:

| On disk | State | `--execute` |
|---|---|---|
| a block whose digest has a row, wherever it sits | `OK` (a moved block stays OK) | nothing to write |
| a block with no row, in a file that lost no stamped text | `UNPROTECTED` (an insert or an append) | writes its row |
| a block with no row, in a file whose stamped text is gone | `DRIFT` (an edit) | refuses; the stamped digest stays |
| stamped text gone and nothing new in its place | `MISSING` (a removal) | refuses; the row stays |
| a row for a path outside the scope, or gone | `ORPHAN` | drops the row |

**How an edit is told from a removal plus an insert.** An edit is the one change that makes a stamped
digest leave a file at the same moment an unstamped one arrives there. So while a file has lost stamped
text, every unstamped block in it is `DRIFT`, and none is recorded without `--restamp`: the hash cannot
say which new block is the edit of which lost one, and holding all of them is the side that cannot bless
a reworded directive. Appending an item inside one user block changes that block's digest, so it is
`DRIFT` too, as it should be.

**Byte-identical blocks in one file share one row**, because a key is unique. Removing one of two
identical copies loses none of the user's words and is not reported. *Measured 2026-11-09: no file in
a film-studio project's 326 blocks held a duplicate.*

**A LEGACY row ends `:directive:<N>`.** Through 1.86.1 rows were keyed by position, and one block inserted
above others read every block below it as DRIFT: a film-studio project (2026-11-09) showed 97 DRIFT rows,
96 of them blocks that had only moved, and `--execute` had written 12 slots with the digest of the block
above them while the inserted blocks got no row. Every reader still parses a legacy row and reads it by
its digest alone. `wf-stamp.migrate_sidecar` rewrites a legacy sidecar by content, **carrying every digest
and recomputing none**, so a block that drifted is still DRIFT afterwards. Three paths run it: `wf-heal`
at `SessionStart`, `wf-settings-apply --heal --execute` (`verify` § Hook wiring, `audit` Step 6-G), and
any `wf-stamp --directives --execute` (`audit` Step 5-STAMP).

**Block SELECTION, stated once for the same reason — and it was not stated at all until 2026-08-03.**
This file specified how to *normalize* a block and never how to *find* one, so two readers of the same
tree disagreed on the count:

| Form | Counts as a block? |
|---|---|
| the marker **alone on its line, at column 0** | **yes** — this is the canonical form |
| the marker **indented** | **no** — in markdown an indented line is a code block, so it is documentation ABOUT the format. Reported as a MENTION, never silently dropped |
| the marker quoted **inline in prose or inside a JSON string** | **no** — it is a mention, not a block |

**The discriminator is "alone on its line at column 0", and it is the whole rule.**

*Corrected 2026-08-05, and this file was WRONG against every reader that ships.* It read "leading
whitespace allowed" and listed a marker inside a fenced code example as counting — while `wf-census`,
`wf-conform`, `wf-protect-directives` and both `bin/check` sites (retired 2026-10-14) rejected an indented marker, on the
ruling that an indented line in markdown IS a code block. `bin/baseline` had established that and
measured it: 68 naive against 37 anchored, 46% inflation, *"a marker quoted inside a sentence is
documentation about the format, not a span opener."*

**Found by a real `/workforce audit` on a business-site project** (`audit-20260805T222157Z`), which reproduced
the contradiction against its untouched pre-audit sidecar and generated to the readers' rule while
filing `DEF-2026-08-05-checksum-index-shift-indented-marker` upstream. The spec was the outlier, so the
spec moved. A template that needs its markers seen ships them at column 0. A line quoting a START marker inside a JSON string literal — as `enforcement.md` § The machine-owned
region does, to show why markers cannot live in JSON — documents a hazard. It does not open a region.

*Written after a sweep's re-derivation took four attempts to agree with this command's own generator —
64, then 65, then 71, converging on 76 of 76. **Every mismatch was an INDEX SHIFT, never content
drift**: `directive:2` hashing to the digest recorded for `directive:1`, because one reader counted an
inline mention as block 1 and the other did not. Content was never at risk and no user text was ever
in doubt, which is exactly what made it survivable long enough to matter — a per-block digest whose
per-block INDEX is computed differently by two readers reports MISMATCH on healthy files and OK on
drifted ones, and this file's rule 1 ("generators are strict; readers are liberal") cannot resolve it
because liberality about spacing says nothing about which spans exist.*

**Normalization, stated once because two readers must apply the same rule:** strip leading and trailing
whitespace from the span, then right-strip every line. Nothing else — no case folding, no whitespace
collapsing inside a line, no markdown normalization. A sacred block's punctuation is the user's.

**Comment lines start with `#` and are ignored. A data line that does not match is MALFORMED and is
reported** — never skipped. Generators are strict, readers are liberal (rule 1 above), and "liberal"
means tolerant of spacing, not tolerant of rows it cannot read.

**Why per-block and not per-file.** A file-level digest answers "did this file change", which is the
wrong question: a handbook changes constantly and its immutable block must not. Per-block is the only
granularity where a MISMATCH means what this command says it means.

*This grammar was unwritten until 2026-08-03 while **two shipped readers already parsed the file**.
`wf-protect-directives` read `<sha>  <path>:directive:<N>` and hashed normalized block content;
`wf-conform` split on a double space and hashed whole-file bytes. They could not agree even on a
well-formed row, and each reported confidently. That is the incident this file opens by citing,
reproduced inside the project that wrote the warning — and it happened because a rule said "emit
exactly the canonical format" without the canonical format being anywhere.*

## What is stamped

| Target | Covers | Drift means |
|---|---|---|
| immutable directive blocks | verbatim content | a sacred block was reworded — a directive violation |
| handbook `contract-stamp` | normalized `## Procedure` + `## Verification` | the eval baseline is stale; queue a `review` (`references/deferred.md`) |
| `operating-principles` | the Strategic Objective and each principle | the constitution changed outside `charter` / `principles` |
| data skill `## Schema` + `## Invariants` | normalized content | the contract several employees read changed outside `amend` |
| extracted directives | each block in `.claude/workforce/directives/` | an extracted user directive was altered after its source was swept |

**The extracted-directives row is the one with no second copy.** Everywhere else, drift means two things
disagree and the original is still available. Once a conversion sweep has run, the extracted file *is*
the original — its source is gone. Drift there is unrecoverable from anything but a backup, so it is
reported at the top of the run rather than in sequence.

## On mismatch

**Flag; never repair.** A mismatch means either a legitimate amendment that did not update the stamp,
or an unauthorized edit — and the two are indistinguishable from the hash alone. Re-stamping would
erase the only evidence that something changed.

Report the target, the section, and both hashes. Resolution is a human or `amend` decision.

**One row moves without a human: a project-scope install's own copy, on the release's word.** An
`update` rewrites `.claude/skills/workforce/`, and a release that rewords a shipped block left that
file's row stamping the old text, so `verify` failed until someone restamped by hand (customer
DEF-Q-019, 1.108.2). `wf-stamp.refresh_shipped` rewrites the rows of a file under
`.claude/skills/workforce/` only when the digests of the blocks it holds are **exactly** the set the
installed `.immutable.sha` stamps for it. A hand edit there matches no shipped digest and stays `DRIFT`;
nothing outside the installed skill is touched. It runs from `wf-heal` at `SessionStart`, prints
`REFRESHED`, and writes the ledger. The distribution's own `workforce/.immutable.sha` is checked by `bin/gen-changes` at every
release, which writes nothing while it disagrees with the shipped blocks.

## Where it runs

`verify` calls this, and `audit` refreshes stamps after any authorized change. **The sidecar path is
`${CLAUDE_PROJECT_DIR}/.claude/workforce/.directives.sha`** — named here because an inherited hook
once read a sidecar that no procedure wrote, and reported `NO-COVERAGE` forever. A generator with no
named destination is not a generator.

**Both halves have a script. The `contract-stamp` half got one 2026-09-05; the sidecar half got
one 2026-09-07.**

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --directives            # report
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --directives --execute  # write MISSING rows
```

It collects every `<!-- origin: user | immutable: true -->` block in **every `.md` file under
`.claude/`**, except the run scratch (`wf-census.SACRED_SCRATCH`: `.claude/workforce/work/`,
`.claude/workforce/staging/`, `.claude/workforce/retired/`) and whatever `.censusignore` declares out. That set is one function, `wf-census.sacred_scope`. `wf-stamp`
writes rows over it and `wf-conform` demands rows over it, so the two cannot disagree about which
blocks need a row. `wf-protect-directives` reads the same scratch list and stays quiet there, so the
hook never fires on a block the sidecar has no row for. `retired/` joined the list 2026-09-16: audit
Step 6-F lifts every span into `CATALOG-ANCHOR.md` before it archives a catalog there, so the archive
is a copy guarded at source (an apps project, 8 unstamped archive blocks). It writes the canonical row, re-parses its own output
before counting the write, and prints `INV-SIDECAR` (`references/invariants.md` row 48) with every
count including the zeroes.

*Until 2026-09-15 the stamp read four roots (`agents`, `skills`, `workforce/directives`,
`workforce/personnel`) while `verify` walked all of `.claude/`. A customer host had an unchanged archive
copy under `.claude/workforce/migrated/` holding one sacred block: `verify` required a row for it, no
command could write one, and the row stayed BLOCKING until someone hand-edited `.censusignore`.*

**`--execute` writes rows for new text only, and `--restamp` is the separate gesture**, exactly as the
contract half works and for the reason § On mismatch gives: a block with no row has no prior claim to
erase, while a row whose digest differs is either an authorized amendment or an edit nobody approved,
and the hash cannot tell them apart. An `ORPHAN ROW` — one naming a block that is no longer there — is
dropped on write, because nothing can ever re-hash it and it reports coverage of nothing.

*This gap outlived four separate notices of itself. § Where it runs above named the sidecar path
precisely so that "a generator with no named destination is not a generator" would not happen to it;
`wf-settings-apply` cites `.directives.sha` as the archetype of an artifact with a reader and no
writer; `wf-stamp`'s own docstring cites it as the shape it was written to close for `contract-stamp`;
and `wf-protect-directives` line 24 recorded the gap as **shut** — "FALSE NOW ... The artifact exists."
The artifact existed because an audit run had hand-composed it, which is precisely the hand-composed
record `wf-apply --record-canary` refuses to accept for the measurement file. Four files naming a
producer, and the producer was a person typing. Found 2026-09-07 by `/workforce verify` on this
repository: two rows stale after the 1.24.0 install rewrote their files, and no shipped command able to
rewrite either.*

**A restamp scoped to one file records an authorized change and nothing else.**

```bash
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --directives --execute --restamp \
    --file .claude/skills/operating-principles/SKILL.md --authority .claude/workforce/personnel/AMD-<id>.md
```

`--file` (repeatable; `--agent <name>` names `.claude/agents/<name>.md`) rewrites only that file's rows to
what it holds now, prints each digest it records and retires, and leaves every other file's DRIFT where
it was. The authority is the contract half's: an AMD record that names the file by its project-relative
path, or an audit run directory; anything else is refused, exit 2, nothing written. The project-wide
`--restamp` remains for `audit` Step 5-STAMP. *Added 2026-11-09 after a film-studio project could record an
authorized insert only by re-blessing every unrelated drift row in the tree.*

**The `contract-stamp` half has a script, and until 2026-09-05 it had none.**

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}"            # report
"$WF/bin/wf-stamp" --root "${CLAUDE_PROJECT_DIR:-$PWD}" --execute  # write a FIRST stamp
```

It hashes the normalized `## Procedure` + `## Verification` of every **governed** handbook, plus the
bytes of every project script a declared `Check:` or `Negative:` runs (`bash <path>` and its
relatives, resolved by the resolver `wf-checkrun` uses), so an edit inside a check script is
`CONTRACT-DRIFT` too. A handbook whose checks run no script hashes exactly as before. A stamp an older
release wrote over the text alone is `PRE-FOLD`, not a mismatch, and plain `--execute` upgrades it — an
adopted agent has no `ORG-RECORD` and is skipped by name — writes
`<!-- contract-stamp: sha256:… -->` where the template puts it, re-reads its own output before
counting a write, and stamps the staged copy with the same digest so `hire.md` T6 and `wf-conform`'s
staged-matches-registered check keep agreeing.

**`--execute` writes a FIRST stamp only.** A placeholder or an absent line has no prior claim to
erase. A stamp that is a real digest and no longer matches is `MISMATCH`, and § On mismatch above
governs: reported, exit 1, never rewritten. `--restamp --authority <AMD record>` is the separate
gesture, and `amend` is what makes it — the amendment is the authorization, and `wf-stamp` refuses a
`--restamp` that cites none (exit 2, nothing written). An audit cites its run directory instead
(`procedures/audit/step-5-stamp.md` Step 5-STAMP).

*The row for `contract-stamp` in § What is stamped is four days older than this paragraph and the
whole time nothing wrote the field. Six surfaces recomputed the hash and compared it against the
shipped placeholder, so `CONTRACT-DRIFT` — the state that says an employee's contract moved out from
under its evals — could not fire on any org this product had ever built. Measured 2026-09-05 by
`/workforce verify` on playwright-mcp: five handbooks carrying `(set at registration)` and a sixth
carrying no stamp line at all. A consumer named and a producer assumed, for the fourth recorded time.*
