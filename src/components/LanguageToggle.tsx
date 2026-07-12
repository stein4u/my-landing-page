import { useLanguage } from '../i18n/useLanguage'
import { ui } from '../content/site'
import { pickLocale } from '../content/types'

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage()

  return (
    <div
      className="lang-toggle"
      role="group"
      aria-label={pickLocale(ui.languageLabel, locale)}
    >
      <button
        type="button"
        className="lang-toggle__btn"
        aria-pressed={locale === 'en'}
        onClick={() => setLocale('en')}
      >
        EN
      </button>
      <button
        type="button"
        className="lang-toggle__btn"
        aria-pressed={locale === 'ko'}
        onClick={() => setLocale('ko')}
      >
        KO
      </button>
    </div>
  )
}
