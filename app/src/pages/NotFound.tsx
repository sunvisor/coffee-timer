import { useI18n } from '../hooks/useI18n'

export function NotFound() {
  const { t } = useI18n()
  return (
    <section className="panel">
      <h1>{t('missing.title')}</h1>
      <p>{t('missing.hint')}</p>
    </section>
  )
}
