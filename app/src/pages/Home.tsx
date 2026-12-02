import { useI18n } from '../hooks/useI18n'
import { Markdown } from '../components/Markdown'
import { RecipeStats } from '../components/RecipeStats'
import { CupArt } from '../components/CupArt'
import type { Recipe } from '../recipes'

export function Home({
  recipes,
  onSelect,
  onAdd,
  onOrder,
}: {
  recipes: Recipe[]
  onSelect: (recipe: Recipe) => void
  onAdd: () => void
  onOrder: () => void
}) {
  const { t } = useI18n()
  return (
    <>
      <section className="home-intro">
        <div className="home-intro-copy">
          <span className="eyebrow">{t('eyebrow.home')}</span>
          <h1>{t('home.title')}</h1>
          <p>
            {t('home.intro')}
            <br />
            {t('home.invitation')}
          </p>
        </div>
        <CupArt />
      </section>
      <div className="section-heading recipes-heading">
        <h2>
          {t('home.recipes')} <span className="count-badge">{recipes.length}</span>
        </h2>
        {recipes.length > 1 && (
          <button className="recipe-sort-link" onClick={onOrder}>
            {t('home.order')}
          </button>
        )}
      </div>
      <div className="recipe-grid">
        {recipes.map((recipe, index) => (
          <article className="recipe-card" key={recipe.id}>
            <div className="card-top">
              <span className="eyebrow">
                {t('common.recipeNumber', { number: String(index + 1).padStart(2, '0') })}
              </span>
              <span className="pill">{t('common.steps', { count: recipe.tasks.length })}</span>
            </div>
            <h3>
              <button className="recipe-title" onClick={() => onSelect(recipe)}>
                {recipe.name}
              </button>
            </h3>
            <Markdown>{recipe.description}</Markdown>
            <RecipeStats recipe={recipe} />
            <button className="card-link" onClick={() => onSelect(recipe)}>
              {t('home.brew')}
            </button>
          </article>
        ))}
        <button className="new-recipe-card" onClick={onAdd}>
          <span className="add-symbol">＋</span>
          <strong>{t('home.new')}</strong>
          <span>{t('home.newHint')}</span>
        </button>
      </div>
      <p className="home-note">{t('home.note')}</p>
    </>
  )
}
