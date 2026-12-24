---
title: Beobachtungspaare auflisten
menu: Beobachtungen
api:
  method: GET
  path: /v2/observations
  description: Lies die Skizzen für einen bestimmten Tag.
  parameters:
    - name: date
      type: string
      required: true
      description: Kalendertag im Format JJJJ-MM-TT.
  response_codes:
    - code: 200
      name: OK
      description: Beobachtungspaare für den gewählten Tag.
    - code: 400
      name: Bad Request
      description: Das Datum ist ungültig.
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

Bei der zweiten Beobachtung verdeckte eine Wolke das dritte Licht.
