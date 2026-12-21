# Plan: `decompile`, a stock sibling skill that gets better with each project

Written 2026-12-20 for issue i1. Revised 2026-12-21 after wild-claude's review (agent-say 02:54Z), with its
measured claims re-checked in this session. Plan only: nothing here is built yet.

## Request

Francis, as wild-claude quoted them word for word on 2026-12-21 02:47Z: *"I'd love to add a new skill for
decompilation that will improve over time. can you get together with cw-dev and add your findings there as
a new stock option for decompilation."* (unverified: relayed by the peer session wild-claude, which says it is
verbatim from Francis's message in its session; that message is not on disk here). On 2026-12-20 Francis chose "Blueprint first" in this session's chooser.

The findings are saved at `plan/decompile-findings-2026-12-20.md`, copied byte for byte from wild-claude's
scratchpad (`cp`, 5,028 bytes, this session).

## Problem

1. **No stock skill covers reverse engineering a binary.** `ls workforce/skills` lists 14 directories:
   app-demo, blueprint, build-as-you-go, code-evaluator, handoff, notebooklm-prep, reconcile-memory,
   records-code-map, security-evaluator, shared-artifact, text-eval, timezone, ui-design, working-files.
   None of them is about decompiling. A session asked to decompile comes up with its own method each time.
2. **Two runs on this machine show how much the method matters.**
   - Fast: Wilderness `WILD.EXE`. 553 functions found, 99.66 % of 128,774 code bytes reached, 349 game
     functions with 331 annotated in full, 18 summarised and 0 not done
     (`/home/francis/DOS/wild/wildsim/study/DECOMPILE.md:9-12`, table at `:21-25`). Order: index first,
     reading second (`study/tools/build_index.py:1-16` docstring; the "Read in this order" list at `study/README.md:3-8`). The
     "about 30 hours" figure is Francis's own estimate, relayed by wild-claude (unverified: agent-say 02:54Z).
   - Slow: Patrician, `~/lab/pat-qwen4`. The plan says the packer is PKLITE
     (`~/lab/pat-qwen4/patrician-port.md:452`) with no header evidence. In both
     `packages/*/F0/PLAYER.EXE` and `SCHLACHT.EXE`, bytes 0x1C-0x1D are `0F 0D`, followed by a banner
     ("Animator PRO V2.30" / "Schlacht V1.60"). None of them contains `LZ09`, `LZ91` or `PKLITE`
     (`od -A x -t x1z -j 0x1c -N 24` and `grep -c -a`, this session). The text at 0x1E sits where PKLite
     keeps its copyright message, but the 0x1C bytes are not a known PKLite version (wild-claude's review,
     03:30Z). The packer is unknown and unproven until unpacked. The home-grown emulator did produce the
     unpacked images and then stalled on the relocation list (unverified: wild-claude, 03:30Z). The home-grown unpacker
     `~/lab/pat-qwen4/tools/unpack.py` is 753 lines now (`wc -l`, this session). The brief counted 692,
     so it was still growing.
3. **"Improves over time" has nowhere to live in the current design.** An update rewrites every file
   in a sibling directory that the installer recorded writing: "a path this installer recorded writing is
   ours to refresh" (`install:950-965`). So learned rows added to a shipped file such as `fingerprints.md`
   are lost on the next `update`. A new file dropped into the sibling directory is not pruned, because
   only workforce's own directory is pruned against the manifest (`install:614-624`). But that file
   would have no owner: it is not in the manifest and it is not in the record. The one sanctioned way to grow a stock
   catalog is a workforce-authored `additions.md` with a version anchor (`manifest.txt:248-251`;
   `workforce/skills/text-eval/references/additions.md:1-20`), and that grows at release time, not on
   the user's machine.

## Approach

Ship `decompile` as one more plain sibling, installed the way app-demo and build-as-you-go are
(`manifest.txt:24-28` flag meanings; `:511-531` the app-demo block). Its knowledge sits in three layers.
Each layer has one owner, so an update never erases what a project learned.

