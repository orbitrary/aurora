---
title: Beobachtungspaare auflisten
menu: Beobachtungen
method: GET
endpoint: /v2/observations
parameters:
  - name: date
    type: string
    description: Kalendertag im Format JJJJ-MM-TT.
responses:
  - status: 200
    description: Beobachtungspaare für den gewählten Tag.
  - status: 400
    description: Das Datum ist ungültig.
---

## Beispielantwort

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

Bei der zweiten Beobachtung verdeckte eine Wolke das dritte Licht.
