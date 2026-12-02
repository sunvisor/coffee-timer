import { RecipeStats } from '../components/RecipeStats'
import { Markdown } from '../components/Markdown'
import { formatTime, totalPourAmount, type Recipe } from '../recipes'
import { WaterAmountWarning } from '../components/WaterAmountWarning'
import { ScreenAwake } from '../components/ScreenAwake'
import { useI18n } from '../hooks/useI18n'

export function RecipeView({
  recipe,
  onStart,
  onEdit,
  onDelete,
  onBack,
}: {
  recipe: Recipe
  onStart: () => void
  onEdit: () => void
  onDelete: () => void
  onBack: () => void
}) {
  const { t } = useI18n()
  return (
    <>
      <div className="detail-intro">
        <span className="eyebrow">{t('eyebrow.recipe')}</span>
        <h1>{recipe.name}</h1>
        <Markdown>{recipe.description}</Markdown>
        <WaterAmountWarning recipe={recipe} />
        <button className="primary detail-start" onClick={onStart}>
          {t('recipe.start')}
        </button>
      </div>
      <RecipeStats recipe={recipe} />
      <section className="panel">
        <h2>{t('recipe.before')}</h2>
        <Markdown>{recipe.preparation || t('recipe.prepareHint')}</Markdown>
        <ScreenAwake />
      </section>
      <section className="panel">
        <div className="section-heading">
          <h2>{t('recipe.steps')}</h2>
          <span>{t('common.steps', { count: recipe.tasks.length })}</span>
        </div>
        <ol className="steps">
          {recipe.tasks.map((task, index) => {
            const amount = totalPourAmount(recipe.tasks.slice(0, index + 1))
            return (
              <li key={task.id}>
                <span className={`step-number ${task.type}`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="step-body">
                  <strong>{t(task.type === 'pour' ? 'common.pour' : 'common.wait')}</strong>
                  <Markdown>{task.description}</Markdown>
                  {task.type === 'pour' && (
                    <small>{t('recipe.pourAmount', { amount: task.amount, total: amount })}</small>
                  )}
                </div>
                <span className="step-time">{formatTime(task.seconds)}</span>
              </li>
            )
          })}
        </ol>
      </section>
      <div className="detail-footer">
        <button onClick={onBack}>{t('common.back')}</button>
        <div className="actions">
          <button onClick={onEdit}>{t('common.edit')}</button>
          <button className="danger" onClick={onDelete}>
            {t('common.delete')}
          </button>
        </div>
      </div>
    </>
  )
}
