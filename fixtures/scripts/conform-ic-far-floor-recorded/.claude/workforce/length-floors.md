# Measured handbook length floors

Written by `wf-stamp --floor <handbook> --evidence <path> --execute`, which measures the
handbook itself. Read by `wf-conform`: while a handbook is at or under its row, the length
row reports the floor instead of ordering the split. A handbook that grows past either
number, or whose evidence file is gone, is ordered again.

| handbook | lines | bytes | evidence | measured | basis |
|---|---|---|---|---|---|
| `platform-security-evaluator.md` | 304 | 9396 | `.claude/workforce/work/audit-20261221T000000Z/FLOORS.md` | 2026-12-21 | authored |
