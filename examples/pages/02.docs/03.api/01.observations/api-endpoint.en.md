---
title: List observation pairs
menu: Observations
api:
  method: GET
  path: /v2/observations
  description: Retrieve the sketches for a single day.
  parameters:
    - name: date
      type: string
      required: true
      description: Calendar date in YYYY-MM-DD format.
  response_codes:
    - code: 200
      name: OK
      description: Pairs of observations for the selected date.
    - code: 400
      name: Bad Request
      description: The date is invalid.
  request_example: GET /v2/observations?date=2026-09-17
  response_example: |-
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
---

A cloud hid the third light during the second observation.
