# Publish a course

Create a course landing page and one child page per lesson. The [example course](../examples/pages/09.course/) includes two lessons in English and German.

## Create the course

Put the following in `user/pages/03.course/course.md`.

~~~markdown
---
title: A night in the field
course:
  progress: true
---

Bring a pencil, a notebook and a warm coat.
~~~

Create `03.course/01.prepare/lesson.md` under the same pages directory.

~~~markdown
---
title: Prepare the notebook
lesson:
  group: Getting ready
  minutes: 5
---

Mark the date and draw a line for the horizon.
~~~

Add a second lesson in `03.course/02.record/lesson.md`. The course index and previous and next links follow Grav's order for visible, published and routable direct children using the lesson template. Use the same `lesson.group` on consecutive pages to group them under one heading. Each optional duration accepts whole minutes from 1 to 1440. The course page shows the sum of valid durations.

## Add a video

Place a local video and an optional WebVTT caption file beside the lesson. Add their filenames to the existing lesson settings.

~~~yaml
lesson:
  video: prepare.mp4
  captions: prepare.en.vtt
~~~

Choose the caption file for the language of each page. If Grav does not recognise WebVTT files, merge the following into `user/config/media.yaml` and clear the Grav cache.

~~~yaml
types:
  vtt:
    type: file
    mime: text/vtt
~~~

Check the video and the captions in the browser. Serve the caption file as `text/vtt`. Keep the instructions in the article so the lesson remains usable without the player.

## Manage progress

Progress is enabled by default. Set `course.progress: false` on the course to disable it. With JavaScript, readers can mark lessons complete, resume at the first unfinished lesson and reset the course after confirmation.

The browser stores completed lesson routes in local storage under `aurora.course:` followed by the course route. Translations sharing the same routes share progress. Changing routes can lose the association. Clearing site data removes it. If storage is unavailable, the controls work for the current page only.

No account is required. Everyone using the same browser profile on the same origin shares this state. Progress does not sync to a server, certify completion or grant access. Apply any access restrictions in Grav.

[Documentation components](Components.md) · [Back to Aurora](../README.md)
