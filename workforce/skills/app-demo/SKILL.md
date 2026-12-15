---
name: app-demo
description: Build an interactive product demo someone CLICKS THROUGH — a live, clickable mock-up or prototype of an app or program, published as a shareable claude.ai Artifact, with a home screen, navigation between screens, app chrome, sample data and working states (empty, loading, error, toasts, dialogs) on desktop and phone. Use when asked to mock up, prototype or demo a program, or to show what an app would look and feel like. Carries the app-shell layout, a working multi-screen starter template, and the same tokens and dark-mode floor as `shared-artifact`. Not for a report, brief, proposal or any page people READ about the app; that is `shared-artifact`.
lane: writing
allowed-tools: Read, Bash, Write, Edit
strictness: standard
---

# App Demo

The style for a shareable page that IS a program rather than a page about one.

The person who opens the link should feel they are using the app: a home screen, a menu, screens
that change when they tap, records that open, a form that saves. A demo that reads like a document
about the app has failed, however good the document is. Requested 2026-12-15 (issue i1, relayed
from the slp-pad session) for a demo of a "Lead Pad" app: a live, clickable mock-up that feels like
the real app, not a document about it.

## Interface

| Row | Contract |
|---|---|
| `Invoke` | Named by `wf-artifact-style` on an `Artifact` `quickstart` when the call or the user's newest request asks for a clickable mock-up, prototype or demo of a program, and on the publish of a page carrying `<meta name="wf-playbook" content="app-demo">`. Also usable by name. |
| `Returns` | One self-contained HTML page: a working app shell with at least a home screen, a list, a detail and a form, published, plus the note that the link is private until the user shares it. |
| `Fails` | It ships no script of its own. `wf-artifact-style` DENIES a publish missing an item of `shared-artifact`'s floor (§ The floor below); a page carrying this skill's marker is never asked for the briefing-binder layout, and its width advisory names the phone tab bar instead of a contents rail. |

## Which skill

| The page | Skill |
|---|---|
| someone CLICKS THROUGH: screens, navigation, sample records, buttons that do something | this one |
| someone READS: a report, brief, proposal, review, status page, or a write-up about an app | `shared-artifact` |

A demo and a write-up of the same app are two pages. Never fold the write-up into the demo as a
long screen of prose, and never turn the demo into a binder of screenshots.

## Steps

1. **`Artifact` `quickstart`, intent `"other"`, if your Artifact tool offers it.** Read the
   platform guidance it returns too.
2. **Read `references/demo-style.md`.** The shell, the screens every demo has, the states, the
   sample-data rules, the phone layout.
3. **Start from `references/template.html`.** It is a working four-screen shell. Copy it, replace
   every CAPITALISED placeholder and the sample records, rename the screens and the nav to the
   program's own, and add screens by adding one function and one `SCREENS` row each. Keep the
   `wf-playbook` meta: it is what tells `wf-artifact-style` this page is a demo.
4. **Write one self-contained HTML file.** No build step, no external script, no external CSS
   beyond the fonts. State lives in memory; request no runtime capabilities unless the user asked
   for a demo that remembers what people do in it.
5. **Click through it.** At desktop width and again at about 390px, in light and dark: every nav
   item, one record end to end, the form with an error and then a save, each demo state. A screen
   nobody opened is a claim.
6. **Publish, then say the link is private** until the user shares it from the Share menu, and that
   the data in it is sample data.

## The floor

The same seven items as `shared-artifact` § The floor, enforced by the same hook: colour tokens,
the guarded dark block, the forced-dark block, a body background, a non-empty title, and a viewport
meta when the page declares its own `<head`. The template meets all of them. Nothing from the
briefing binder is asked of a demo: no contents rail, no section chips, no masthead.

## Grounding

- [references/demo-style.md](references/demo-style.md) — the recipe: shell, screens, states,
  sample data, phone layout, sharing hygiene
- [references/template.html](references/template.html) — the working starter shell
- `shared-artifact`'s `references/house-style.md` § Tokens — the palette and the dark-mode
  contract this skill reuses unchanged