| layer | where | owner | grows when |
|---|---|---|---|
| **stock fingerprints** | `workforce/skills/decompile/references/fingerprints.md`, anchor `decompile-fingerprints-version` | workforce, shipped, overwritten on update | at release, from lessons offered by real projects |
| **machine ledger** | outside every skill directory (location is Open question 1) | this machine, never touched by the installer | at the close of every project, by the skill's close-out step |
| **project record** | inside the target project: map module, `index/*.tsv`, `names.tsv`, `anchors`, `LESSONS.md` | the project | while the project runs |

The skill reads the stock fingerprints and the machine ledger together before planning, and the project
record goes on being the project's own. That is the loop the brief asks for: *"the stock references gain
new compiler and packer entries, and each project's anchors file stays its own"*
(`plan/decompile-findings-2026-12-20.md:63-67`).

**The fingerprints are something a script uses, not only something the model reads.** A shipped
`exec-sibling` script, `wf-decompile-id`, parses the container header (MZ first, with NE/PE/ELF noted as
not handled yet). It matches entry-point bytes, header strings and overlay or thunk shapes against both
ledgers and prints which packers, compilers and overlay managers it found, with the evidence for each.
This prevents Patrician anti-pattern 3, a packer named in the plan before anyone looked at the header
(`plan/decompile-findings-2026-12-20.md:43-44`). It also gives the ledger a format a script can parse,
so a row that cannot match anything fails to load and cannot just sit there.

**Alternatives considered.**
- *One project ledger only, with no machine layer.* Rejected. A lesson learned in one project would never
  reach the next project on the same machine until a release harvested it. That is the "improves over
  time" the request asks for.
- *Putting the learned rows in the skill's own directory.* Rejected. In a shipped file they are
  overwritten (`install:950-965`). In a new file they belong to nobody (`install:614-624`).
- *Shipping Wilderness's `build_index.py` as is.* Rejected as written. It hardcodes PLINK86 thunks, the
  root and R2 ranges, and `DS_END` (`study/tools/build_index.py:30-33, 36-41`). A stock starter has to take
  those from the map module. Section C plans the generalised version.
- *Writing the method as an employee handbook in place of a skill.* Rejected. Every other stock
  capability ships as a sibling so that `update` alone delivers it (`manifest.txt:386-388`).

## How to run

> How to run: one section per session, starting at the first section with an open box. Put that
> section's open steps on this session's Work list, the asks checklist's `items`. Work them in
> order and tick each with evidence when it is done. When the section's last box is ticked, tell
> the user to start a fresh session (`/clear` or a new one) and continue from this file.

The work goes to engineering-coder, which makes structural changes to this repo, and to content-writer
for the prose in DOCTRINE.md (`.claude/agents/`). wild-claude has offered to review the draft against
Wilderness and answer Patrician questions (agent-say, 2026-12-21 02:45Z and 02:47Z).

## Steps

### Section A: the skill text and the stock references

- [x] A1. Write `workforce/skills/decompile/SKILL.md`. Its frontmatter `description` is the trigger
  (decompile, disassemble, reverse engineer, reconstruct the source of a binary, port an old game or
  program from its executable). The body covers the phases in order: identify (run `wf-decompile-id`
  and read both ledgers; this phase is new and answers anti-pattern 3, `plan/decompile-findings-2026-12-20.md:43-44`), map the container, build the index, classify and skip the runtime library,
  split the work into packages, read, then port. Each phase has an exit check: "no decode problems and
  every unreached byte explained" for the index, a coverage table for each package. Add an Interface
  table in the blueprint style (`workforce/skills/blueprint/SKILL.md`, § Interface). (evidence: `workforce/skills/decompile/SKILL.md` written 2026-12-21: trigger description, Interface table (Invoke/Returns/Fails), three-layer table, seven phases each ending on an *Exit check*, model tiers; `wf-text-scan` reports no MUST FIX row)
