import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AppUpdateDialog } from './components/AppUpdateDialog'
import { useI18n } from './hooks/useI18n'
import { translate } from './i18n'
import { version } from '../package.json'
import { Brew } from './pages/Brew'
import { BrewHistory } from './pages/BrewHistory'
import { Breadcrumbs } from './components/Breadcrumbs'
import { SiteHeader } from './components/SiteHeader'
import { closeAudio } from './audio'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { RecipeEdit } from './pages/RecipeEdit'
import { RecipeOrder } from './pages/RecipeOrder'
import { RecipeView } from './pages/RecipeView'
import { SettingsPage } from './pages/SettingsPage'
import { LanguageSettings } from './pages/LanguageSettings'
import { newRecipe, type Recipe } from './recipes'
import { useRecipes } from './hooks/useRecipes'
import { useScreen } from './hooks/useScreen'
import { useBrewStart } from './hooks/useBrewStart'
import type { Screen } from './screens'
import { usePwaUpdate } from './hooks/usePwaUpdate'
import './App.css'

function App() {
  const { t, language } = useI18n()
  useEffect(() => {
    document.documentElement.lang = language
    document.title = translate('app.title', {}, language)
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', translate('app.description', {}, language))
  }, [language])
  const { recipes, error, save } = useRecipes()
  const location = useLocation()
  const appUpdate = usePwaUpdate(location.pathname === '/')
  const { screen, setScreen: navigateScreen } = useScreen(recipes, appUpdate.ready)
  const [audioError, setAudioError] = useState(false)
  const { start, cancel } = useBrewStart((recipe, audio, error) => {
    setAudioError(error)
    navigateScreen({ type: 'brew', recipe, audio })
  })
  function setScreen(next: Screen, options?: { replace?: boolean }) {
    cancel()
    navigateScreen(next, options)
  }
  const add = () => setScreen({ type: 'edit', recipe: newRecipe() })
  const detail = (recipe: Recipe) => setScreen({ type: 'detail', recipe })
  function saveOrder(ordered: Recipe[]) {
    if (save(ordered)) setScreen({ type: 'home' }, { replace: true })
  }
  function saveRecipe(recipe: Recipe) {
    const updated = recipes.some((item) => item.id === recipe.id)
      ? recipes.map((item) => (item.id === recipe.id ? recipe : item))
      : [...recipes, recipe]
    if (save(updated)) setScreen({ type: 'detail', recipe }, { replace: true })
  }
  function exitBrew(next: Screen, audio: AudioContext | null) {
    closeAudio(audio)
    setScreen(next, { replace: true })
  }
  function remove(recipe: Recipe) {
    if (
      window.confirm(t('recipe.deleteConfirm', { name: recipe.name })) &&
      save(recipes.filter((item) => item.id !== recipe.id))
    )
      setScreen({ type: 'home' }, { replace: true })
  }
  return (
    <div className="app-shell">
      {screen.type === 'home' && (
        <SiteHeader
          onHome={() => setScreen({ type: 'home' })}
          onLanguage={() => setScreen({ type: 'language' })}
          onSettings={() => setScreen({ type: 'settings' })}
        />
      )}
      <main>
        {screen.type === 'home' && appUpdate.ready && (
          <AppUpdateDialog
            applying={appUpdate.applying}
            error={appUpdate.error}
            onUpdate={appUpdate.apply}
          />
        )}
        <Breadcrumbs screen={screen} recipes={recipes} />
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        {audioError && screen.type === 'brew' && (
          <p className="error" role="alert">
            {t('audio.failed')}
          </p>
        )}
        {screen.type === 'home' && (
          <Home
            recipes={recipes}
            onSelect={detail}
            onAdd={add}
            onOrder={() => setScreen({ type: 'order' })}
          />
        )}
        {screen.type === 'order' && (
          <RecipeOrder
            recipes={recipes}
            onSave={saveOrder}
            onCancel={() => setScreen({ type: 'home' }, { replace: true })}
          />
        )}
        {screen.type === 'detail' && (
          <RecipeView
            recipe={screen.recipe}
            onStart={() => void start(screen.recipe)}
            onEdit={() => setScreen({ type: 'edit', recipe: screen.recipe })}
            onDelete={() => remove(screen.recipe)}
            onBack={() => setScreen({ type: 'home' })}
          />
        )}
        {screen.type === 'edit' && (
          <RecipeEdit
            recipe={screen.recipe}
            saved={recipes.some((item) => item.id === screen.recipe.id)}
            onSave={saveRecipe}
            onCancel={() => setScreen({ type: 'home' }, { replace: true })}
          />
        )}
        {screen.type === 'language' && (
          <LanguageSettings onBack={() => setScreen({ type: 'home' })} />
        )}
        {screen.type === 'settings' && (
          <SettingsPage
            recipes={recipes}
            onImport={save}
            onLogs={() => setScreen({ type: 'logs' })}
            onBack={() => setScreen({ type: 'home' })}
          />
        )}
        {(screen.type === 'logs' || screen.type === 'log') && (
          <BrewHistory
            id={screen.type === 'log' ? screen.id : undefined}
            onSelect={(id) => setScreen({ type: 'log', id })}
            onRecipe={(recipe) => setScreen({ type: 'edit', recipe })}
            onBack={() => setScreen({ type: screen.type === 'log' ? 'logs' : 'settings' })}
          />
        )}
        {screen.type === 'not-found' && <NotFound />}
        {screen.type === 'brew' && (
          <Brew
            recipe={screen.recipe}
            audio={screen.audio}
            onExit={() => exitBrew({ type: 'detail', recipe: screen.recipe }, screen.audio)}
            onHome={() => exitBrew({ type: 'home' }, screen.audio)}
          />
        )}
      </main>
      <footer className="site-footer">
        <span>
          coffee timer <small>v{version}</small>
        </span>
        <a href={language === 'ja' ? '/about/' : '/about/en/'}>{t('nav.about')}</a>
        <span>{t('app.footer')}</span>
      </footer>
    </div>
  )
}

export default App
