# Empty states and status messages

Choose an [illustrated state](#state-ids) to explain why a list is empty or what the reader can do next. Use [a standalone page](#create-a-standalone-state) when the message is the whole page. Use [a message after an article](#add-a-state-to-an-article) for extra guidance.

A state stays visible until you remove it or change the page. Choosing `loading` or `offline` does not monitor a request or detect a lost connection. For service incidents and their history, use a [status page](Status.md).

## Create a standalone state

Create `user/pages/05.saved/empty.md` in an unused directory. In a multilingual site, use the matching language suffix, for example `empty.en.md`. Set the destination to a real page in your site.

~~~yaml
---
title: Collection
orb:
  show_title: false
  state: empty
  url: /blog
---
~~~

Aurora uses the state’s title, explanation and action label in the current language. For `empty`, the English heading is “No saved items”. Omit `orb.url` to hide the action. The state displays a link and does not perform an operation or change the HTTP response status.

## Add a state to an article

On a `default.md` page, the state appears after the article with a secondary heading. Use `state_title`, `state_body` and `state_action` within `orb` to replace any of the default labels. Write the text in the language of that page.

~~~yaml
---
title: Field reports
orb:
  show_title: true
  state: filtered
  state_title: No reports for this location
  state_body: Try a nearby observation point or clear the location filter.
  state_action: Show all reports
  url: /reports
---
~~~

## State IDs

| Category | IDs |
| --- | --- |
| Collections | `empty`, `drafts`, `calendar`, `favorites`, `archive`, `tasks` |
| Search | `search`, `filtered`, `'404'`, `location` |
| Access | `locked`, `sign-in`, `expired`, `verify`, `blocked`, `language` |
| Connection | `offline`, `maintenance`, `server-error`, `timeout`, `sync`, `weather` |
| Activity | `success`, `loading`, `update`, `history`, `reports`, `battery`, `coming-soon` |
| Files | `upload`, `files`, `download`, `trash`, `storage`, `corrupt` |
| Messages | `messages`, `notifications`, `comments`, `tickets` |
| Orders | `cart`, `orders`, `receipt` |
| Media | `photos`, `videos`, `audio`, `microphone` |
| People | `team`, `invites`, `contacts`, `profile` |

Quote `'404'` in YAML to keep the value a string. The [error page template](../templates/error.html.twig) uses `404` for a missing page, `locked` for a forbidden page and `server-error` for other errors.

## Design a state

To add a drawing or change a translation on your site, follow [Site artwork](Artwork.md). To extend the [bundled collection](../dev/catalog/states.json), use the [empty collection](../assets/illustrations/states/empty.svg) as a reference. Place one recognisable symbol at the centre of a transparent 320 × 200 canvas. Use the translucent nebula to frame the symbol. Check that the meaning survives at small sizes and without colour. Keep the explanation in visible text. The built-in state component treats the drawing as decorative.

For the bundled collection, edit [content.json](../dev/states/content.json) for the English and German copy shared with child themes, then draw the matching symbol in [marks.cjs](../dev/states/marks.cjs). Preserve the ID and the order of existing items. The builder assigns the surrounding shapes by position. Add new items at the end.

Run these commands from the Aurora directory to export the SVGs, catalogue and Grav translations. Append `--check` to either command for a read-only comparison.

~~~sh
node dev/states/build.cjs
node dev/system/artwork.cjs
~~~

Clear the Grav cache after installing the changes. Check the result in both modes, as an external file and in print.

[Illustrations and icons](Illustrations.md) · [Back to Aurora](../README.md)
