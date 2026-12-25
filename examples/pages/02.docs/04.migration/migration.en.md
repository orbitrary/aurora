---
title: Convert an older field sheet
menu: Migration
migration:
  from: "1.0"
  to: "2.0"
  requirements: Keep the original sheet and both observation times at hand.
  steps:
    - title: Copy the date
      body: Start a new record for the same evening.
    - title: Group the views
      body: Place the original count first, followed by the second observation. Leave the second view out if you have no record of it.
  verify: Check the first time and count against the original. The date appears only once.
  rollback: Keep the original sheet as the active record and set the converted copy aside.
diff:
  before: |-
    date: 2026-09-17
    time: "21:15"
    lights: 3
  after: |-
    date: 2026-09-17
    views:
      - {time: "21:15", lights: 3}
      - {time: "21:25", lights: 2}
---

The new sheet groups observations by evening. [Compare the notes](/docs/changes) before adding the second count.
