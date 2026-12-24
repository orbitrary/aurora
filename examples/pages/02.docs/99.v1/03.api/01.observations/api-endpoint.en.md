---
title: List observations
menu: Observations
api:
  method: GET
  path: /v1/observations
  description: Retrieve the sketches for a single day.
  parameters:
    - name: date
      type: string
      required: true
      description: Calendar date in YYYY-MM-DD format.
  response_codes:
    - code: 200
      name: OK
      description: Single observations for the selected date.
    - code: 400
      name: Bad Request
      description: The date is invalid.
  request_example: GET /v1/observations?date=2026-09-17
  response_example: |-
    [
      {
        "date": "2026-09-17",
        "time": "21:15",
        "lights": 3
      }
    ]
---

The single time belongs to the whole sketch.
