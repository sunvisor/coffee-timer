import { useI18n } from '../hooks/useI18n'
import { LanguageIcon } from './LanguageIcon'
import { SettingsIcon } from './SettingsIcon'
import { BrewHistoryIcon } from './BrewHistoryIcon'

export function SiteHeader({
  onHome,
  onLanguage,
  onSettings,
  onLogs,
}: {
  onHome: () => void
  onLanguage: () => void
  onSettings: () => void
  onLogs: () => void
}) {
  const { t } = useI18n()
  return (
    <header className="site-header">
      <button className="brand" onClick={onHome}>
        <span className="brand-icon" aria-hidden="true">
          ☕
        </span>
        <span>
          coffee timer<small>{t('app.tagline')}</small>
        </span>
      </button>
      <nav aria-label={t('nav.menu')}>
        <button
          className="icon-button"
          onClick={onLogs}
          aria-label={t('history.open')}
          title={t('history.open')}
        >
          <BrewHistoryIcon />
        </button>
        <button
          className="icon-button"
          onClick={onLanguage}
          aria-label="言語 / Language"
          title="言語 / Language"
        >
          <LanguageIcon />
        </button>
        <button
          className="icon-button"
          onClick={onSettings}
          aria-label={t('nav.settings')}
          title={t('nav.settings')}
        >
          <SettingsIcon />
        </button>
      </nav>
    </header>
  )
}
