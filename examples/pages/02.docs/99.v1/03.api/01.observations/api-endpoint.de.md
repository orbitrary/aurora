---
title: Beobachtungen auflisten
menu: Beobachtungen
method: GET
endpoint: /v1/observations
parameters:
  - name: date
    type: string
    description: Kalendertag im Format JJJJ-MM-TT.
responses:
  - status: 200
    description: Einzelbeobachtungen für den gewählten Tag.
  - status: 400
    description: Das Datum ist ungültig.
---

## Beispielantwort

~~~json
[
  {
    "date": "2026-09-17",
    "time": "21:15",
    "lights": 3
  }
]
~~~

Die Uhrzeit bezieht sich auf die ganze Skizze.
