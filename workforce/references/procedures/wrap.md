# wrap — roll a session's commits into one version, before the session ends

Dev-only. Asks, then writes. `/workforce dev wrap [--review]`

---

## Why this is a command and not a hook

**A session boundary is not mechanically detectable.** A commit hook fires on every
commit and can only ever say *you bumped without a change record*. It cannot know a
session is ending, which is the one moment this decision needs making — and by the time
a hook could object, the commits it should have gathered are already spread across a
dozen version numbers.

MEASURED 2026-09-10. One session produced **twelve version bumps** — 1.39.0 through
1.46.0 — each a real release with its own number, none with a change record, because
nothing knew the work was one body of work until it was over. An auditor reading
`workforce/changes/` would have found nothing from a day that added nine hook
registrations across five events and rebuilt evaluation twice.

**It is invocable by either side, and that is the point.** The operator runs it on
picking up finalizing language; the user runs it by name when the operator misses. A
hook is invocable by neither. This is directive two applied literally — a mechanism
where mechanism works, a judgement where judgement is needed, and *when has this
session ended* is a judgement.

## Why the commit hook is gone, and stays gone

`bin/pre-commit-version` exists and is **wired to nothing**, deliberately. As a git hook
it refuses any commit touching a shipped file unless `WORKFORCE-VERSION` advances — so
every commit becomes a release, and a working session becomes a column of version
numbers.

*"I would rather not spam version numbers for every commit that happens. It's a bad
model."* — the user, 2026-09-10, on being shown twelve of them from one session.

**That is the model this command replaces: one bump per SESSION, asked for rather than
forced.** The script stays on disk as a callable check for a release that genuinely is
one; nothing runs it automatically, and `core.hooksPath` is unset.

## When the operator should run it unasked

On finalizing language from the user. It will not catch every case and is not meant to:

- "that'll be the last thing", "we'll shut things down here", "this session has gone
  long enough"
- "commit everything and I'll push later", "I'll check it out tomorrow"
- "I need to restart this session"

**A miss is cheap and a false fire is cheaper** — the command ASKS before it writes, so
running it on a session that turns out to continue costs one question. Silence costs the
change record for everything since the last bump.

## Procedure

**Step 1 — census, before proposing anything.** Report, and derive every line rather
than recalling it:

```
commits since the last version bump   <n>, oldest first, with subjects
versions bumped during them           <list>          <- more than one is the defect
change records missing                <list>
working tree                          clean | <n> uncommitted
upstream rows this release closes     <list>          <- from the inbox, see below
```

**The last row comes from the upstream inbox, and it is the one line of this census that is
about somebody else's project.** Each entry under `<config-root>/workforce/upstream/` marked
`status=resolved` carries the version a maintainer named when they closed it; the ones naming
the version about to be cut are what this release answers:

```bash
WF="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/workforce"; [ -d "$WF" ] || WF="${CLAUDE_PROJECT_DIR}/.claude/skills/workforce"
"$WF/bin/wf-upstream" --list
```

**It is printed to the operator and it does NOT go into the change record.** `bin/gen-changes`
writes `workforce/changes/<version>.md`, which is committed, and **this repository is public**.
An inbox entry holds a downstream project's slug and its deferred row verbatim — another
project's finding, in its own words, about its own tree. Publishing that to name a fix is the
same trade `corpus/` refuses, and no release note is worth it. The commit messages already say
what changed; who asked for it stays local.

*And naming a row here still does not discharge it.* `references/deferred.md` holds that the row
closes when the downstream project re-runs its own reproduction and watches it pass. A release
that lists a row is making a claim for that project's next audit to test.

**Step 2 — ask, with the answer's consequence stated.** One question, two real options,
and the recommendation first:

- **Roll them into one bump** — the commits become one release with one change record.
  What an auditor reads is the body of work, not the order it happened to land in.
- **Leave the bumps as they are** — each keeps its own number, and `gen-changes` writes
  a record for each. Right when the releases are genuinely separate.

**Never decide this silently.** Which shape is correct depends on whether the work was
one thing, and only the user knows that.

**Step 3 — write the records.** `bin/gen-changes --execute`, always, whichever answer
came back. The archive is regenerated whole from commit messages between bumps; nothing
is authored twice, because the why-this-changed prose already exists in the commits.

Then run `bin/private-names`, before anything is committed. **This repository is public**, and
the user's words of 2026-12-24 stand: *"There should be no project specific information in this
public repository."* The check reads the names of the maintainer's other projects, sessions and
clients from a gitignored file on the maintainer's machine, so the names never enter the
repository. It prints each hit as `<file>:<line>: <name>` and exits 1. A hit is rewritten to a
plain description ("a site project", "a session in another project") before the release goes on;
a hit inside the user's own immutable block is printed under HELD and is the user's to decide.
`gen-changes` swaps the same names out of the change records as it writes them. With no names file
the check says so and exits 0.

**Step 4 — bump, once.** Advance `WORKFORCE-VERSION` in `references/version.md` and the
`version:` frontmatter in `SKILL.md` together, then re-run `gen-changes --execute` so
the new number has a body.

**Step 5 — run the suites named in the session's own testing selections**, and report
each result rather than a summary of them.

**Step 6 — report what a reader gets.** The index rows just written, and the `Org: yes`
ones by name: those say installing the skill is not the whole update for a project that
already has an org.

**Step 7 — tag the release, locally.** Once the operator has committed the bump and the
change records (the `Change records for <version>` commit included), tag the commit that
carries both, and check the tag before anyone pushes it:

```bash
git tag -a "v<version>" -m "Release <version>"
git show "v<version>:workforce/references/version.md" | grep -m1 '^WORKFORCE-VERSION:'   # must read <version>
git show "v<version>:workforce/changes/<version>.md" | head -n 3                         # the record is in the tag
```

The tag is `v` plus the version, exactly: the installers take only a `vX.Y.Z` release and
refuse any other name, so `pre-stripdown-20260909` can never be installed. Then hand the user
the two commands that publish it, in this order, and say that nothing reaches any machine until
the second one runs:

```bash
git push origin main "v<version>"      # CI runs on the tag and checks that it names version.md's version
gh release create "v<version>" --verify-tag --title "<version>" --notes-file workforce/changes/<version>.md
```

**A tag only becomes the release when its GitHub release is published.** Both installers ask
GitHub for the latest published release and install every file from that one tag; with none
published yet they install main and say so in one line. So a pushed tag whose CI is red is
fixed by deleting the tag and tagging again, before `gh release create`, and never reaches a user.

**Under `--review`: print the census and the proposal, write nothing.**

## What it does NOT do

**It never pushes, and it never publishes the release.** Both stay the user's gesture: Step 7
makes the tag locally and hands over the commands.

**An ordinary push to main is not a release, and needs no version bump.** The installers fetch
the latest published release, not `main`, so the user's decision above stands as it was: one
bump per session, at wrap, and commits between wraps are unreleased work that reaches nobody.
`bin/pre-commit-version` stays wired to nothing.
