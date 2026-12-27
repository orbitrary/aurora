# Write a migration guide, glossary or text comparison

Choose a [migration guide](#guide-readers-through-a-change) to explain an upgrade and how to undo it. Use a [glossary](#keep-a-glossary-on-one-page) to link directly to definitions. To show which lines changed between two short samples, use a [line comparison](#compare-two-texts).

Put each page in a numbered folder under the [manual](Versions.md) or edition it describes. The examples assume you already have `user/pages/02.docs/docs.md`. Each page shares the manual’s chapter navigation, edition links, contents list and optional [HTMX reader](Navigation.md#set-up-the-documentation-reader). Give the same chapter the same relative route in other editions.

The main body accepts ordinary Markdown. The additional fields in the theme tab contain plain text, including examples and definitions. Quote version strings and numeric labels in YAML to keep their formatting.

## Guide readers through a change

Create `user/pages/02.docs/04.migration/migration.md`. Set the starting and target versions, list the requirements and steps, then tell readers how to check the result and restore the previous state.

~~~markdown
---
title: Convert the observation log
migration:
  from: "1.0"
  to: "2.0"
  requirements: Keep a copy of the original log.
  steps:
    - title: Change the field name
      body: Replace count with lights in each record.
  verify: Compare the number of lights with the original for three dates.
  rollback: Put the saved copy back in place.
diff:
  before: "count: 3"
  after: "lights: 3"
---

Use this guide for the **single-observation** log.
~~~

The body follows the prerequisites. Put longer instructions, code blocks and links there. Leave out `migration.steps` when the body already lists all steps. The optional [line comparison](#compare-two-texts) appears before the verification and rollback notes. The print layout keeps both notes.

[English example](examples/pages/02.docs/04.migration/migration.en.md) · [German example](examples/pages/02.docs/04.migration/migration.de.md)

## Keep a glossary on one page

Create `user/pages/02.docs/06.glossary/glossary.md`. List the terms in reading order. Each complete term and definition pair supplies one second-level heading and one paragraph.

~~~markdown
---
title: Glossary
glossary:
  terms:
    - term: Reference point
      definition: A landmark that stays in the same position in both drawings.
    - term: View
      definition: One observation, including its time and light count.
---
~~~

With the contents list enabled, choose a term to jump to it. Copy the link from the rendered list, for example `/docs/glossary#reference-point`. Renaming or translating a term can change the fragment. There are no separate term pages or cross-reference records.

[English example](examples/pages/02.docs/06.glossary/glossary.en.md) · [German example](examples/pages/02.docs/06.glossary/glossary.de.md)

## Compare two texts

Create `user/pages/02.docs/05.changes/diff.md`. Use the same keys on a migration page to include a comparison there. Labels can describe versions, configurations or two points in time.

~~~markdown
---
title: Compare log formats
diff:
  before_label: "1.0"
  after_label: "2.0"
  before: |-
    station: ridge
    count: 3
  after: |-
    station: ridge
    lights: 3
---
~~~

The comparison shows shared lines once. A minus sign marks a removal and a plus sign marks an addition. A missing side represents an empty text. Blank lines, indentation and trailing newlines are significant. Use `|-` for multiline examples to omit the final newline.

Paste the actual text into the two fields. A filename or URL is compared as written. If either sample exceeds 256 lines, Aurora displays both originals under their labels. To see individual changes in a longer document, copy just the section that changed.

[English example](examples/pages/02.docs/05.changes/diff.en.md) · [German example](examples/pages/02.docs/05.changes/diff.de.md)

## Check the result

On the [demo site](examples/README.md), open each page in both languages with JavaScript off. Check that the glossary links still work and the diff remains legible without colour. Reload with scripts enabled and switch editions. An absent chapter links to the corresponding manual's edition root.

From an Aurora source checkout, run `php dev/tests/reference.php /path/to/grav` to test heading IDs, nesting, exclusions and the comparison size limit.

[Documentation components](Components.md) · [Manuals and editions](Versions.md) · [Back to Aurora](../README.md)
