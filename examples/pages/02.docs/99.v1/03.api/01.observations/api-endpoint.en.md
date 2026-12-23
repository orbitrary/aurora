---
title: List observations
menu: Observations
method: GET
endpoint: /v1/observations
parameters:
  - name: date
    type: string
    description: Calendar date in YYYY-MM-DD format.
responses:
  - status: 200
    description: Single observations for the selected date.
  - status: 400
    description: The date is invalid.
---

## Example response

~~~json
[
  {
    "date": "2026-09-17",
    "time": "21:15",
    "lights": 3
  }
]
~~~

The single time belongs to the whole sketch.
