'use strict'

module.exports = function reference({handbook, text, area, list}) {
  const diff = {
    'diff.before_label': text('ORB.UI.ORIGINAL_LABEL'),
    'diff.before': {...area('ORB.UI.ORIGINAL_TEXT'), rows: 8},
    'diff.after_label': text('ORB.UI.REVISED_LABEL'),
    'diff.after': {...area('ORB.UI.REVISED_TEXT'), rows: 8}
  }
  return {
    migration: ['ORB.UI.MIGRATION_GUIDE', {
      ...handbook,
      'migration.from': text('ORB.UI.STARTING_VERSION'),
      'migration.to': text('ORB.UI.TARGET_VERSION'),
      'migration.requirements': area('ORB.UI.PREREQUISITES'),
      'migration.steps': list('ORB.UI.MIGRATION_STEPS', {
        title: text('ORB.UI.TITLE'), body: area('ORB.UI.INSTRUCTIONS')
      }),
      ...diff,
      'migration.verify': area('ORB.UI.VERIFY_THE_CHANGE'),
      'migration.rollback': area('ORB.UI.ROLL_BACK')
    }],
    glossary: ['ORB.UI.GLOSSARY', {
      ...handbook,
      'glossary.terms': list('ORB.UI.TERMS', {
        term: text('ORB.UI.TERM'), definition: area('ORB.UI.DEFINITION')
      })
    }],
    diff: ['ORB.UI.TEXT_COMPARISON', {...handbook, ...diff}]
  }
}
