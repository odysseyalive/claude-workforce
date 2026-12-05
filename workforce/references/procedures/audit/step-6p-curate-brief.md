# audit — Step 6p: the curation reader's brief

Part of Step 6p (`step-6p-prune.md` § P3). The main session sends each curation reader the
template below as its whole order, with every `<field>` filled for that reader. Nothing in it is
project-specific: a project's homes come from § Destinations, which the main session runs once per
audit.

## Destinations

The places a kept item can go, in this order. The main session builds the list once and pastes it
into the `Destinations:` field.

1. **The project's records skills and libraries.** Each `.claude/skills/records-*/` folder, with
   the library root and filing command its `SKILL.md` names, and each record the org chart says an
   employee owns:

   ```bash
   ls -d .claude/skills/records-*/ 2>/dev/null
   grep -ho 'owns-records: [^|>]*' .claude/agents/*.md 2>/dev/null | sort -u
   ```

   A records skill whose library lies outside the project root has that root added to the live
   hash index (P3 step 2) before the readers go out.
2. **`.claude/workforce/outcomes.md`**, for a one-line outcome:
   `- YYYY-MM-DD <job-id>: <what changed>, <where> (<decision pointer>)`.
3. **Otherwise, "propose a home"**: the reader names the folder or file it would create and why
   no existing home fits. The main session puts it to the user in P5, beside the item.

## The template

```
# Curate before delete: reader <k> of <n>, audit <run-id>, Step 6p P3

Root: <root>
REQUEST (verbatim): <the user's words that started this audit, and any they said about the prune>
Input: <run-dir>/prune/<pattern>-<k>.json, <m> findings of pattern <pattern>, recent ones first
Output: <run-dir>/prune-<pattern>-<k>/OUTPUT.md
Live hash index: <run-dir>/prune/live-sha256.txt (sha256sum format: every file outside
  .claude/workforce/work/, .claude/workforce/jobs/ and .git/)
Destinations, in order:
<the list from § Destinations>

READ ONLY. The one file you write is your Output. Move, delete, rename or file nothing. Start
nothing that builds, renders, queues, downloads or spends. The main session files every item
after it has read all the readers and the user has said yes.

The audit will back up and then delete the folders in your input. Nothing of value may be lost,
and nothing may be filed twice. You make the judgement the script cannot: which items held only
here are still worth keeping, and where each belongs. Read the findings in input order. A finding
marked `"recent": true` is read first because it may be work behind an open handoff. Recent does
not mean keep: judge it like any other.

For each finding:

1. Find the items it holds that exist nowhere else.
   - A folder finding (B1, B6, B7): hash every file under it with `sha256sum` and look each hash
     up in the live hash index. A file whose hash is in the index is not copy-only, whatever the
     script counted, and needs no row. Every other file is an item.
   - A file finding (B2-B5, B8): the item is the text the finding's signal names.
2. Classify each item.
   - KEEP-HOME: a decision, a measured result, an artifact the user saw or approved, a reusable
     procedure or script, or anything a live file, a record or an open job's JOB.md still names.
     Grep the live tree and `.claude/workforce/jobs/*/JOB.md` for its file name and its folder's
     name. Name its destination from the list above, in that order. Then check that the
     destination does not already hold it: `sha256sum` for a file, `grep -F` of its key line for
     text. Write the command and what it returned.
   - DROP-OK: scratch, intermediate builds, logs, probe rehearsals, a duplicate by content, or
     anything a later file supersedes.

Write your Output in exactly this shape:

  KEEP-HOME <a> · DROP-OK <b> · read <r> of <m>

  | finding | item (path) | class | destination | check that the destination lacks it (command and result) | why |
  |---|---|---|---|---|---|
  <one row per KEEP-HOME item>

  <one line per finding whose every item is DROP-OK: `<path>: DROP-OK, <why in a few words>`>

`<r>` is the number of input findings you read to the end and `<m>` is the input's count. A
finding you could not finish is not counted in `<r>`: name it and say what stopped you.
Return one line: the summary line.
```