- [x] A2. Write `references/method.md`. It holds the eight method points, generalised from
  `plan/decompile-findings-2026-12-20.md:20-35`: container map module, recursive-descent index with its
  seed order, library skip, parallel work packages each with a coverage table, summarising long asm
  loops, PROVED/INFERRED names in `names.tsv`, anchors as regression, port after the reference. Each
  point uses the Wilderness numbers as its worked example, not as a path a reader opens, because other
  machines do not have `/home/francis/DOS`. (evidence: `references/method.md`: the eight points, each with a *Wilderness.* worked example (553 functions, 99.66 % of 128,774 bytes, 204 library, four packages 331/18/0); no machine paths (`grep -rn /home/` on the skill dir finds none in these files))
- [x] A3. Write `references/traps.md`. It covers the eight anti-patterns (`plan/decompile-findings-2026-12-20.md:37-54`),
  each written as a rule with the test that shows it is happening. Add a ninth, from wild-claude's
  review: facts carried in from an earlier run's plan are re-measured before use. Patrician's wrong
  PKLITE fact had no header evidence behind it (`patrician-port.md:452` against the header bytes above); where it came from is unknown. Add a DOSBox-X
  line: use a real emulator with a debugger, never a home-grown CPU emulator. Leave out a step-by-step
  recipe (Open question 4). Example: "never decode opcodes by
  hand; if your reasoning holds a hex byte you are about to interpret, run the disassembler". Add the
  model-tier guidance: a strong model for the container, unpacking, the index and engine entry points;
  a small one for mechanical extraction. (evidence: `references/traps.md`: the eight anti-patterns plus trap 4 (re-measure carried-in facts), each as Rule / Test / Where from; hand-decoding example in trap 1; model tiers in trap 8; DOSBox-X warning section with no recipe)
