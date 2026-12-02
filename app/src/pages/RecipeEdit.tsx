import type { Recipe } from '../recipes'
import { RecipeEditor } from '../components/RecipeEditor'
import { useI18n } from '../hooks/useI18n'

export function RecipeEdit({
  recipe,
  saved,
  onSave,
  onCancel,
}: {
  recipe: Recipe
  saved: boolean
  onSave: (recipe: Recipe) => void
  onCancel: () => void
}) {
  const { t } = useI18n()
  return (
    <>
      <div className="page-intro">
        <span className="eyebrow">{t('eyebrow.editor')}</span>
        <h1>{saved ? t('recipe.edit') : t('recipe.new')}</h1>
        <p>{t('recipe.editorIntro')}</p>
      </div>
      <RecipeEditor key={recipe.id} initial={recipe} onSave={onSave} onCancel={onCancel} />
    </>
  )
}
