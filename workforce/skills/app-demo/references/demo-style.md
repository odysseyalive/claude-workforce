<!-- app-demo-ref-version: 1 -->

# Style for an interactive product demo

The recipe behind `template.html`. `SKILL.md` names the steps; this file holds the rules.

## The palette is not new

The tokens, both dark blocks and the body background are `shared-artifact`'s, copied unchanged
into the template (`shared-artifact` `references/house-style.md` § Tokens). One palette for every
page this project publishes. A program with brand colours of its own replaces the VALUES and keeps
the token NAMES and the two dark blocks. Every colour in the demo comes from a token, inline SVG
icons included (`stroke="currentColor"` on a token-coloured parent).

## The shell

| Part | Desktop | Phone, 760px and under |
|---|---|---|
| top bar | brand, the current screen's name, a `Demo · sample data` badge, the demo-states menu | brand mark, badge, demo-states menu |
| navigation | a side nav, 232px, the current screen marked with `aria-current="page"` | the same links as a bottom tab bar, icon over label, clear of the home indicator (`env(safe-area-inset-bottom)`) |
| screen | one `main` region, replaced on every navigation and focused | the same, padded so the tab bar never covers the last row |

Keep the nav to the screens a user reaches from anywhere: three to five. A screen reached from
another screen (a record's detail) is not a nav item; it gets a back link.

## The router

In-memory, mirrored to the URL hash with `history.pushState` inside a `try`. The artifact runs in
a sandboxed frame, and a host that refuses history must still navigate. Links carry `data-go` and
an `href="#/…"`; one delegated click handler reads `data-go`, and `popstate` makes the browser's
back button work where the host allows it. A route the table does not know lands on home.

## The screens every demo has

1. **Home or menu.** What the app is for in one line, the numbers a user checks first as tiles
   that open the filtered list, and the newest few records.
2. **List.** Search, filter chips, rows with an avatar or icon, a title, one line of detail and a
   status pill. A row opens its detail.
3. **Detail.** The record's fields, its history, and the actions a user takes on it (change a
   status, delete behind a confirm dialog).
4. **Form.** Create a record: required fields marked, inline errors on submit, a short saving
   pause, a success toast, then the new record's detail.

Add the program's own screens to these. Rename all of them to the program's words: "Leads",
"Jobs", "Quotes", never "Items".

## States, on demand

A demo is shown to people, so the presenter needs every state without staging it. The demo-states
menu in the top bar switches the data between sample, empty, loading and error, and restores the
sample data. Each list shows:

| State | Shows |
|---|---|
| empty | what will appear here and a button to add the first one |
| loading | skeleton rows the shape of real ones |
| error | what failed in a sentence and a retry that goes through loading |
| success | a toast after every change, with Undo on a delete |

Toasts sit bottom right on desktop and above the tab bar on a phone, and leave on their own after
a few seconds. Dialogs are `<dialog>` with `showModal()` and a `--shade` backdrop.

## Sample data

- **Plausible and fictional.** Real-looking names, places, amounts and dates in the program's own
  domain, and no real customer, employee or address. The link can be opened by anyone holding it.
- **Enough to feel used.** Six to twelve records across every status, a few with notes and history.
- **In one place.** The `APP`, `STATUSES` and `SAMPLE` constants at the top of the script, so the
  next session can reshape the demo without reading the screens.
- **In memory only.** A reload restores the sample. The badge says it is sample data.

## Safe markup

Every value the viewer can type, and every sample value, reaches `innerHTML` through `esc()`.
Toasts are built with `textContent`. A screen added later follows the same rule: a demo that runs
a viewer's typed text as markup is a shared link that runs anyone's markup.

## Sharing hygiene

`shared-artifact` `references/house-style.md` § Sharing hygiene applies unchanged: a two-to-four
word title (the template's is "APP NAME demo"), no credentials, no `mailto:` or `tel:` links, and
the reply says the link is private until shared.
