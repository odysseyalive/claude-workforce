# audit — Step 6a: the canary re-attempt

Part of `/workforce audit`. The step order, who runs each step, and how a unit is handed to a Lead are in `procedures/audit.md`; the other step files sit beside this one in `procedures/audit/`.

## Contract
- **Runs it:** the main session. The restamp is its own write.
- **Reads:** Step 4b's result.
- **Writes:** `.claude/workforce/platform-local.md` on `PASS`, and each handbook's `Tier ceiling:`
  line. Under `--review`, nothing.
- **Waits for:** `handbooks`, and every outstanding unit that writes a file this step writes, until it hands back (`procedures/audit.md` § Who runs what). It runs before `org index`.
- **Runs beside it:** Step 1's early dispatches still out.
- **Asks the user:** nothing.
- **Owes the release gate:** nothing. The restamp is a record line, not an amendment
  (`staging.md` § Phase B).

---

## Step 6a — Canary re-attempt (the step that keeps DEGRADED from leaving the run)

**Runs only when Step 4b returned `UNAVAILABLE`.** On `PASS`, `PASS (on record)`, or `FAIL`, the
question is already settled and this step is a no-op that prints why.

Run Step 4b's command again (`step-4b-canary.md`). Nothing is rewritten: this is the *identical* measurement, taken later,
because the causes that clear with time — a rate limit, a slow network, a busy host — are the ones the
authoring wave has given room to clear.

| Result | What this step does |
|---|---|
| `PASS` | **the `--execute` form has recorded `platform-local.md` already; restamp every handbook's `Tier ceiling:` line in place, and queue NOTHING.** The run is no longer degraded |
| `UNAVAILABLE` again | stay DEGRADED, keep the marks, and queue the rows at Step 6b, which writes `deferred.md` — **now with every attempt recorded, not one** |
| `FAIL` | the ceiling is measurably broken. Report it against every registered handbook and queue the remediation at Step 6b |

**The restamp is this run's own write, executed here rather than asked for.** It rewrites one
`Tier ceiling:` record line in place and changes no instruction in the handbook, so it is not an
amendment. It owes no second key, no re-probe and no doctrine audit, and the main session performs
it. The closing report counts the handbooks it touched. **A run that can clear its own marks and instead asks the user to clear them has
deferred a run** (`conversion-taxonomy.md` § What succession does not do).

**Print every attempt, always** — a single-attempt line and a multi-attempt line must never read the same:

```
INV-CANARY   Step 4b: attempt 1 UNAVAILABLE (timed out after 180s) · attempt 2 UNAVAILABLE (timed out after 180s)
             Step 6a: attempt 1 PASS · platform-local.md written · 13 handbooks restamped
```

**Under `--review`: attempt the measurement without `--execute`, print the outcome, write nothing** — no
`platform-local.md`, no restamp. The measurement is read-only; only its consequences write.

*Added 2026-08-04. Step 4b ran the canary at the one moment it could not succeed, and Step 7 queued
three rows — `verify`, the fixture sweep, and `amend` — asking the user to finish in another session
what a second attempt would have closed here. The record of that decision is directly overhead at Step 7:
"Found 2026-08-03 by being asked whether one audit run does all of this in one session." **It was asked,
and the answer was to queue the rows more carefully rather than to attempt the measurement again.**
Rows 1, 2, and 3 of `odyssey-alive`'s `deferred.md` are all this one gap.*
