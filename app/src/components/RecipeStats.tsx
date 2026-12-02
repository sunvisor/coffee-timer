import { formatTime, totalSeconds, type Recipe } from '../recipes'
import { useI18n } from '../hooks/useI18n'

export function RecipeStats({
  recipe,
  seconds = totalSeconds(recipe),
}: {
  recipe: Recipe
  seconds?: number
}) {
  const { t, number } = useI18n()
  return (
    <dl className="recipe-stats">
      <div>
        <dt>{t('recipe.coffee')}</dt>
        <dd>
          {number(recipe.coffee)}
          <small> g</small>
        </dd>
      </div>
      <div>
        <dt>{t('recipe.water')}</dt>
        <dd>
          {number(recipe.water)}
          <small> ml</small>
        </dd>
      </div>
      <div>
        <dt>{t('recipe.temperature')}</dt>
        <dd>
          {number(recipe.temperature)}
          <small> ℃</small>
        </dd>
      </div>
      <div>
        <dt>{t('recipe.duration')}</dt>
        <dd>{formatTime(seconds)}</dd>
      </div>
    </dl>
  )
}

