import { useEffect, useRef } from 'react'
import { useI18n } from '../hooks/useI18n'

export function AppUpdateDialog({
  applying,
  error,
  onUpdate,
}: {
  applying: boolean
  error: string
  onUpdate: () => Promise<void>
}) {
  const { t } = useI18n()
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      className="update-dialog"
      aria-labelledby="update-title"
      aria-describedby="update-description"
      onCancel={(event) => event.preventDefault()}
    >
      <span className="eyebrow">coffee timer</span>
      <h2 id="update-title">{t('update.available')}</h2>
      <p id="update-description">{t('update.required')}</p>
      <button className="primary" disabled={applying} onClick={() => void onUpdate()}>
        {t(applying ? 'update.applying' : 'update.apply')}
      </button>
      {applying && <p role="status">{t('update.applying')}</p>}
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
    </dialog>
  )
}
