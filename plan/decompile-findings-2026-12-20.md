# Findings for a stock "decompile" skill (from wild-claude, 2026-12-20)

Francis wants a decompilation skill that improves over time, added as a new stock option in claude-workforce.
These are the findings from two DOS decompiles on this machine. One worked fast and one is crawling.

## Evidence

- **Fast: Wilderness (Titan 1986), WILD.EXE**, 209 KB, Lattice C 2.1, PLINK86 overlays. Done by Claude in about 30 hours.
  The result is in `/home/francis/DOS/wild/wildsim/study/`: `README.md` (method plus tool table), `DECOMPILE.md`
  (overview and per-package coverage), `coverage.md`, `tools/` (`build_index.py`, `wdis.py`, `wildmap.py`,
  `check_anchors.py`, `names.tsv`), `index/*.tsv`, `pseudocode/WP1-4.md`.
  Result: 553 functions found automatically, 99.66% of 128,774 code bytes reached, 349 game functions annotated
  (331 in full, 18 summarised, 0 unread).
- **Slow: The Patrician (DOS), `~/lab/pat-qwen4`**, opencode with a local `qwen4-35b-a3b`, following the blueprint
  `patrician-port.md` (22 stages). Started 2026-12-19. After about 26 hours, stages 0-2 were done and it had been on
  step 3.1 (unpacking two packed EXEs) for 2+ hours.

## What made Wilderness fast (the method to put in the skill)

1. **Map the container first.** Parse the EXE layout (MZ header, overlays and thunks, segments) into one module that
   every other tool imports for address conversion (`wildmap.py`: file <-> unit:offset <-> DS).
2. **Build the index before reading any code.** Write one recursive-descent disassembler and indexer built on
   capstone. Seeds: entry, thunk targets, call targets iterated to a fixpoint, tail jumps, then a prologue scan,
   then a gap pass. In one pass it writes TSVs for functions, call edges, data xrefs, strings, globals, switch
   tables, coverage and problems. Target: no decode problems, and every unreached byte explained.
3. **Classify, then skip the runtime library.** Fingerprint the compiler prologues and mark the library functions;
   name them, but don't annotate them.
4. **Split the game code into work packages** by subsystem or overlay, and run them in parallel. Each package
   writes pseudocode with a coverage table: full / summarised / not done.
5. **Summarise long asm drawing and scan loops** rather than tracing them. Record their constants in the index.
6. **Evidence levels on every name:** PROVED (read from code) vs INFERRED (nearby strings). A later PROVED reading
   beats an earlier INFERRED one. Keep a `names.tsv` with an evidence column and one reconciled global-name table.
7. **Anchors as regression.** `check_anchors.py` asserts hand-verified facts against the regenerated index, so tool
   changes can't silently break earlier findings.
8. **Do the port and test harness after the reference,** not per procedure during it.

## What made Patrician slow (anti-patterns the skill should warn against)

1. **Hand-decoding bytes in the model's reasoning.** Pages of "Hmm… wait… 0xF9E2??" over a 15-byte loop. Rule:
   never decode opcodes by hand; run the disassembler and read what comes back.
2. **Writing a home-grown CPU emulator** (692-line `unpack.py`) to run an unpacker stub, instead of using a known
   unpacker or a real emulator with a debugger (DOSBox-X has one, plus a debugger MCP port).
3. **A wrong fact in the plan.** The plan said PKLITE; the header says "Animator PRO" and the stub looks like
   LZEXE. Rule: identify packer and compiler by signature before planning around them.
4. **Too much ceremony per procedure during the reference phase:** Pascal source, hand-traced case files, a TS
   twin, a second read in a fresh session, bit-exact Real48 in BigInt, viewing all 1,240 decoded assets.
5. **No index tool first.** It went straight to a per-segment inventory driven by objdump.
6. **One thread at a time.** No parallel work packages.
7. **Weak model on the hard steps.** A 3B-active MoE was used for unpacking and reverse engineering. Suggest model
   tiers: strong model for container, unpacking, index and engine entry points; small model for mechanical
   extraction and writing up formats.
8. **Tool bans.** The plan forbade installs and running the game. Francis has since approved capstone in a
   project-local venv and DOSBox-X as a tool for unpacking and checking facts (the reference is still built by
   reading code).

## Tooling on this machine (checked 2026-12-20)

Present: objdump (binutils), gdb, strings, file, od, hexdump, python3 (Pillow), node, wine, dosbox-x 2026.12.01
(AUR build, with a debugger, a `mcp_server` debugger port and int21/fileio logging).
Missing: capstone (now added to omarchy-latest as extra/python-capstone), Ghidra/Java, radare2/rizin, ndisasm,
unlzexe/upx, unicorn.

## "Improves over time"

The skill should keep a per-target ledger of lessons: packer/compiler fingerprints seen, prologue signatures,
library function signatures, traps. After each project, add what was learned: the stock references gain new
compiler and packer entries, and each project's anchors file stays its own.
