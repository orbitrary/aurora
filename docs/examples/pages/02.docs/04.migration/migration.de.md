---
title: Ein älteres Beobachtungsblatt übertragen
menu: Umstieg
migration:
  from: "1.0"
  to: "2.0"
  requirements: Lege das alte Blatt und die beiden Beobachtungszeiten bereit.
  steps:
    - title: Datum übertragen
      body: Lege einen neuen Eintrag für denselben Abend an.
    - title: Beobachtungen gruppieren
      body: Trage zuerst die ursprüngliche Zählung ein, dann die zweite Beobachtung. Fehlen die Daten, lass die zweite Beobachtung weg.
  verify: Vergleiche die erste Uhrzeit und die Anzahl der Lichter mit dem Original. Das Datum steht nur einmal im Eintrag.
  rollback: Verwende wieder das alte Blatt und lege die übertragene Fassung zur Seite.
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

Das neue Blatt fasst Beobachtungen eines Abends zusammen. [Vergleiche die Notizen](/docs/changes), bevor du die zweite Zählung überträgst.
