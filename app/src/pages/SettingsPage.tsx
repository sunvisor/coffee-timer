import type { Recipe } from '../recipes'
import { RecipeBackup } from '../components/RecipeBackup'
import { useI18n } from '../hooks/useI18n'

export function SettingsPage({
  recipes,
  onImport,
  onBack,
}: {
  recipes: Recipe[]
  onImport: (recipes: Recipe[]) => boolean
  onBack: () => void
}) {
  const { t } = useI18n()
  return (
    <>
      <div className="page-intro">
        <span className="eyebrow">{t('eyebrow.settings')}</span>
        <h1>{t('nav.settings')}</h1>
      </div>
      <RecipeBackup recipes={recipes} onImport={onImport} />
      <div className="actions">
        <button onClick={onBack}>{t('common.back')}</button>
      </div>
    </>
  )
}
