# Publish projects, releases and architecture decisions

Start with a single `project.md` page. Add a parent index for several projects, a download history or a record of technical decisions as needed. All five page types work with Grav alone.

In Admin, choose the page template, fill in the theme tab and write the full text in the Markdown editor. If you work with files, use these paths under `user/pages/`. The [Fieldbook example](examples/pages/10.projects/) adds language suffixes for English and German.

| What the reader sees | Example file |
| --- | --- |
| All projects | `10.projects/projects.md` |
| Fieldbook overview | `10.projects/01.fieldbook/project.md` |
| [Download history](#publish-a-release) | `10.projects/01.fieldbook/01.releases/releases.md` |
| One release and its files | `10.projects/01.fieldbook/01.releases/01.stable/release.md` |
| [One design decision](#keep-a-decision-register) | `10.projects/01.fieldbook/02.plain-text/decision.md` |

## List projects

Create a `projects.md` page with a title and optional introduction. Each direct `project.md` child supplies its own summary, stage, licence and technology list. Put the following in the Fieldbook overview.

~~~markdown
---
title: Fieldbook
orb:
  description: A portable format for sharing observation notes.
project:
  stage: stable
  license: MIT
  technologies: [XML, Markdown]
  docs: /docs
---

Record the time, the object and one sentence about what you saw.
~~~

The project also works on its own. Supply any of `project.demo`, `project.source` and `project.docs` as site routes or full web URLs. Empty links are omitted. The project automatically links its release indexes and lists its decisions. The available stages are `experimental`, `preview`, `stable`, `maintenance` and `archived`. Leave the stage blank to omit it.

All indexes here use visible, published and routable direct children, in Grav's current language. Use an ordered folder such as `01.fieldbook` or set `visible: true`. Pages with their own non-empty `access` rules stay out of public indexes and automatic cross-links, including for signed-in visitors. Configure actual page and media access separately. Hiding an entry does not protect its URL.

## Publish a release

Create `01.releases/releases.md` under the project or use it as an independent page.

~~~yaml
---
title: Fieldbook releases
releases:
  recommended: '1.0.0'
---
~~~

Under this index, add `01.stable/release.md`. Use the page date for the release date and the Markdown body for changes.

~~~markdown
---
title: Structured observations
date: '19-09-2026 14:00'
release:
  version: '1.0.0'
  channel: stable
  upgrade: Keep your original notes until you have checked all timestamps.
  downloads:
    - title: Sample observation (XML)
      file: fieldbook.xml
---

Each entry now records the time with its UTC offset.
~~~

- Put the [example file](examples/pages/10.projects/01.fieldbook/01.releases/01.stable/fieldbook.xml) beside the release page. Use filenames recognised by Grav’s media settings. A local file uses its filename as the default label. Missing files are omitted.
- For a hosted download, supply a `title` and `url` instead of `file`. A filename takes precedence, even if it is missing. The theme links existing files and never distributes updates automatically.
- Add a `release.migration` URL to link an [upgrade guide](Reference.md#guide-readers-through-a-change). The text in `release.upgrade` can also stand alone.
- Choose `stable` (the default), `preview` or `dev` as the channel. The history shows all listed releases, newest first by page date. Set dates explicitly so edits do not change the order.
- Quote version strings in YAML. The index highlights a release with its downloads only when exactly one listed stable entry matches `releases.recommended` verbatim. Omit the recommendation for a plain history. A newer preview never takes the stable slot.

## Keep a decision register

Place each `decision.md` directly under its project. Give it a unique, case-sensitive ID using ASCII letters, digits, dots, underscores or hyphens. Keep IDs consistent across translations. Use the page date and put context, alternatives and consequences in the body.

For example, the [first decision](examples/pages/10.projects/01.fieldbook/02.plain-text/decision.en.md) is `ADR-001`. Add a [second decision](examples/pages/10.projects/01.fieldbook/03.structured-data/decision.en.md) replacing it.

~~~markdown
---
title: Give timestamps a dedicated field
date: '17-09-2026 14:00'
decision:
  id: ADR-002
  status: accepted
  supersedes: ADR-001
---

A separate timestamp lets us sort notes from different time zones.
~~~

The status defaults to `proposed`. Only an `accepted` decision with a valid `supersedes` value creates links in both directions and marks its predecessor as superseded. A `rejected` decision leaves the predecessor in effect. There is no second field to maintain on the old page.

Run [preflight](Preflight.md) to check IDs, missing targets, duplicate IDs and cycles by folder and language. This file check includes drafts. At render time, only listed sibling decisions qualify for cross-links. Invalid relationships leave the underlying pages readable.

[Setup](Setup.md) · [Publishing](Publishing.md) · [Back to Aurora](../README.md)
