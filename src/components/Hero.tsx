import { hero, siteMeta, ui } from '../content/site'
import { pickLocale } from '../content/types'
import { useLanguage } from '../i18n/useLanguage'
import { LanguageToggle } from './LanguageToggle'

export function Hero() {
  const { locale } = useLanguage()
  const mailHref = `mailto:${siteMeta.email}`

  return (
    <header className="hero">
      <div className="site-header">
        <a className="site-header__brand" href="#top">
          {pickLocale(hero.brand, locale)}
        </a>
        <LanguageToggle />
      </div>

      <div className="hero__media" aria-hidden="true">
        <img
          src={siteMeta.portraitSrc}
          alt=""
          width={599}
          height={800}
        />
        <div className="hero__veil" />
      </div>

      <div className="hero__content">
        <div className="hero__copy">
          <h1 className="hero__brand">{pickLocale(hero.brand, locale)}</h1>
          <p className="hero__position">{pickLocale(hero.position, locale)}</p>
          <p className="hero__subposition">{pickLocale(hero.subposition, locale)}</p>
          <p className="hero__support">{pickLocale(hero.support, locale)}</p>
          <a className="btn" href={mailHref}>
            {pickLocale(ui.emailCta, locale)}
          </a>
        </div>
      </div>
    </header>
  )
}
