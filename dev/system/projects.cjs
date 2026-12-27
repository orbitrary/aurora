'use strict'

// Dates and long-form notes use Grav's existing page fields.
module.exports = function projects({text, area, select, list, blank, common, discussion, hero}) {
  const base = {...common, ...discussion, ...hero}
  return {
    projects: ['ORB.UI.PROJECTS', base],
    project: ['ORB.UI.PROJECT', {
      ...base,
      'orb.description': area('ORB.UI.DESCRIPTION'),
      'project.stage': select('ORB.UI.PROJECT_STAGE', {
        ...blank, experimental: 'ORB.UI.EXPERIMENTAL', preview: 'ORB.UI.PREVIEW',
        stable: 'ORB.UI.STABLE', maintenance: 'ORB.UI.MAINTENANCE', archived: 'ORB.UI.ARCHIVED'
      }, ''),
      'project.license': text('ORB.UI.LICENSE'),
      'project.technologies': {type: 'array', value_only: true, label: 'ORB.UI.TECHNOLOGIES'},
      'project.demo': text('ORB.UI.DEMO_URL'),
      'project.source': text('ORB.UI.SOURCE_CODE_URL'),
      'project.docs': text('ORB.UI.DOCUMENTATION_URL')
    }],
    releases: ['ORB.UI.RELEASES', {
      ...base, 'releases.recommended': text('ORB.UI.RECOMMENDED_STABLE_VERSION')
    }],
    release: ['ORB.UI.RELEASE', {
      ...base,
      'release.version': text('ORB.UI.VERSION'),
      'release.channel': select('ORB.UI.RELEASE_CHANNEL', {
        stable: 'ORB.UI.STABLE', preview: 'ORB.UI.PREVIEW', dev: 'ORB.UI.DEVELOPMENT'
      }, 'stable'),
      'release.upgrade': area('ORB.UI.UPGRADE_NOTE'),
      'release.migration': text('ORB.UI.MIGRATION_GUIDE_URL'),
      'release.downloads': list('ORB.UI.DOWNLOADS', {
        title: text('ORB.UI.TITLE'), file: text('ORB.UI.PAGE_FILENAME'), url: text('URL')
      })
    }],
    decision: ['ORB.UI.ARCHITECTURE_DECISION', {
      ...base,
      'decision.id': text('ORB.UI.DECISION_ID', 'ADR-001'),
      'decision.status': select('ORB.UI.DECISION_STATUS', {
        proposed: 'ORB.UI.PROPOSED', accepted: 'ORB.UI.ACCEPTED', rejected: 'ORB.UI.REJECTED'
      }, 'proposed'),
      'decision.supersedes': text('ORB.UI.REPLACES_DECISION_ID')
    }]
  }
}
