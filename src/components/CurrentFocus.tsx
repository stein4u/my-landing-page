import { currentFocus } from '../content/site'
import { pickLocale } from '../content/types'
import { useLanguage } from '../i18n/useLanguage'
import { Reveal } from './Reveal'

export function CurrentFocus() {
  const { locale } = useLanguage()

  return (
    <section className="section focus" id="focus" aria-labelledby="focus-title">
      <div className="section__inner">
        <Reveal>
          <p className="eyebrow">{pickLocale(currentFocus.label, locale)}</p>
          <h2 className="section-title" id="focus-title">
            {pickLocale(currentFocus.title, locale)}
          </h2>
          <p className="lede">{pickLocale(currentFocus.intro, locale)}</p>
        </Reveal>

        <ul className="focus-axes">
          {currentFocus.axes.map((axis) => (
            <Reveal as="li" className="focus-axis" key={axis.title.en}>
              <h3 className="focus-axis__title">{pickLocale(axis.title, locale)}</h3>
              <p className="focus-axis__body">{pickLocale(axis.body, locale)}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
