import { useState } from 'react'
import { isLanguage, languages, setLanguage, translate, type MessageKey } from '../i18n'
import { useI18n } from '../hooks/useI18n'

function Bilingual({ message, multiline = false }: { message: MessageKey; multiline?: boolean }) {
  return (
    <span>
      <span lang="ja">{translate(message, {}, 'ja')}</span>
      {multiline ? <br /> : ' / '}
      <span lang="en">{translate(message, {}, 'en')}</span>
    </span>
  )
}

export function LanguageSettings({ onBack }: { onBack: () => void }) {
  const { language } = useI18n()
  const [failed, setFailed] = useState(false)
  function changeLanguage(value: string) {
    if (!isLanguage(value)) return
    try {
      setLanguage(value)
      setFailed(false)
    } catch (reason) {
      console.warn('Could not save language preference', reason)
      setFailed(true)
    }
  }
  return (
    <>
      <div className="page-intro">
        <h1>
          <Bilingual message="settings.language" />
        </h1>
        <p>
          <Bilingual message="settings.languageHint" multiline />
        </p>
      </div>
      <section className="panel">
        <label>
          <Bilingual message="settings.language" />
          <select value={language} onChange={(event) => changeLanguage(event.target.value)}>
            {Object.entries(languages).map(([code, value]) => (
              <option key={code} value={code} lang={code}>
                {value.name}
              </option>
            ))}
          </select>
        </label>
        {failed && (
          <p className="error" role="alert">
            <Bilingual message="settings.languageFailed" />
          </p>
        )}
      </section>
      <div className="actions">
        <button onClick={onBack}>
          <Bilingual message="common.back" />
        </button>
      </div>
    </>
  )
}
