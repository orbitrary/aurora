# Publish a course

Create a course landing page and one child page per lesson. The [example course](examples/pages/09.course/) includes two lessons in English and German.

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

Add a second lesson in `03.course/02.record/lesson.md`. Open `/course` and choose **Start course**. Mark the first lesson as complete, then return to the course page. **Continue course** should now open the second lesson.

- If a lesson is missing from the list, check that its file is named `lesson.md`, its folder sits directly under the course and the page is visible, published and routable.
- To group lessons, give consecutive pages the same `lesson.group`. Keep them in separate sibling folders. The index and previous and next links follow Grav’s page order.
- To show the total time, enter `lesson.minutes` on each lesson. The course adds valid durations from 1 to 1440 whole minutes and ignores missing or invalid values.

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

Progress is enabled by default. To disable it, set `progress: false` under `course` in `course.md`. With JavaScript, readers can mark lessons complete, resume at the first unfinished lesson and reset the course after confirmation. Without JavaScript, they can still use the lesson list and previous and next links.

The browser stores completed lesson routes in local storage under `aurora.course:` followed by the course route. Translations sharing the same routes share progress. Changing routes can lose the association. Clearing site data removes it. If storage is unavailable, the controls work for the current page only.

No account is required. Everyone using the same browser profile on the same origin shares this state. Progress does not sync to a server, certify completion or grant access. Apply any access restrictions in Grav.

[Documentation components](Components.md) · [Back to Aurora](../README.md)