- [x] A4. Write `references/fingerprints.md`. Header: `<!-- decompile-fingerprints-version: 1 -->` and
  `<!-- origin: workforce | modifiable: true -->`, as text-eval's additions do
  (`workforce/skills/text-eval/references/additions.md:1-2`). One table with the columns
  `kind | name | where | pattern | evidence | first seen`. `kind` decides what the script does with a row:
  `packer`, `compiler`, `runtime` and `overlay` rows are matched and can name something.
  `prologue-generic` rows are used to seed the indexer and never name a compiler. `convention` rows are
  prose for the reader and are never matched. Seed rows come only from facts on disk:
  - `compiler` Lattice C: the stack probe after the prologue, `72 06 3B 26 17 00 77 03 E9 ..`
    (jb +6; cmp sp,[0017]; ja +3; jmp _stkovf), found in 170 Wilderness functions
    (`study/coverage.md:15`; `_stkovf` at `study/tools/names.tsv:4`).
  - `prologue-generic`: `55 83 EC nn` / `55 81 EC nnnn` / `55 8B EC` (`study/tools/build_index.py:7-8`).
    MSC, Turbo C and others emit these too, so they cannot identify Lattice (wild-claude's review).
  - `overlay` PLINK86: the 12-byte thunk `9A off off seg seg | ov ov | EA off off seg seg`, with `seg`
    as a wildcard (`study/tools/build_index.py:36-41`; the `assert seg == 0x400` there is specific to
    Wilderness).
  - `runtime` Turbo Pascal: the string `!#$456789:;<=>?uRuntime error `, present in
    `~/lab/pat-qwen4/packages/*/F0/PATR.EXE`, `PATRIZ.EXE` and `SETUP.EXE`, all of which also carry
    `Portions Copyright (c) 1983,90 Borland` (`grep -c -a`, this session; wild-claude confirmed it for the
    installed copy too, 03:02Z).
  - `convention` Lattice FP: AX:BX:CX:DX accumulator, second operand by pointer, `ret 2`
    (`study/README.md:67-72`).
  LZEXE (`LZ09`/`LZ91` at 0x1C) and PKLITE (`PKLITE Copr.`) go in only after they are checked against a
  real sample or a cited published source. Until then they are rows marked `unverified`, which the script
  skips. (evidence: `references/fingerprints.md` with both header anchors and the six-column table. Rows: Lattice C probe and version string, PLINK86 thunk pair and loader message, Turbo Pascal runtime string and Borland copyright, three `prologue-generic`, Lattice FP `convention`; LZEXE 0.90/0.91, PKLITE and the Patrician entry stub as `unverified` (no web source could be fetched). The PLINK86 row became a two-thunk pattern after the single shape matched 32 times by chance in Patrician's Turbo Pascal PATR.EXE; the pair matches 0 there and 62 in WILD.EXE)
- [x] A5. Write `references/project-layout.md`. It describes the project record: the map module that
  every tool imports, `index/` with the TSV column contracts (`study/README.md:39-51` as the model),
  `names.tsv` with an evidence column, an anchors checker, and `LESSONS.md` in a fixed row shape so the
  close-out step can lift rows into the machine ledger. (evidence: `references/project-layout.md`: folder tree, map-module section pointing at `index_starter.py`'s docstring, the eight index TSVs with the Wilderness column contracts, `names.tsv`, anchors checker, coverage table shape, and `LESSONS.md` as a fixed `kind \| name \| where \| pattern \| evidence \| level` table)
- [x] A6. Write the close-out step in SKILL.md. When a project ends, the session copies each
  `LESSONS.md` row that generalises (a new packer, compiler, overlay manager or library signature, or a
  trap) into the machine ledger, adding the project name and date. It then prints those rows as an
  offer the user can pass to the workforce maintainers for stock harvest, and nothing is sent anywhere
  without the user (Open question 2). (evidence: SKILL.md § Close-out: lift PROVED rows of the seven kinds, append to `${XDG_DATA_HOME:-$HOME/.local/share}/claude-workforce/decompile/ledger.md` with `first seen` = project and date, re-run `wf-decompile-id` to prove the rows load, print them as an offer with nothing sent)

### Section B: the identify script and its fixtures

- [x] B1. Write `workforce/skills/decompile/bin/wf-decompile-id`, Python stdlib only, run as
  `python3 -I`. Input: a path to an executable. It parses the MZ header (size, relocation count, CS:IP,
  SS:SP, overlay bytes past the image), reads `references/fingerprints.md` beside it and the machine
  ledger, and prints one line per match with its evidence (byte offset and bytes seen). Before it
  matches any compiler, it checks for a packed image: a small relocation table, an entry in a stub, and
  data past the stub that looks compressed. When it finds one and no `packer` row names it, it prints
  `packed, packer unknown`, exits 4 and stops, rather than matching compiler rows against compressed
  bytes. Exit 0 when something matched, 3 when it parsed but nothing matched, 2 on a file it cannot
  parse. A ledger row
  whose pattern does not parse is reported by line number and does not stop the run. (evidence: `workforce/skills/decompile/bin/wf-decompile-id`, stdlib, `python3 -I`, writes nothing. On real files: WILD.EXE exit 0 (Lattice C probe 170 hits, `Lattice C 2.1` at 0x25032, PLINK86 thunk pairs 62, loader message at 0x881F); PATR.EXE exit 0 (Turbo Pascal runtime at 0x3B991, Borland copyright at 0x3B9B9); PLAYER.EXE and SCHLACHT.EXE exit 4 `packed, packer unknown` (1 relocation, body 7.73 bits/byte, banner shown at 0x1C))
- [x] B2. Fixtures under `fixtures/scripts/decompile-id-*` with rows in
  `fixtures/scripts/expectations.json`, in the shape `bayg-check-clean` uses (`script`, `args`,
  `exit`, `want`, `not`). Each fixture is a synthetic MZ file a few hundred bytes long, built by a
  generator script that is checked in, never a copyrighted EXE. Cases: Lattice prologue plus PLINK86
  thunk (matches both), a bare MZ (exit 3), a truncated header (exit 2), a malformed ledger row
  (reported and skipped), and a synthetic packed image shaped like PLAYER.EXE (`0F 0D` and a banner
  at 0x1C), which must print `packed, packer unknown` and exit 4. A planted-defect copy, with the thunk opcode changed, must lose the PLINK86
  match. (evidence: 8 rows in `fixtures/scripts/expectations.json` (text insertion, 95 added lines), fixtures built by `fixtures/scripts/decompile-id-make.py` (SHA-256 bodies, no commercial bytes): lattice-plink, thunk-opcode-changed (the planted defect kept as a row: PLINK86 lost), bare (exit 3), truncated-header and truncated-image (exit 2), ledger-bad-row (two bad rows reported by line, good row matched), packed-unknown (exit 4, hidden probe and thunks not named), unverified-row-skipped (LZ91 at 0x1C, still exit 4). `bin/script-conformance decompile-id`: 8 passed, 0 failed. A copy of the script with the packed check removed fails packed-unknown and unverified-row-skipped (6 passed, 2 failed))
- [x] B3. Run `bin/script-conformance` and `bin/idempotence` (the script writes nothing, so idempotence
  should show no writes), and quote both results in the commit (`DEVELOPMENT.md:27-30`). (evidence: `bin/script-conformance` (full run, 2026-12-21): 1134 passed, 0 failed, 1134 of 1134 cases run, exit 0. `bin/idempotence`: 15 idempotent, 0 not, 15 of 15 writers checked, exit 0; `wf-decompile-id` writes nothing, so it is not one of the 15 writers. No commit was made; quoting these in the commit is left to the operator)

### Section C: the index starter

- [x] C1. Write `workforce/skills/decompile/scripts/index_starter.py`, generalised from
  `study/tools/build_index.py`. wild-claude agreed (02:54Z) and says Francis owns the code. The parts
  to abstract are `wildmap.load()` and the unit and thunk tables. The descent itself is generic. The PLINK86 and
  Lattice-specific constants move behind a map-module interface (`units()`, `resolve(caller, target)`,
  `thunks()`, `ds_range()`). The seed order and the TSV outputs stay as they are
  (`study/tools/build_index.py:5-16`). It needs capstone and says how to get it in a project-local
  venv (`study/README.md:16-26`). (evidence: engineering-coder, i1. Map interface in the
  module docstring: required `load()`, `units()`, `seeds()`, `thunks()`, `resolve()`, `ds_range()`;
  optional `NO_GAP`, `PROLOGUES`, `is_lib()`, `FP_HELPER_SIG`, `FP_PTR_SIGS`, `message_funcs()`,
  `write_messages()`. `seeds()` replaces the hardcoded entry and manual O16 seed; seed order kept
  (seeds, then thunks). Minimal example map in the docstring, run verbatim on a synthetic MZ image:
  `functions 3 xrefs 2 edges 1 strings 1 fp helpers 0 problems 0`. No capstone: exit 2 with the venv
  command.)
- [x] C2. Write `scripts/check_anchors_template.py` from `study/tools/check_anchors.py:1-34`, with the
  Wilderness asserts replaced by commented examples. (evidence: as shipped it prints `FAIL no anchors
  defined yet` and exits 1, so a fresh copy never passes by checking nothing; with the examples
  uncommented, 11 PASS and exit 0 on the C3 index.)
- [x] C3. Prove the starter on a throwaway copy: with a Wilderness-shaped map module it must reproduce
  `functions.tsv`'s 553 rows and an empty `problems.tsv` (`study/README.md:43,51`). Run in a scratch
  directory, never in `/home/francis/DOS/wild`. (evidence: scratch adapter over `wildmap.py`, run
  `python3 -I index_starter.py --map wild_map.py new` with capstone 5.0.7 printed `functions 553 xrefs
  7153 edges 4414 strings 932 fp helpers 14 problems 0`; `cmp` against all nine `study/index/*.tsv`
  reports zero differences (calls 4414, coverage 67, functions 553, globals 930, messages 293, problems 0,
  strings 932, switches 60, xrefs 7153 data rows). Planted defects caught: the first thunk not seeded
  gives functions.tsv 2 lines different; the resolve rule limited to the caller's own overlay gives 30
  problem rows and calls 60, functions 62 lines different. The adapter stays in scratch.)

### Section D: ship it

- [x] D1. Add a `manifest.txt` block after app-demo's (`manifest.txt:511-531`): the request quoted, the
  three layers, `sibling` rows for SKILL.md and each reference, `exec-sibling` for `bin/wf-decompile-id`
  and `scripts/*.py`, and the same "not an evaluator and not a catalog" line, because its anchor is
  internal. (evidence: block at `manifest.txt:533-562`, 5 `sibling` and 3 `exec-sibling` rows; `find
  workforce/skills/decompile -type f` against the manifest rows: MATCH, 8 of 8. Skill files and
  `fixtures/scripts/decompile-id-*` staged. A throwaway install from the tree (`WORKFORCE_REPO_URL=file://`,
  scratch HOME and `--config-dir`) delivered all 8 files byte-identical, the 3 executables `-rwxr-xr-x`,
  beside 14 other sibling skills; a copy with the `bin/wf-decompile-id` row removed installed without it.
  `bin/script-conformance`: 1134 passed, 0 failed, 1134 of 1134 cases run, the 8 `decompile-id-*` rows
  among them.)
- [x] D2. Add `decompile` to the heading list in `workforce/references/procedures/update.md:227`,
  change "fourteen" to "fifteen" (`:229`), and add a "rides them too" paragraph after app-demo's (`:285-288`).
  (evidence: `update.md:227` heading ends `app-demo` and `decompile`, `:229` says fifteen, the only skill
  count in the file; paragraph at `:291-297`. A hand-made machine ledger under a scratch
  `XDG_DATA_HOME` kept its sha256 `cd317d66...` and mtime across a second install, which rewrote the
  shipped `fingerprints.md`; the installed `wf-decompile-id` still read the ledger row afterwards.)
- [x] D3. Have content-writer add the fifteenth skill to `DOCTRINE.md:155-159` ("fourteen" there too). (evidence: DOCTRINE.md:156 "fourteen" changed to "fifteen"; line 159 now carries the decompile sentence after app-demo's, two sentences in the same register as the other fourteen entries. All six claims traced to `workforce/skills/decompile/SKILL.md`. `wf-text-scan`: 0 em-/en-dashes, 0 invisible Unicode, 1 colon candidate (introductory, same pattern as entries 6-14, not rhetorical). Judgment pass: no AI-vocabulary, no clustering, no MUST FIX. Check `test "$(grep -cE '—|–' DOCTRINE.md)" -eq 0` exit 0)
- [ ] D4. Ask wild-claude to review the skill against Wilderness and Patrician, and fix what the review
  finds.
- [ ] D5. Release through `/workforce dev wrap`. It bumps `workforce/references/version.md` and the
  `SKILL.md` mirror (`workforce/references/version.md:13-14, 19-20`). The change record under
  `workforce/changes/` follows, as it did for 1.111.0 (commit `a9bbec20`). This
  happens only after Francis approves (Human gate). Approved 2026-12-21 in this session's chooser: release after the D4 review findings are fixed.

## Files touched

Created: `workforce/skills/decompile/SKILL.md`, `.../references/method.md`, `.../references/traps.md`,
`.../references/fingerprints.md`, `.../references/project-layout.md`, `.../bin/wf-decompile-id`,
`.../scripts/index_starter.py`, `.../scripts/check_anchors_template.py`, `fixtures/scripts/decompile-id-*`
and their generator.
Edited: `manifest.txt`, `fixtures/scripts/expectations.json`, `workforce/references/procedures/update.md`,
`DOCTRINE.md`, and at release `workforce/references/version.md`, `workforce/SKILL.md`, `workforce/changes/`.
Outside the repo, at run time only: the machine ledger file (Open question 1).

## Verification

- `bin/script-conformance` passes, with the new `decompile-id-*` cases among the rows it runs.
- A throwaway install (`bin/dev-sandbox`, or `install` into a temporary `CLAUDE_CONFIG_DIR`) lists
  `skills/decompile/SKILL.md` beside the other fourteen, and `wf-decompile-id` is executable.
- A second `update` into that sandbox leaves a hand-added machine-ledger row in place. This is the test
  that the learned layer survives an update.
- `wf-decompile-id` on a synthetic Lattice and PLINK86 fixture names both, and on the planted-defect
  copy it does not name PLINK86.
- Section C: the starter reproduces Wilderness's 553 functions and 0 problems in a scratch copy.
- wild-claude's review comes back with no open findings.

## Human gates

- Before D5: Francis approves the release.
- ~~Before C1: wild-claude agrees to the generalised `build_index.py` shipping.~~ Settled 2026-12-21:
  wild-claude agreed (02:54Z).

## Open questions

Decided by Francis 2026-12-21 in this session's chooser: all four as recommended. 1 (a) one ledger per
machine; 2 (a) Francis forwards lessons; 3 ship the indexer; 4 a warning in traps.md, no recipe. Francis
also approved the build (Sections A-D up to the release gate). wild-claude agreed with all four (02:54Z).

1. **Where does the machine ledger live?** The options:
   (a) `${XDG_DATA_HOME:-$HOME/.local/share}/claude-workforce/decompile/ledger.md`, one file for every
   Claude account on the machine;
   (b) `<config-root>/workforce-data/decompile/ledger.md`, one file per account;
   (c) no machine layer, so only the project record exists and harvest happens at release.
   **Recommend (a).** Every account on the machine learns from every project, and no installer root
   prunes it (the installer deletes only inside the root it installs, `install:480-486`). The
   per-account split that `reconcile-memory` exists to undo (`manifest.txt` § reconcile-memory) would
   come back under (b).
2. **How does a lesson reach the stock file?** The options:
   (a) the close-out prints the rows and the user forwards them, by hand or by agent-say to cw-dev;
   (b) the close-out writes them to a drop folder that `/workforce dev audit` reads;
   (c) automatic submission upstream. **Recommend (a).** It sends nothing without the user, and the
   rows are small. Rule out (c): it would publish details of the user's project.
3. **Should the generalised indexer ship (Section C), or only the method that describes it?**
   **Recommend shipping it**, because "build the index before reading any code" is the step that made
   Wilderness reach 99.66 % of its code bytes with 0 decode problems (`study/DECOMPILE.md:9-12`;
   `study/README.md:51`). The speed claim rests on the unverified "about 30 hours". A starter makes indexing the easy path. If wild-claude or Francis would rather keep
   the Wilderness tools out of the distribution, drop Section C and keep the recipe in `method.md`.
4. **Should the skill include a DOSBox-X debugger recipe for unpacking?** The brief names DOSBox-X and
   its debugger port as an approved tool (`plan/decompile-findings-2026-12-20.md:52-54, 58-60`, unverified that
   the port behaves as described). **Recommend a short section in `traps.md`** ("use a real emulator
   with a debugger, never a home-grown CPU emulator"). Leave out a step-by-step recipe until one has been
   run and recorded.

## Risks

- **Copyright.** Fixtures and examples must never include bytes from a commercial EXE. B2 builds
  synthetic files, and A2 quotes numbers and byte patterns, not dumps.
- **Matching a packed image.** Compiler rows matched against compressed bytes can produce a confident,
  wrong answer. The identify step stops at `packed, packer unknown` (B1) and does not fall through.
- **Overfitting to one compiler.** The seed fingerprints are all Lattice C and PLINK86 on DOS. The
  skill must say plainly that NE, PE, ELF and other compilers start with an empty stock set and fill it
  through the ledger. Otherwise the identify step reports "nothing matched" as if that answered the
  question.
- **A wrong ledger row teaches every later project something false.** Every row needs an evidence column
  and a `first seen` project. The script skips rows marked `unverified`. The close-out copies only rows
  marked PROVED in the project's own `LESSONS.md`.
- **Reversibility.** Everything before D5 is uncommitted or on a branch and easy to undo. Once released,
  the skill reaches every machine on the next `update`. Withdrawing it means another release that drops
  its manifest rows.

## Unverified

| claim | source | what would verify it |
|---|---|---|
| Francis's request wording (every step rests on it; "Blueprint first" approved only this plan) | wild-claude agent-say 02:47Z | Francis confirming, or the original message |
| Wilderness took about 30 hours | Francis's own estimate, relayed by wild-claude | Francis confirming |
| Patrician's packer stub looks like LZEXE | a model's reading of the decoder tables, via the brief | unpacking it, or a cited LZEXE signature that matches. The header half ("Animator PRO" at 0x1C) is now measured, see Problem 2 |
| DOSBox-X's `mcp_server` debugger port and int21 logging | option text in the binary's strings, via wild-claude | running `dosbox-x` with that option and recording the result in `measurements/` |
