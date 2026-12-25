'use strict'

module.exports = function reference({handbook, text, area, list}) {
  const diff = {
    'diff.before_label': text('Original label|Bezeichnung des Originals'),
    'diff.before': {...area('Original text|Ursprünglicher Text'), rows: 8},
    'diff.after_label': text('Revised label|Bezeichnung der neuen Fassung'),
    'diff.after': {...area('Revised text|Neuer Text'), rows: 8}
  }
  return {
    migration: ['Migration guide|Umstiegsanleitung', {
      ...handbook,
      'migration.from': text('Starting version|Ausgangsversion'),
      'migration.to': text('Target version|Zielversion'),
      'migration.requirements': area('Prerequisites|Voraussetzungen'),
      'migration.steps': list('Migration steps|Umstiegsschritte', {
        title: text('Title|Titel'), body: area('Instructions|Anleitung')
      }),
      ...diff,
      'migration.verify': area('Verify the change|Änderung überprüfen'),
      'migration.rollback': area('Roll back|Änderung rückgängig machen')
    }],
    glossary: ['Glossary|Glossar', {
      ...handbook,
      'glossary.terms': list('Terms|Begriffe', {
        term: text('Term|Begriff'), definition: area('Definition')
      })
    }],
    diff: ['Text comparison|Textvergleich', {...handbook, ...diff}]
  }
}
