# Deferred queue — fixture in odyssey-alive's shape, run audit-20261129T180554Z (2026-11-29)

## Added by order `org-20261003T160030Z-finadv-records`, 2026-10-03 — outside audit Step 6b

Every row below is the **another-repository carve-out**: its resolution lies in
`odysseyalive/claude-workforce` (the workforce distribution), not in this project.

| # | Gap | Resolution repo | Evidence |
|---|---|---|---|
| PL-U1 | `wf-stamp.classify()` cannot distinguish a never-stamped handbook from one whose stamp line was deleted | another repository: `odysseyalive/claude-workforce` | `doctrine-pl/OUTPUT.md:31-38`; `wf-stamp:244-259` |

---

## Step 6b discharge — audit `audit-20261009T151002Z`, re-measured against installed 1.76.0, 2026-10-09

| # | Gap | Resolution repo | Evidence |
|---|---|---|---|
| 28 | `wf-conform`'s length floor counts the ORG-RECORD comment, so every restamp voids the floor | another repository: `odysseyalive/claude-workforce` — `bin/wf-conform` floor comparison | `work/audit-20261009T151002Z/FLOORS.md` |

---

## Step 6b discharge — audit `audit-20261129T180554Z`, re-measured against installed 1.96.3, 2026-11-29

- Every other open row: no command in this run exercised it; carried with its prior citation.

| # | Gap | Resolution repo | Evidence |
|---|---|---|---|
| 6 | `wf-conform` reads the deliverable path `business-namer/shortlist.json` as a `/shortlist` slash command | `odysseyalive/claude-workforce` — `bin/wf-conform` slash-command detector | `work/audit/conform-before.txt` |

## Still OPEN — audit `audit-20261129T180554Z`

| # | Gap | Resolution repo | Measured on 1.96.3 — evidence |
|---|---|---|---|
| 25 | `INV-CATREAD` flags `content-evaluator` while `wf-catalog --kind text` resolves to the install's corpus | `odysseyalive/claude-workforce` — `bin/wf-conform` CATREAD | `work/audit/conform-before.txt` |
