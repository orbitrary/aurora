'use strict'

// Dates and long-form notes use Grav's existing page fields.
module.exports = function projects({text, area, select, list, translate, blank, common, discussion, hero}) {
  const base = {...common, ...discussion, ...hero}
  return {
    projects: ['Projects|Projekte', base],
    project: ['Project|Projekt', {
      ...base,
      'orb.description': area('Description|Beschreibung'),
      'project.stage': select('Project stage|Projektphase', {
        ...blank, experimental: 'Experimental|Experimentell', preview: 'Preview|Vorschau',
        stable: 'Stable|Stabil', maintenance: 'Maintenance|Wartung', archived: 'Archived|Archiviert'
      }, ''),
      'project.license': text('License|Lizenz'),
      'project.technologies': {type: 'array', value_only: true, label: translate('Technologies|Technologien')},
      'project.demo': text('Demo URL|Demo-URL'),
      'project.source': text('Source code URL|Quellcode-URL'),
      'project.docs': text('Documentation URL|Dokumentations-URL')
    }],
    releases: ['Releases|Veröffentlichungen', {
      ...base, 'releases.recommended': text('Recommended stable version|Empfohlene stabile Version')
    }],
    release: ['Release|Veröffentlichung', {
      ...base,
      'release.version': text('Version'),
      'release.channel': select('Release channel|Veröffentlichungskanal', {
        stable: 'Stable|Stabil', preview: 'Preview|Vorschau', dev: 'Development|Entwicklung'
      }, 'stable'),
      'release.upgrade': area('Upgrade note|Umstiegshinweis'),
      'release.migration': text('Migration guide URL|URL der Umstiegsanleitung'),
      'release.downloads': list('Downloads', {
        title: text('Title|Titel'), file: text('Page filename|Dateiname in den Seitenmedien'), url: text('URL')
      })
    }],
    decision: ['Architecture decision|Architekturentscheidung', {
      ...base,
      'decision.id': text('Decision ID|Entscheidungs-ID', 'ADR-001'),
      'decision.status': select('Decision status|Entscheidungsstatus', {
        proposed: 'Proposed|Vorgeschlagen', accepted: 'Accepted|Angenommen', rejected: 'Rejected|Abgelehnt'
      }, 'proposed'),
      'decision.supersedes': text('Replaces decision ID|Ersetzt Entscheidungs-ID')
    }]
  }
}
