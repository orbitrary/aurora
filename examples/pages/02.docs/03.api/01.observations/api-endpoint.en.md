---
title: List observation pairs
menu: Observations
method: GET
endpoint: /v2/observations
parameters:
  - name: date
    type: string
    description: Calendar date in YYYY-MM-DD format.
responses:
  - status: 200
    description: Pairs of observations for the selected date.
  - status: 400
    description: The date is invalid.
---

## Example response

~~~json
[
  {
    "date": "2026-09-17",
    "views": [
      {
        "time": "21:15",
        "lights": 3
      },
      {
        "time": "21:25",
        "lights": 2
      }
    ]
  }
]
~~~

A cloud hid the third light during the second observation.
