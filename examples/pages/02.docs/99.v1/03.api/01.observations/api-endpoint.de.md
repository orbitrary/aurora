---
title: Beobachtungen auflisten
menu: Beobachtungen
api:
  method: GET
  path: /v1/observations
  description: Lies die Skizzen für einen bestimmten Tag.
  parameters:
    - name: date
      type: string
      required: true
      description: Kalendertag im Format JJJJ-MM-TT.
  response_codes:
    - code: 200
      name: OK
      description: Einzelbeobachtungen für den gewählten Tag.
    - code: 400
      name: Bad Request
      description: Das Datum ist ungültig.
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

Die Uhrzeit bezieht sich auf die ganze Skizze.
